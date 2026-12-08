/** Private teacher console. Every public RPC checks the deployment owner first. */
const TEACHER_ADMIN_FIELDS = Object.freeze({
  students: ['Class', 'ClassNo', 'ChineseName', 'EnglishName', 'Status'],
  groups: ['GroupName', 'GroupType', 'AcademicYear', 'Active'],
  groupMembers: ['StudentId', 'GroupId', 'Active'],
  assignments: ['Title', 'Instructions', 'StartAt', 'DueAt', 'Status'],
  assignmentTargets: ['AssignmentId', 'TargetType', 'TargetId', 'Active'],
  assignmentItems: ['AssignmentId', 'ItemOrder', 'RequirementType', 'ResourceId', 'TargetValue', 'MinimumPercentage', 'Required', 'DirectUrl']
});

function teacherAdminPage_() {
  const authorization = ScriptApp.getAuthorizationInfo(ScriptApp.AuthMode.FULL);
  if (authorization.getAuthorizationStatus() === ScriptApp.AuthorizationStatus.REQUIRED) {
    return page_('老師執行授權', '請由部署老師確認 Google 試算表權限，再重新開啟管理頁。', authorization.getAuthorizationUrl(), '確認 Google 權限');
  }
  assertDeploymentOwner_();
  return HtmlService.createHtmlOutputFromFile('TeacherAdminUI').setTitle('HKDSE ICT 老師管理').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function teacherAdminBootstrap() {
  assertDeploymentOwner_();
  const token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  CacheService.getScriptCache().put('teacher-console-' + token, Session.getActiveUser().getEmail().toLowerCase(), 1800);
  const spreadsheet = activeOrConfiguredSpreadsheet_();
  ensureSheet_(spreadsheet, SCHOOL_SYNC_SHEETS.students);
  const read = teacherAdminReader_(spreadsheet);
  const lookups = teacherAdminLookups_(spreadsheet, read);
  let initialData = null;
  // A damaged/uninitialised dashboard must not block access to roster/group repair screens.
  try { initialData = teacherAdminReadData_(spreadsheet, { table: 'dashboard' }, read); } catch (error) { /* The first table read will display its error. */ }
  if (initialData) delete initialData.lookups; // Send the roster/member lookup once, not twice.
  return {
    token, spreadsheetUrl: spreadsheet.getUrl(), studentUrl: ScriptApp.getService().getUrl(),
    googleLogin: googleAuthPublicStatus_(), authSettingsUrl: ScriptApp.getService().getUrl() + '?auth-settings=1',
    tables: Object.keys(SCHOOL_SYNC_SHEETS).map(key => ({ key, name: SCHOOL_SYNC_SHEETS[key].name,
      columns: SCHOOL_SYNC_SHEETS[key].headers.filter(column => column !== 'AccountKey' && column !== 'RecentMocksJson'),
      editable: TEACHER_ADMIN_FIELDS[key] || [] })),
    resources: TEACHER_ADMIN_RESOURCES, lookups, initialData
  };
}

function teacherAdminRead(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  const spreadsheet = activeOrConfiguredSpreadsheet_();
  return teacherAdminReadData_(spreadsheet, request, teacherAdminReader_(spreadsheet));
}

/** Memoization lives only in this RPC, never in a shared cache or browser storage. */
function teacherAdminReader_(spreadsheet) {
  const rows = new Map();
  const read = key => {
    if (!rows.has(key)) rows.set(key, teacherAdminRows_(spreadsheet, key));
    return rows.get(key);
  };
  read.invalidate = key => rows.delete(key);
  return read;
}

function teacherAdminReadData_(spreadsheet, request, read) {
  const definition = teacherAdminDefinition_(request.table);
  const rows = read(request.table);
  const query = String(request.search || '').trim().toLowerCase().slice(0, 100);
  const students = read('students');
  const allowed = definition.headers.filter(field => !['AccountKey', 'RecentMocksJson'].includes(field));
  const studentMap = new Map(students.map(row => [String(row.StudentId), row]));
  const groupMemberSet = request.groupId && !definition.headers.includes('GroupId')
    ? new Set(read('groupMembers').filter(m => String(m.GroupId) === String(request.groupId) && truthy_(m.Active)).map(m => String(m.StudentId)))
    : null;
  const filtered = rows.filter(row => {
    const student = request.table === 'students' ? row : studentMap.get(String(row.StudentId));
    if (request.className && (!student || String(student.Class) !== String(request.className))) return false;
    if (request.studentId && String(row.StudentId) !== String(request.studentId)) return false;
    if (request.groupId) {
      if (groupMemberSet) { if (!groupMemberSet.has(String(row.StudentId))) return false; }
      else if (String(row.GroupId) !== String(request.groupId)) return false;
    }
    if (request.assignmentId && String(row.AssignmentId) !== String(request.assignmentId)) return false;
    return !query || allowed.some(field => String(row[field] || '').toLowerCase().includes(query))
      || Boolean(student && [student.ChineseName, student.EnglishName, student.Class].some(value => String(value || '').toLowerCase().includes(query)));
  });
  let analytics = null;
  if (request.table === 'dashboard') {
    const latestMap = new Map(read('latest').map(row => [String(row.StudentId), row]));
    const buckets = [0, 0, 0, 0, 0];
    const completion = { completed: 0, inProgress: 0, notStarted: 0, overdue: 0 };
    const classAgg = new Map();
    const ranked = filtered.map(row => {
      const sid = String(row.StudentId || '');
      const l = latestMap.get(sid) || null;
      const score = computeLearningScore_(l, row);
      const acc = Math.round(Number(l && l.Accuracy || 0));
      const mins = Math.round(Number(row.ActiveMinutes || 0));
      const pages = Number(l && l.VisitedLessons || row.PagesVisited || 0);
      const attempts = Number(l && l.QuestionAttempts || row.ExerciseAttempts || 0);
      const doneA = Number(row.AssignmentsCompleted || 0);
      const totA = Number(row.AssignmentsTotal || 0);
      const overdueA = Number(row.OverdueAssignments || 0);
      buckets[Math.min(4, Math.floor(Math.max(0, score) / 20))] += 1;
      if (overdueA > 0) completion.overdue += 1;
      else if (totA > 0 && doneA >= totA) completion.completed += 1;
      else if (doneA > 0 || attempts > 0 || mins > 0) completion.inProgress += 1;
      else completion.notStarted += 1;
      const cls = String(row.Class || '未分班');
      const curCls = classAgg.get(cls) || { className: cls, count: 0, scoreSum: 0 };
      curCls.count += 1; curCls.scoreSum += score;
      classAgg.set(cls, curCls);
      return {
        studentId: sid, className: cls, classNo: String(row.ClassNo || ''),
        name: String(row.ChineseName || row.EnglishName || sid),
        score, accuracy: acc, activeMinutes: mins, pagesVisited: pages,
        attempts, doneA, totA, synced: Boolean(l || mins > 0 || attempts > 0)
      };
    }).sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || b.attempts - a.attempts);
    const n = ranked.length || 1;
    analytics = {
      totalStudents: ranked.length,
      syncedStudents: ranked.filter(r => r.synced).length,
      avgScore: Math.round(ranked.reduce((s, r) => s + r.score, 0) / n),
      avgAccuracy: Math.round(ranked.reduce((s, r) => s + r.accuracy, 0) / n),
      avgMinutes: Math.round(ranked.reduce((s, r) => s + r.activeMinutes, 0) / n),
      avgAttempts: Math.round(ranked.reduce((s, r) => s + r.attempts, 0) / n),
      scoreBuckets: buckets,
      completion,
      classBreakdown: Array.from(classAgg.values()).map(c => ({ className: c.className, count: c.count, avgScore: Math.round(c.scoreSum / (c.count || 1)) })).sort((a, b) => a.className.localeCompare(b.className)),
      ranking: ranked.slice(0, 30)
    };
  }
  const size = Math.max(10, Math.min(100, Math.floor(Number(request.pageSize) || 50)));
  const page = Math.max(1, Math.min(Math.ceil(filtered.length / size) || 1, Math.floor(Number(request.page) || 1)));
  const result = filtered.slice((page - 1) * size, page * size).map(row => teacherAdminPublicRow_(request.table, row));
  return { rows: result, total: filtered.length, page, pageSize: size, lookups: teacherAdminLookups_(spreadsheet, read),
    analytics,
    studentCount: definition.headers.includes('StudentId') ? new Set(filtered.filter(row => row.StudentId).map(row => String(row.StudentId))).size : null,
    fetchedAt: new Date().toISOString(),
    counts: { students: students.length, activeStudents: students.filter(row => row.Status === 'ACTIVE').length,
      linkedStudents: students.filter(row => Boolean(row.AccountKey)).length,
      groups: read('groups').filter(row => truthy_(row.Active)).length,
      assignments: read('assignments').filter(row => ['PUBLISHED', 'ACTIVE'].includes(row.Status)).length } };
}

function teacherAdminSave(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  if (!TEACHER_ADMIN_FIELDS[request.table]) throw new Error('學習紀錄只供檢視，不可修改。');
  return teacherAdminLocked_(() => {
    const spreadsheet = activeOrConfiguredSpreadsheet_();
    const definition = teacherAdminDefinition_(request.table);
    const sheet = teacherAdminSheet_(spreadsheet, request.table);
    const rows = teacherAdminRows_(spreadsheet, request.table);
    const current = request.key ? teacherAdminCurrent_(request, rows) : null;
    const next = teacherAdminValidate_(spreadsheet, request.table, request.values || {}, current, rows);
    const keyField = definition.headers[0];
    if (!current) {
      if (request.table === 'groupMembers') next.RecordKey = next.StudentId + '|' + next.GroupId;
      else if (request.table === 'assignmentTargets') next.RecordKey = next.AssignmentId + '|' + next.TargetType + '|' + next.TargetId;
      else next[keyField] = ({ students: 'STU', groups: 'GRP', assignments: 'TASK', assignmentItems: 'ITEM' }[request.table]) + '-' + Utilities.getUuid().replace(/-/g, '').slice(0, 12).toUpperCase();
      if (rows.some(row => String(row[keyField]) === String(next[keyField]))) throw new Error('這個成員或對象已存在，請編輯原有紀錄。');
      const headers = request.table === 'students' ? studentHeaders_(sheet) : definition.headers;
      teacherAdminAppendRows_(spreadsheet, request.table, [headers.map(field => next[field] === undefined ? '' : next[field])]);
    } else {
      if (request.table === 'students') sheet.getRange(current.rowNumber, 3).setNumberFormat('@');
      teacherAdminWriteFields_(sheet, current.rowNumber, definition.headers, TEACHER_ADMIN_FIELDS[request.table], next);
    }
    SpreadsheetApp.flush();
    return { message: current ? '修改已儲存。' : '新紀錄已建立。', lookups: teacherAdminLookups_(spreadsheet) };
  });
}

/** Add/reactivate members in one validated batch; never delete their learning records. */
function teacherAdminAddMembers(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  return teacherAdminLocked_(() => {
    const spreadsheet = activeOrConfiguredSpreadsheet_();
    const read = teacherAdminReader_(spreadsheet);
    const group = read('groups').find(row => row.GroupId === request.groupId && truthy_(row.Active));
    if (!group) throw new Error('請先選擇有效群組。');
    const ids = Array.from(new Set(Array.isArray(request.studentIds) ? request.studentIds.map(String) : []));
    if (!ids.length || ids.length > 300) throw new Error('每次請選擇 1–300 名學生。');
    const activeStudents = new Set(read('students').filter(row => row.Status === 'ACTIVE').map(row => String(row.StudentId)));
    if (ids.some(id => !activeStudents.has(id))) throw new Error('所選學生不存在或已停用，請重新整理。');
    const sheet = teacherAdminSheet_(spreadsheet, 'groupMembers');
    const rows = read('groupMembers').filter(row => row.GroupId === request.groupId);
    const members = new Map();
    rows.forEach(row => {
      if (members.has(String(row.StudentId))) throw new Error('群組成員有重複紀錄，請先核對試算表，未有寫入。');
      members.set(String(row.StudentId), row);
    });
    const additions = [], reactivations = [];
    let skipped = 0;
    ids.forEach(id => {
      const existing = members.get(id);
      if (existing && truthy_(existing.Active)) skipped++;
      else if (existing) reactivations.push('D' + existing.rowNumber);
      else additions.push([id + '|' + request.groupId, id, request.groupId, true]);
    });
    if (reactivations.length) sheet.getRangeList(reactivations).setValue(true);
    teacherAdminAppendRows_(spreadsheet, 'groupMembers', additions);
    if (reactivations.length || additions.length) { SpreadsheetApp.flush(); read.invalidate('groupMembers'); }
    return { message: '新增 ' + additions.length + ' 人，重新啟用 ' + reactivations.length + ' 人，已在群組 ' + skipped + ' 人（未重複寫入）。',
      added: additions.length, reactivated: reactivations.length, skipped, lookups: teacherAdminLookups_(spreadsheet, read) };
  });
}

/** Four-column roster import: new students only. Validation finishes before any write. */
function teacherAdminImportStudents(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  return teacherAdminLocked_(() => {
    if (!Array.isArray(request.rows) || !request.rows.length || request.rows.length > 300) throw new Error('每次可匯入 1–300 名學生。');
    const spreadsheet = activeOrConfiguredSpreadsheet_();
    const existing = teacherAdminRows_(spreadsheet, 'students');
    const prepared = [];
    request.rows.forEach(values => {
      const next = teacherAdminValidate_(spreadsheet, 'students', Object.assign({}, values, { Status: 'ACTIVE' }), null, existing.concat(prepared));
      next.StudentId = 'STU-' + Utilities.getUuid().replace(/-/g, '').slice(0, 12).toUpperCase();
      prepared.push(next);
    });
    const headers = studentHeaders_(teacherAdminSheet_(spreadsheet, 'students'));
    teacherAdminAppendRows_(spreadsheet, 'students', prepared.map(row => headers.map(field => row[field] === undefined ? '' : row[field])));
    return { message: '已匯入 ' + prepared.length + ' 名學生。Google 登入啟用後，學生首次選自己的班別及學號即可。', lookups: teacherAdminLookups_(spreadsheet) };
  });
}


function teacherAdminExportGroups(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request || {});
  const spreadsheet = activeOrConfiguredSpreadsheet_();
  const read = teacherAdminReader_(spreadsheet);
  const groups = read('groups').filter(row => truthy_(row.Active));
  const members = read('groupMembers').filter(row => truthy_(row.Active));
  const students = read('students').filter(row => String(row.Status || '').toUpperCase() === 'ACTIVE');
  const studentMap = new Map(students.map(row => [String(row.StudentId || ''), row]));
  const latestMap = new Map(read('latest').map(row => [String(row.StudentId || ''), row]));
  const dashMap = new Map(read('dashboard').map(row => [String(row.StudentId || ''), row]));
  const targetGroupId = String(request && request.groupId || '').trim();
  const selectedGroups = targetGroupId ? groups.filter(g => String(g.GroupId) === targetGroupId) : groups;

  const groupSummary = [];
  const memberDetails = [];

  selectedGroups.forEach(group => {
    const gid = String(group.GroupId || '');
    const gname = String(group.GroupName || gid);
    const memberIds = Array.from(new Set(
      members.filter(m => String(m.GroupId) === gid && studentMap.has(String(m.StudentId))).map(m => String(m.StudentId))
    ));
    const records = memberIds.map(sid => {
      const st = studentMap.get(sid);
      const l = latestMap.get(sid) || null;
      const d = dashMap.get(sid) || null;
      const score = computeLearningScore_(l, d);
      const accuracy = Math.round(Number(l && l.Accuracy || 0));
      const activeMinutes = Math.round(Number(d && d.ActiveMinutes || 0));
      const pagesVisited = Number(l && l.VisitedLessons || (d && d.PagesVisited) || 0);
      const attempts = Number(l && l.QuestionAttempts || (d && d.ExerciseAttempts) || 0);
      const doneA = Number(d && d.AssignmentsCompleted || 0);
      const totA = Number(d && d.AssignmentsTotal || 0);
      const overdueA = Number(d && d.OverdueAssignments || 0);
      const synced = Boolean(l || activeMinutes > 0 || attempts > 0);
      return {
        studentId: sid, className: String(st.Class || ''), classNo: String(st.ClassNo || ''),
        chineseName: String(st.ChineseName || ''), englishName: String(st.EnglishName || ''),
        score, accuracy, activeMinutes, pagesVisited, attempts,
        assignmentsCompleted: doneA, assignmentsTotal: totA, overdueAssignments: overdueA, synced
      };
    }).sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || b.attempts - a.attempts);

    const n = records.length;
    const scores = records.map(r => r.score).sort((a, b) => a - b);
    const median = !n ? 0 : (n % 2 ? scores[(n - 1) / 2] : Math.round((scores[n / 2 - 1] + scores[n / 2]) / 2));
    const avg = fn => !n ? 0 : Math.round(records.reduce((s, r) => s + fn(r), 0) / n);
    const syncedCount = records.filter(r => r.synced).length;
    let completedCount = 0, inProgressCount = 0, overdueCount = 0, notStartedCount = 0;
    const buckets = [0, 0, 0, 0, 0];
    records.forEach((r, idx) => {
      buckets[Math.min(4, Math.floor(Math.max(0, r.score) / 20))] += 1;
      if (r.overdueAssignments > 0) overdueCount += 1;
      else if (r.assignmentsTotal > 0 && r.assignmentsCompleted >= r.assignmentsTotal) completedCount += 1;
      else if (r.assignmentsCompleted > 0 || r.attempts > 0 || r.activeMinutes > 0) inProgressCount += 1;
      else notStartedCount += 1;
      memberDetails.push(Object.assign({ groupId: gid, groupName: gname, rank: idx + 1 }, r));
    });

    groupSummary.push({
      groupId: gid,
      groupName: gname,
      groupType: String(group.GroupType || ''),
      academicYear: String(group.AcademicYear || ''),
      memberCount: n,
      syncedCount,
      syncRatePct: n ? Math.round((syncedCount / n) * 100) : 0,
      avgScore: avg(r => r.score),
      medianScore: median,
      topScore: n ? scores[n - 1] : 0,
      lowScore: n ? scores[0] : 0,
      avgAccuracy: avg(r => r.accuracy),
      avgMinutes: avg(r => r.activeMinutes),
      avgAttempts: avg(r => r.attempts),
      avgPages: avg(r => r.pagesVisited),
      completedCount,
      inProgressCount,
      overdueCount,
      notStartedCount,
      scoreBuckets: buckets
    });
  });

  const hkNow = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 19).replace('T', ' ');
  return { exportedAt: hkNow, groupSummary, memberDetails };
}

function teacherAdminRefresh(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  return teacherAdminLocked_(() => ({ message: refreshTeacherDashboard() }));
}

/** Only assignment requirements can be removed; provide short-lived, conflict-safe undo. */
function teacherAdminDeleteItem(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  return teacherAdminLocked_(() => {
    const spreadsheet = activeOrConfiguredSpreadsheet_();
    const row = teacherAdminCurrent_(Object.assign({}, request, { table: 'assignmentItems' }), teacherAdminRows_(spreadsheet, 'assignmentItems'));
    const assignment = teacherAdminRows_(spreadsheet, 'assignments').find(item => item.AssignmentId === row.AssignmentId);
    if (assignment && ['PUBLISHED', 'ACTIVE'].includes(assignment.Status)) throw new Error('請先將課業轉成草稿，再移除要求，避免學生完成度突然改變。');
    const undo = Utilities.getUuid().replace(/-/g, '');
    CacheService.getScriptCache().put('teacher-undo-' + undo, JSON.stringify({ token: request.token,
      values: SCHOOL_SYNC_SHEETS.assignmentItems.headers.map(field => teacherAdminScalar_(row[field])) }), 300);
    teacherAdminSheet_(spreadsheet, 'assignmentItems').deleteRow(row.rowNumber);
    return { message: '要求已移除，可在 5 分鐘內復原。', undo };
  });
}

function teacherAdminUndo(request) {
  assertDeploymentOwner_();
  teacherAdminAuthorize_(request);
  return teacherAdminLocked_(() => {
    if (!/^[a-f0-9]{32}$/i.test(String(request.undo || ''))) throw new Error('復原代碼無效。');
    const cache = CacheService.getScriptCache();
    const stored = cache.get('teacher-undo-' + request.undo);
    if (!stored) throw new Error('復原時限已過。請以試算表版本紀錄回復。');
    const record = JSON.parse(stored);
    if (record.token !== request.token) throw new Error('只可復原本次管理連線的操作。');
    const spreadsheet = activeOrConfiguredSpreadsheet_();
    if (teacherAdminRows_(spreadsheet, 'assignmentItems').some(row => row.ItemId === record.values[0])) throw new Error('紀錄已存在，不能重複復原。');
    const assignment = teacherAdminRows_(spreadsheet, 'assignments').find(row => row.AssignmentId === record.values[1]);
    if (!assignment) throw new Error('原課業已不存在，請先恢復課業。');
    if (['PUBLISHED', 'ACTIVE'].includes(assignment.Status)) throw new Error('請先將課業轉成草稿再復原要求。');
    teacherAdminAppendRows_(spreadsheet, 'assignmentItems', [record.values]);
    cache.remove('teacher-undo-' + request.undo);
    return { message: '要求已復原。' };
  });
}

function teacherAdminAuthorize_(request) {
  const token = String(request && request.token || '');
  const email = Session.getActiveUser().getEmail().toLowerCase();
  if (!/^[a-f0-9]{64}$/i.test(token) || CacheService.getScriptCache().get('teacher-console-' + token) !== email) throw new Error('管理連線已過期，請重新載入此頁。');
  CacheService.getScriptCache().put('teacher-console-' + token, email, 1800);
}

function teacherAdminLocked_(callback) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { return callback(); } finally { lock.releaseLock(); }
}

function teacherAdminDefinition_(key) {
  if (!Object.prototype.hasOwnProperty.call(SCHOOL_SYNC_SHEETS, key)) throw new Error('不支援的工作表。');
  return SCHOOL_SYNC_SHEETS[key];
}

function teacherAdminSheet_(spreadsheet, key) {
  const definition = teacherAdminDefinition_(key);
  const sheet = spreadsheet.getSheetByName(definition.name);
  if (!sheet) throw new Error('工作表未初始化，請先開啟老師設定頁。');
  if (key === 'students') { studentHeaders_(sheet); return sheet; }
  const headerRow = key === 'dashboard' ? 5 : 1;
  if (sheet.getRange(headerRow, 1, 1, definition.headers.length).getValues()[0].map(String).join('|') !== definition.headers.join('|')) throw new Error(definition.name + ' 欄位結構已變更，請先核對試算表。');
  return sheet;
}

function teacherAdminRows_(spreadsheet, key) {
  const sheet = teacherAdminSheet_(spreadsheet, key);
  const definition = teacherAdminDefinition_(key);
  const first = key === 'dashboard' ? 6 : 2;
  if (sheet.getLastRow() < first) return [];
  const headers = key === 'students' ? studentHeaders_(sheet) : definition.headers;
  return sheet.getRange(first, 1, sheet.getLastRow() - first + 1, headers.length).getValues()
    .map((values, index) => {
      const row = { rowNumber: first + index };
      headers.forEach((field, column) => { row[field] = values[column]; });
      return row;
    // Pre-filled checkbox cells are form controls, not records. Keep partially entered real rows.
    }).filter(row => definition.headers.some(field => !['Active', 'Required'].includes(field)
      && row[field] !== '' && row[field] !== null && row[field] !== undefined));
}

/** Batch contiguous editable cells without touching keys, login bindings or formulas in other columns. */
function teacherAdminWriteFields_(sheet, rowNumber, headers, fields, values) {
  const columns = fields.map(field => headers.indexOf(field)).sort((a, b) => a - b);
  if (columns.some(column => column < 0)) throw new Error('可編輯欄位結構不正確。');
  for (let index = 0; index < columns.length;) {
    const first = columns[index];
    let end = index + 1;
    while (end < columns.length && columns[end] === columns[end - 1] + 1) end++;
    sheet.getRange(rowNumber, first + 1, 1, end - index).setValues([columns.slice(index, end).map(column => values[headers[column]])]);
    index = end;
  }
}

/** Append after the last real row, not after thousands of template checkbox FALSE values.
 * Called only inside the teacher write lock. Never compact/move existing rows implicitly.
 */
function teacherAdminAppendRows_(spreadsheet, key, records) {
  if (!records.length) return;
  if (!TEACHER_ADMIN_FIELDS[key]) throw new Error('只可新增可編輯資料表的紀錄。');
  const sheet = teacherAdminSheet_(spreadsheet, key);
  const headers = key === 'students' ? studentHeaders_(sheet) : teacherAdminDefinition_(key).headers;
  if (records.some(row => !Array.isArray(row) || row.length !== headers.length)) throw new Error('新增紀錄的欄位數目不正確。');
  const width = Math.max(headers.length, sheet.getLastColumn());
  const count = Math.max(0, sheet.getLastRow() - 1);
  let start = 2;
  if (count) {
    const range = sheet.getRange(2, 1, count, width);
    const values = range.getValues(), formulas = range.getFormulas();
    for (let index = values.length - 1; index >= 0; index--) {
      // Preserve formulas returning "", partial records, checked boxes and data outside the schema.
      const occupied = formulas[index].some(Boolean) || values[index].some((value, column) =>
        value !== '' && value !== null && value !== undefined
        && !(value === false && ['Active', 'Required'].includes(headers[column])));
      if (occupied) { start = index + 3; break; }
    }
  }
  const end = start + records.length - 1;
  if (end > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), end - sheet.getMaxRows());
  if (key === 'students') sheet.getRange(start, 3, records.length, 1).setNumberFormat('@');
  // Writing only values retains the template's existing formats and validation.
  sheet.getRange(start, 1, records.length, headers.length).setValues(records);
}

function teacherAdminRevision_(key, row) {
  const values = teacherAdminDefinition_(key).headers.map(field => teacherAdminScalar_(row[field]));
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, JSON.stringify(values))).replace(/=+$/g, '');
}

function teacherAdminScalar_(value) { return value instanceof Date ? value.toISOString() : value === undefined || value === null ? '' : value; }

function teacherAdminPublicRow_(key, row) {
  const result = {};
  teacherAdminDefinition_(key).headers.forEach(field => {
    if (field !== 'AccountKey' && field !== 'RecentMocksJson') result[field] = teacherAdminScalar_(row[field]);
  });
  result._key = String(row[teacherAdminDefinition_(key).headers[0]] || '@row:' + row.rowNumber);
  if (TEACHER_ADMIN_FIELDS[key]) result._revision = teacherAdminRevision_(key, row);
  if (key === 'students') result._linked = Boolean(row.AccountKey);
  return result;
}

function teacherAdminCurrent_(request, rows) {
  const key = request.table || 'assignmentItems';
  const keyField = teacherAdminDefinition_(key).headers[0];
  const matches = rows.filter(row => String(row[keyField] || '@row:' + row.rowNumber) === String(request.key));
  if (matches.length !== 1 || teacherAdminRevision_(key, matches[0]) !== request.revision) throw new Error('紀錄已被另一個頁面修改。請重新整理後再編輯。');
  return matches[0];
}

function teacherAdminLookups_(spreadsheet, read) {
  read = read || teacherAdminReader_(spreadsheet);
  const students = read('students');
  const activeStudents = new Set(students.filter(row => row.Status === 'ACTIVE').map(row => String(row.StudentId)));
  const members = read('groupMembers').filter(row => row.StudentId && row.GroupId)
    .map(row => ({ studentId: String(row.StudentId), groupId: String(row.GroupId), active: truthy_(row.Active) }));
  const counts = new Map();
  members.forEach(row => {
    if (row.active && activeStudents.has(row.studentId)) {
      if (!counts.has(row.groupId)) counts.set(row.groupId, new Set());
      counts.get(row.groupId).add(row.studentId);
    }
  });
  return {
    students: students.map(row => ({ id: String(row.StudentId || ''), className: String(row.Class || ''), classNo: String(row.ClassNo || ''),
      name: String(row.ChineseName || row.EnglishName || ''), englishName: String(row.EnglishName || ''), status: row.Status, linked: Boolean(row.AccountKey) })).filter(row => row.id),
    groups: read('groups').filter(row => row.GroupId).map(row => ({ id: String(row.GroupId), name: String(row.GroupName), type: String(row.GroupType),
      active: truthy_(row.Active), year: String(row.AcademicYear), memberCount: counts.get(String(row.GroupId))?.size || 0 })),
    members,
    assignments: read('assignments').filter(row => row.AssignmentId).map(row => ({ id: String(row.AssignmentId), name: String(row.Title), status: String(row.Status) }))
  };
}

function teacherAdminValidate_(spreadsheet, key, input, current, rows) {
  const next = Object.assign({}, current || {});
  const text = (field, max, required) => {
    const value = String(teacherAdminScalar_(input[field] === undefined ? current && current[field] || '' : input[field])).trim();
    if ((required && !value) || value.length > max || /^[=+\-@]/.test(value)) throw new Error(field + ' 未填妥、過長或包含試算表公式前綴。');
    return value;
  };
  const choice = (field, allowed, fallback) => {
    const value = String(input[field] === undefined ? current && current[field] || fallback : input[field]).toUpperCase();
    if (!allowed.includes(value)) throw new Error(field + ' 選項不正確。');
    return value;
  };
  const bool = (field, fallback) => {
    const value = input[field] === undefined ? current && current[field] !== undefined ? current[field] : fallback : input[field];
    if (typeof value !== 'boolean' && !['TRUE', 'FALSE'].includes(String(value).toUpperCase())) throw new Error(field + ' 必須為勾選值。');
    return truthy_(value);
  };
  const numeric = (field, min, max, fallback) => {
    const raw = input[field] === undefined || input[field] === '' ? current && current[field] !== undefined ? current[field] : fallback : input[field];
    const value = Number(raw);
    if (!Number.isFinite(value) || value < min || value > max) throw new Error(field + ' 必須介乎 ' + min + '–' + max + '。');
    return value;
  };
  const reference = (field, table) => {
    const value = text(field, 80, true);
    if (!teacherAdminRows_(spreadsheet, table).some(row => String(row[teacherAdminDefinition_(table).headers[0]]) === value)) throw new Error(field + ' 指向不存在的紀錄。');
    if (current && String(current[field]) !== value && ['groupMembers', 'assignmentTargets', 'assignmentItems'].includes(key)) throw new Error('關聯識別碼不可變更；請停用／移除原紀錄，再建立新紀錄。');
    return value;
  };
  if (key === 'students') {
    next.Class = text('Class', 20, true).toUpperCase();
    next.ClassNo = text('ClassNo', 12, true);
    if (!/^[456][A-Z0-9 -]{0,19}$/.test(next.Class)) throw new Error('班別應以 4、5 或 6 開頭，例如 4A。');
    if (!/^\d{1,3}$/.test(next.ClassNo) || Number(next.ClassNo) < 1) throw new Error('學號請填 1–999 的數字，可保留前導零。');
    next.ChineseName = text('ChineseName', 60, true);
    next.EnglishName = text('EnglishName', 80, true);
    next.Status = choice('Status', ['ACTIVE', 'INACTIVE'], 'ACTIVE');
    if (rows.some(row => row.rowNumber !== (current && current.rowNumber) && String(row.Class).toUpperCase() === next.Class && Number(row.ClassNo) === Number(next.ClassNo))) throw new Error('相同班別及學號已存在，請編輯原學生。');
  } else if (key === 'groups') {
    next.GroupName = text('GroupName', 80, true);
    next.GroupType = choice('GroupType', ['LEVEL', 'ELECTIVE', 'CUSTOM'], 'CUSTOM');
    next.AcademicYear = text('AcademicYear', 20, true);
    if (!/^\d{4}[-/]\d{2}(?:\d{2})?$/.test(next.AcademicYear)) throw new Error('學年格式例：2026-2027 或 2026/27。');
    next.Active = bool('Active', true);
  } else if (key === 'groupMembers') {
    next.StudentId = reference('StudentId', 'students'); next.GroupId = reference('GroupId', 'groups'); next.Active = bool('Active', true);
    if (rows.some(row => row.rowNumber !== (current && current.rowNumber) && row.StudentId === next.StudentId && row.GroupId === next.GroupId)) throw new Error('群組已有這名成員，請編輯原紀錄。');
  } else if (key === 'assignments') {
    next.Title = text('Title', 100, true); next.Instructions = text('Instructions', 500, false);
    ['StartAt', 'DueAt'].forEach(field => {
      const raw = text(field, 40, false);
      if (raw && Number.isNaN(new Date(raw).getTime())) throw new Error(field + ' 日期不正確。');
      next[field] = raw ? new Date(raw) : '';
    });
    if (next.StartAt && next.DueAt && next.DueAt < next.StartAt) throw new Error('截止日期不可早於開始日期。');
    next.Status = choice('Status', ['DRAFT', 'PUBLISHED', 'ARCHIVED'], 'DRAFT');
    if (next.Status === 'PUBLISHED' && (!current
      || !teacherAdminRows_(spreadsheet, 'assignmentTargets').some(row => row.AssignmentId === current.AssignmentId && truthy_(row.Active))
      || !teacherAdminRows_(spreadsheet, 'assignmentItems').some(row => row.AssignmentId === current.AssignmentId))) throw new Error('先儲存草稿、加入派發對象及至少一項要求，才可發佈。');
  } else if (key === 'assignmentTargets') {
    next.AssignmentId = reference('AssignmentId', 'assignments');
    next.TargetType = choice('TargetType', ['ALL', 'GROUP', 'STUDENT'], 'GROUP');
    if (current && next.TargetType !== current.TargetType) throw new Error('對象類型不可變更；請停用原紀錄再新增。');
    next.TargetId = next.TargetType === 'ALL' ? '' : reference('TargetId', next.TargetType === 'GROUP' ? 'groups' : 'students');
    next.Active = bool('Active', true);
  } else if (key === 'assignmentItems') {
    next.AssignmentId = reference('AssignmentId', 'assignments');
    if (teacherAdminRows_(spreadsheet, 'assignments').some(row => row.AssignmentId === next.AssignmentId && ['PUBLISHED', 'ACTIVE'].includes(row.Status))) throw new Error('請先將課業轉成草稿，再修改要求。');
    next.ItemOrder = numeric('ItemOrder', 1, 1000, 1);
    if (!Number.isInteger(next.ItemOrder)) throw new Error('排序必須為整數。');
    next.RequirementType = choice('RequirementType', REQUIREMENT_TYPES, 'VISIT_PAGE');
    next.ResourceId = text('ResourceId', 100, false);
    if (next.ResourceId && !(next.RequirementType === 'MOCK_ATTEMPT' ? ['paper1', 'paper2'].includes(next.ResourceId) : TEACHER_ADMIN_RESOURCES.some(resource => resource.id === next.ResourceId))) throw new Error('教材識別碼不在網站目錄內。');
    if (['VISIT_PAGE', 'COMPLETE_LAYER', 'COMPLETE_GAME'].includes(next.RequirementType) && !next.ResourceId) throw new Error('此類要求必須選擇教材。');
    const resource = TEACHER_ADMIN_RESOURCES.find(item => item.id === next.ResourceId);
    if (['PRACTICE_ATTEMPTS', 'MIN_ACCURACY'].includes(next.RequirementType) && (!resource || resource.type !== 'lesson')) throw new Error('練習次數及正確率必須選擇一個課題。');
    if (next.RequirementType === 'COMPLETE_LAYER' && (!resource || !resource.layers)) throw new Error('此教材沒有分層課業。');
    if (next.RequirementType === 'COMPLETE_GAME' && (!resource || !resource.game)) throw new Error('此教材沒有可追蹤的課題遊戲。');
    next.TargetValue = numeric('TargetValue', 1, 100000, 1);
    next.MinimumPercentage = numeric('MinimumPercentage', 0, 100, 0);
    if (next.RequirementType !== 'MIN_ACCURACY' && next.MinimumPercentage !== 0) throw new Error('最低百分比只適用於正確率要求；其他類型請填 0。');
    if (next.RequirementType === 'MIN_ACCURACY' && next.MinimumPercentage < 1) throw new Error('正確率要求請填 1–100 的最低百分比。');
    next.Required = bool('Required', true);
    next.DirectUrl = text('DirectUrl', 240, false);
    if (next.DirectUrl && (!safeSiteUrl_(next.DirectUrl) || !TEACHER_ADMIN_RESOURCES.some(resource => resource.file === next.DirectUrl.replace(/^https:\/\/kenkmc\.github\.io\/hkdse_ict\//, '').split(/[?#]/)[0]))) throw new Error('只可連結本網站目錄內的教材頁面。');
    if (!next.DirectUrl && next.ResourceId) next.DirectUrl = (TEACHER_ADMIN_RESOURCES.find(resource => resource.id === next.ResourceId) || {}).file || 'mock.html';
  }
  return next;
}
