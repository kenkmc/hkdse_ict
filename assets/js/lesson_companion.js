(function initialiseLessonCompanion() {
    "use strict";

    const platform = window.HKDSE_ICT;
    const learning = window.HKDSE_ICT_LEARNING;
    const questionBank = window.HKDSE_ICT_QUESTIONS || [];
    const progress = window.HKDSEProgress;
    if (!platform || !learning?.pages) return;

    const item = platform.getItemByPath(window.location.pathname);
    const page = item ? learning.pages[item.id] : null;
    const nav = document.querySelector(".platform-shell-nav");
    if (!item || !page || !nav || document.querySelector(".lesson-companion")) return;
    const expandedByDefault = false;
    const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[character]);
    const layerStorageKey = "hkdse-ict-layered-learning-v1";
    const zeroStartStorageKey = "hkdse-ict-zero-start-v1";
    const readLayerProgress = () => {
        try {
            const stored = JSON.parse(window.localStorage.getItem(layerStorageKey) || "{}");
            return stored && typeof stored === "object" ? stored : {};
        } catch (error) {
            return {};
        }
    };
    const allLayerProgress = readLayerProgress();
    const pageLayerProgress = allLayerProgress[item.id] && typeof allLayerProgress[item.id] === "object"
        ? allLayerProgress[item.id]
        : { activeLevelId: "foundation", levels: {} };
    pageLayerProgress.levels ||= {};
    const saveLayerProgress = () => {
        try {
            allLayerProgress[item.id] = pageLayerProgress;
            window.localStorage.setItem(layerStorageKey, JSON.stringify(allLayerProgress));
            return true;
        } catch (error) {
            return false;
        }
    };
    const featuredQuestion = page.featuredQuestionId
        ? questionBank.find(question => question.id === page.featuredQuestionId)
        : null;
    const readZeroStartProgress = () => {
        try {
            const stored = JSON.parse(window.localStorage.getItem(zeroStartStorageKey) || "{}");
            return stored && typeof stored === "object" ? stored : {};
        } catch (error) {
            return {};
        }
    };
    const zeroStartProgress = readZeroStartProgress();
    const pageZeroStart = new Set(Array.isArray(zeroStartProgress[item.id]) ? zeroStartProgress[item.id] : []);


    /* === EASY_STEP_GUIDE_20261203 === */
    const EASY_GUIDES = {"cha-1": {"theme": "ipo", "analogy": "🍜 就像茶餐廳落單：你講想食咩（輸入）→ 廚房按食譜煮（處理）→ 端上熱辣辣公仔麵（輸出）！", "steps": [{"emoji": "📥", "title": "1. 輸入原料（數據）", "text": "未整理的零碎數字（例如「85」）叫數據，靠鍵盤或掃描器輸入電腦。"}, {"emoji": "⚙️", "title": "2. 按食譜處理", "text": "電腦跟住預先存好的「儲存程式」自動加減排序，不用人手重計。"}, {"emoji": "📤", "title": "3. 輸出有用資訊", "text": "整理完變成「小明中文 85 分，全班第一！」，幫我們做決定。"}]}, "cha-2": {"theme": "shield", "analogy": "🛡️ 就像機場過關：保安檢查護照有冇過期（數據校驗），再叫你核對兩次姓名（數據驗證）！", "steps": [{"emoji": "🧱", "title": "1. 資料像積木層層疊", "text": "單個字元 → 欄位（姓名）→ 一行紀錄（某位同學）→ 整個檔案。"}, {"emoji": "✅", "title": "2. 電腦自動把關（校驗）", "text": "分數輸入 150 分？電腦會即刻彈提示擋住，這叫「範圍檢查」。"}, {"emoji": "👀", "title": "3. 抄兩次核對（驗證）", "text": "重設密碼時要打兩次一樣，確保自己沒有手誤打錯字！"}]}, "cha-3": {"theme": "binary", "analogy": "💡 電腦裡面全是小小電燈掣：開燈是 1，關燈是 0！文字、相片和音樂都用 0 和 1 砌出來。", "steps": [{"emoji": "0️⃣", "title": "1. 只有 0 和 1（二進制）", "text": "電腦不懂 2 至 9，只靠一排燈掣開關（0 與 1）來記住所有數字。"}, {"emoji": "🔤", "title": "2. 每個字都有門牌（編碼）", "text": "Unicode (UTF-8) 就像全球字典，幫繁體中文、英文和 Emoji 都配好編號。"}, {"emoji": "🖼️", "title": "3. 相片由小方格組成", "text": "放大相片見到的小方格叫「像素」；轉成 JPG 壓縮可令檔案變輕更快下載！"}]}, "cha-4": {"theme": "grid", "analogy": "🧮 試算表就像一塊會自己計數的魔法格仔紙，改一個價錢，總數會一秒自動變！", "steps": [{"emoji": "🏢", "title": "1. 門牌位址（如 B2）", "text": "先讀直行英文字母，再讀橫行數字；寫公式記住用 = 開頭！"}, {"emoji": "🔒", "title": "2. 魔法膠紙 $ 鎖定", "text": "往下拉複製公式時，幫固定不變的格子加上 $（如 $E$1）就不會走位。"}, {"emoji": "🔍", "title": "3. 偵探 XLOOKUP", "text": "想在名單搵人再帶回分數？用 XLOOKUP，還可以點「試算表輕鬆自學室」邊玩邊學！"}]}, "cha-5": {"theme": "db", "analogy": "🗄️ 數據庫就像學校的超級檔案櫃：每個抽屜放一種表格，用「學生證號碼」一秒搵到你！", "steps": [{"emoji": "🔑", "title": "1. 獨一無二的主鍵", "text": "兩個人可以同名，但「學生證號碼」不會重複，這就是主鍵（Primary Key）。"}, {"emoji": "🔎", "title": "2. 用「查詢」篩出目標", "text": "想只看「欠書未還」的同學？開一個查詢（Query）一鍵篩出來！"}, {"emoji": "📄", "title": "3. 表單輸入、報表列印", "text": "「表單」像填問卷方便輸入；「報表」幫你排好版面直接印出來。"}]}, "chb-1": {"theme": "cpu", "analogy": "👨‍🍳 CPU 是餐廳大廚，RAM 是手邊工作檯（快但收工清空），硬碟／SSD 是大雪櫃（關機都留得住）！", "steps": [{"emoji": "🧠", "title": "1. 大腦 CPU 三步曲", "text": "CPU 每次都做三件事：拎指令（提取）→ 睇明做咩（解碼）→ 動手計數（執行）。"}, {"emoji": "⚡", "title": "2. 主記憶體 RAM", "text": "正在開住的程式會放上 RAM 工作檯，速度超快，但一熄機就會清空！"}, {"emoji": "💾", "title": "3. 輔助儲存（SSD/硬碟）", "text": "相片和功課要放進「大雪櫃」長期保存，關機後明天開機仍在。"}]}, "chb-2": {"theme": "os", "analogy": "🚦 作業系統（OS）就像大廈大堂經理：你按掣要印功課，經理負責安排排隊和叫印表機開工！", "steps": [{"emoji": "🖥️", "title": "1. 硬件與你的橋樑", "text": "Windows、iOS、Android 都是作業系統，讓我們點圖示就操控到電腦。"}, {"emoji": "📋", "title": "2. 同時聽歌又打字（多工）", "text": "作業系統像交通燈，快速輪流把 CPU 時間分給不同程式，讓你感覺同時運作。"}, {"emoji": "🔌", "title": "3. 翻譯員（驅動程式）", "text": "新買滑鼠或印表機插上電腦時，靠驅動程式幫作業系統翻譯指令。"}]}, "chc-1": {"theme": "net", "analogy": "🛣️ 交換器（Switch）像課室傳紙仔，路由器（Router）像港鐵轉車站，幫資料揀路線去不同地方！", "steps": [{"emoji": "🏠", "title": "1. 局域網 LAN vs 廣域網 WAN", "text": "學校電腦室連在一起叫 LAN；把全球網絡連起來的互聯網就是最大 WAN！"}, {"emoji": "🔀", "title": "2. 交換器與路由器分工", "text": "交換器負責校內把資料送給指定電腦；路由器負責連接外面互聯網。"}, {"emoji": "📶", "title": "3. 有線快定無線方便？", "text": "光纖／網線最快最穩陣；Wi-Fi 方便行來行去，但穿牆會變弱。"}]}, "chc-2": {"theme": "packet", "analogy": "📮 分組交換就像寄一本厚漫畫：拆開寫編號當明信片分頭寄出，對方收到再按頁碼砌回一本！", "steps": [{"emoji": "📖", "title": "1. 電話簿 DNS", "text": "我們記網址（如 google.com），DNS 電話簿幫我們查出真正的 IP 門牌號碼。"}, {"emoji": "✂️", "title": "2. TCP 切片加編號", "text": "大檔案會被 TCP 切成細細個「封包」並寫上 1、2、3 號，跌咗仲會叫人補寄！"}, {"emoji": "🧭", "title": "3. IP 帶路送達", "text": "IP 負責在每個封包寫上收件人地址，讓沿途路由器一步步送過去。"}]}, "chc-3": {"theme": "net", "analogy": "☁️ 雲端服務就像借用超級圖書館：不用自己買書櫃，打開瀏覽器隨時隨地和同學一齊做簡報！", "steps": [{"emoji": "📧", "title": "1. 寄信與收信協定", "text": "SMTP 負責把電郵「寄出去」，IMAP 負責讓手機和電腦「同步收信」。"}, {"emoji": "🎬", "title": "2. 串流睇片不用等", "text": "睇 YouTube 一邊下載一邊播叫「串流」，先預載幾秒（緩衝）就不會卡頓。"}, {"emoji": "☁️", "title": "3. 雲端協作（SaaS）", "text": "免安裝軟件、跨裝置登入即可多人即時修改同一份文件。"}]}, "chc-4": {"theme": "web", "analogy": "🏠 寫網頁就像起屋：HTML 是「磚頭和骨架」，CSS 是「油漆和靚靚裝修」！", "steps": [{"emoji": "🧱", "title": "1. HTML 搭骨架", "text": "用標籤話俾瀏覽器知邊度係標題 <h1>、段落 <p>、圖片 <img> 同連結 <a>。"}, {"emoji": "🎨", "title": "2. CSS 做裝修", "text": "改一個外部 CSS 檔，就可以一鍵統一全個網站的顏色、字體和手機排版！"}, {"emoji": "♿", "title": "3. 貼心 alt 文字", "text": "幫每張圖加上 alt 描述，圖片載不到或視障人士用讀屏器都睇得明。"}]}, "chc-5": {"theme": "shield", "analogy": "🔐 防火牆像大廈大閘保安，加密就像把日記寫成暗號，只有拎住密碼鎖匙的人先睇得明！", "steps": [{"emoji": "🎣", "title": "1. 認清釣魚陷阱", "text": "見到「帳戶立即停用，快按連結輸入密碼」先停一停，檢查網址真偽！"}, {"emoji": "🔒", "title": "2. HTTPS 與公開鎖匙", "text": "網址列有鎖頭代表傳送資料已加密，黑客中途偷睇都只見到亂碼。"}, {"emoji": "🛡️", "title": "3. 保安好習慣", "text": "使用長而獨特的密碼、開啟雙重認證（2FA）及定期備份重要功課。"}]}, "chd-1": {"theme": "flow", "analogy": "🧩 整理亂糟糟的房間太難？先分成「書枱、衣櫃、地板」逐塊執——這就是「計算思維」的拆解！", "steps": [{"emoji": "✂️", "title": "1. 拆細問題（拆解）", "text": "把大任務拆成幾個簡單小步驟，每次只解決一小塊。"}, {"emoji": "🔎", "title": "2. 搵規律＋抓重點", "text": "留意重複出現的做法（模式識別），忽略無關細節（抽象化）。"}, {"emoji": "📋", "title": "3. 寫清楚輸入與輸出", "text": "動手寫程式前，先列明要輸入咩資料、計咩數、最後要印出咩結果。"}]}, "chd-2": {"theme": "flow", "analogy": "🗺️ 流程圖與虛擬碼就像「煮飯步驟圖」，畫清楚每一步先後次序，電腦就不會行錯路！", "steps": [{"emoji": "➡️", "title": "1. 循序（一步跟一步）", "text": "由上而下順序執行，例如先問姓名，再顯示歡迎語句。"}, {"emoji": "🔀", "title": "2. 選擇（岔路口）", "text": "「如果落雨就帶遮，否則唔帶」——用菱形框或 IF-ELSE 做決定。"}, {"emoji": "🔁", "title": "3. 迴圈（重複做）", "text": "同一件事要做 10 次或做到達標為止，用迴圈就不用抄寫 10 次！"}]}, "chd-3": {"theme": "code", "analogy": "📦 變數像貼了名牌的收納盒，陣列（List）像一排編好號的儲物櫃，副程式像可重用的萬用工具箱！", "steps": [{"emoji": "📦", "title": "1. 變數記資料", "text": "把分數放進 score = 80 盒子裡，之後隨時拿出來加減或顯示。"}, {"emoji": "🗄️", "title": "2. 陣列放一排同類資料", "text": "全班 30 個分數放進同一個串列，配合迴圈幾行就計完平均分。"}, {"emoji": "🧰", "title": "3. 副程式（函數）", "text": "把常用功能包成小工具，需要時呼叫一次即可，乾淨又易改！"}]}, "chd-4": {"theme": "bug", "analogy": "🕵️ 除錯就像捉迷藏：語法錯係「寫錯字」電腦直接停低；邏輯錯係「計錯數」要靠追蹤表逐行捉蟲！", "steps": [{"emoji": "✏️", "title": "1. 語法錯 vs 邏輯錯", "text": "少寫括號係語法錯（行唔到）；行得到但計錯答案係邏輯錯！"}, {"emoji": "📏", "title": "2. 測試邊界最關鍵", "text": "有效分數 0–100？除了試 50，一定要試 -1、0、100、101 捉邊界蟲！"}, {"emoji": "📋", "title": "3. 追蹤表逐步記低", "text": "每行程式跑完都抄下變數的新數值，一眼看穿哪一行開始算錯。"}]}, "che-1": {"theme": "ai", "analogy": "🤖 AI 像勤力的實習生，你給它看什麼教材它就學什麼——如果教材本身有偏見，AI 也會學壞！", "steps": [{"emoji": "🧠", "title": "1. AI 的好處與風險", "text": "AI 幫我們翻譯、醫療輔助超快，但仍會有「數據偏差」和錯誤，需要人類把關。"}, {"emoji": "📡", "title": "2. 物聯網（IoT）", "text": "冷氣、手錶、門鎖全部連上網，方便生活，但要小心預設密碼洩露私隱。"}, {"emoji": "🌉", "title": "3. 縮窄數碼鴻溝", "text": "協助基層與長者獲得裝置、上網及數碼培訓，不讓任何人被科技拋下。"}]}, "che-2": {"theme": "shield", "analogy": "🪑 坐姿端正＋每 20 分鐘望遠處保護眼睛；上網轉發消息前先「停一停、查一查」做精明數碼公民！", "steps": [{"emoji": "👀", "title": "1. 人體工學護健康", "text": "螢幕頂部與眼睛平齊、手腕平放、定時伸展，預防手腕勞損（RSI）與眼乾。"}, {"emoji": "🔍", "title": "2. 資訊素養防假消息", "text": "見到誇張新聞先查作者、日期與可靠來源，不要衝動轉發！"}, {"emoji": "👣", "title": "3. 愛護數碼足跡與私隱", "text": "網上留言會留底，尊重他人私隱、拒絕起底與網絡欺凌。"}]}, "che-3": {"theme": "shield", "analogy": "©️ 作品就像別人辛辛苦苦畫好的畫：想借來用要先問准、寫明作者，不可以擦掉人名當自己畫！", "steps": [{"emoji": "©️", "title": "1. 版權保護創作", "text": "文章、相片、音樂和軟件一創作好就受版權保護，不可隨意盜用。"}, {"emoji": "🤝", "title": "2. 創用 CC（Creative Commons）", "text": "見到 CC BY-NC 代表非商業用途可用，但一定要寫明原作者姓名！"}, {"emoji": "💻", "title": "3. 免費 ≠ 開源", "text": "Freeware 免費但不公開原始碼；開源軟件（Open-source）才容許查看及修改程式碼。"}]}, "ea-1": {"theme": "db", "analogy": "🔗 主鍵是「身份證」，外鍵是「指向另一張表的聯絡卡」，保證兩張表連得實、不會出現幽靈紀錄！", "steps": [{"emoji": "🔑", "title": "1. 實體完整性", "text": "主鍵絕不可以重複，也不可以留空（NULL），確保每行都找得到主人。"}, {"emoji": "🔗", "title": "2. 參照完整性", "text": "外鍵一定要對應到另一張表真實存在的主鍵，避免訂單指向不存在的客人。"}, {"emoji": "↩️", "title": "3. 失敗就回滾（Rollback）", "text": "轉帳扣錢後中途斷線？數據庫會自動 Rollback 回復原狀，不會白白扣錢！"}]}, "ea-2": {"theme": "db", "analogy": "🗣️ SQL 就像跟數據庫對話的英文指令：SELECT（睇邊欄）、FROM（邊張表）、WHERE（要咩條件）！", "steps": [{"emoji": "🔍", "title": "1. 必背三句查詢", "text": "SELECT 選欄位 → FROM 指定數據表 → WHERE 篩出符合條件的紀錄。"}, {"emoji": "📊", "title": "2. 分組計數（GROUP BY）", "text": "配合 COUNT、SUM、AVG，一秒算出每班有多少人和平均分。"}, {"emoji": "🤝", "title": "3. 跨表合併（JOIN）", "text": "用主鍵配外鍵把「學生表」和「成績表」連起來一次查出姓名與分數！"}]}, "ea-3": {"theme": "db", "analogy": "🧹 正規化就像執屋：原本全部塞在同一張大表（改一次地址要改十行），拆開成乾淨小表就不怕重複出錯！", "steps": [{"emoji": "🗺️", "title": "1. 先畫關係圖（ERD）", "text": "找出主角（實體）和他們是一對多還是多對多關係，再決定怎樣建表。"}, {"emoji": "1️⃣", "title": "2. 1NF 拆開單一格", "text": "每一格只放一個值（不能同一格寫「物理, 化學」），並定好主鍵。"}, {"emoji": "3️⃣", "title": "3. 2NF / 3NF 去重複", "text": "把只跟部分主鍵或非主鍵有關的資料獨立拆表，杜絕修改資料漏改的異常！"}]}, "eb-1": {"theme": "packet", "analogy": "🍽️ 瀏覽器是「食客（客戶端）」，網站主機是「廚房（伺服器）」；GET 像大聲叫外賣，POST 像把密碼放信封交給收銀！", "steps": [{"emoji": "💻", "title": "1. 客戶端問、伺服器答", "text": "你在瀏覽器按連結發出 HTTP 請求，伺服器準備好網頁資料回傳給你。"}, {"emoji": "✉️", "title": "2. GET vs POST", "text": "搜尋商品用 GET（網址見到字方便分享）；登入密碼一定要用 HTTPS + POST 放進請求主體！"}, {"emoji": "🚪", "title": "3. 連接埠像大樓房號", "text": "同一個 IP 靠 Port 分服務：HTTPS 走 443、HTTP 走 80、DNS 走 53。"}]}, "eb-2": {"theme": "web", "analogy": "⚡ JavaScript 在你手機即場檢查有沒有漏填（快！）；伺服器端再複查一次先寫入數據庫（安全！）", "steps": [{"emoji": "⚡", "title": "1. 客戶端腳本（JavaScript）", "text": "在瀏覽器即時提示「電郵格式錯了」，不用等伺服器回覆，體驗超流暢。"}, {"emoji": "🛡️", "title": "2. 伺服器端把關", "text": "黑客可以繞過瀏覽器檢查，所以真正存入數據庫前，伺服器一定要再檢查一次！"}, {"emoji": "🍪", "title": "3. Cookie 與 Session", "text": "Cookie 記在瀏覽器（適合記深淺色主題）；Session 記在伺服器（適合記登入身份）。"}]}, "ec-1": {"theme": "flow", "analogy": "📚 二分搜尋就像揭厚字典：先從正中間翻開，目標較小就扔掉右半本，幾下就找到！", "steps": [{"emoji": "🔎", "title": "1. 線性 vs 二分搜尋", "text": "未排好序要由頭逐個搵（線性）；已排好序用「二分搜尋」每次斬半超快！"}, {"emoji": "📶", "title": "2. 排序讓資料整齊", "text": "泡沫排序像大氣泡慢慢浮去尾；插入排序像執撲克牌逐張插進對的位置。"}, {"emoji": "🥞", "title": "3. 堆疊與佇列", "text": "堆疊（Stack）像疊碟「後入先出」；佇列（Queue）像排隊買奶茶「先入先出」！"}]}, "ec-2": {"theme": "sensor", "analogy": "🌡️ 實體裝置就像機械人五官：感應器是「眼睛耳朵」、微控制器是「大腦」、馬達／LED 是「手腳」！", "steps": [{"emoji": "👁️", "title": "1. 感應器收集環境變化", "text": "溫度、光線或傾斜感應器把現實世界變化轉成電訊號輸入微控制器。"}, {"emoji": "🧠", "title": "2. 事件與條件判斷", "text": "程式不斷監測：一旦「溫度 > 30°C」或「按了按鈕」，即刻觸發對應動作！"}, {"emoji": "⚙️", "title": "3. 推動馬達與 LED", "text": "輸出訊號啟動風扇、蜂鳴器或燈光，完成真實世界的自動控制！"}]}};
    const easyGuide = EASY_GUIDES[item.id];
    const buildEasySvg = (theme, stepIdx) => {
        const c1 = stepIdx === 0 ? "#4338ca" : "#94a3b8";
        const c2 = stepIdx === 1 ? "#0f766e" : "#94a3b8";
        const c3 = stepIdx === 2 ? "#d97706" : "#94a3b8";
        const icons = {
            ipo: ["📥 輸入", "⚙️ 處理", "📤 輸出"],
            shield: ["📄 資料", "🛡️ 檢查把關", "✅ 安全通過"],
            binary: ["💡 0 / 1", "🔤 編碼", "🖼️ 圖像聲音"],
            grid: ["🏢 格子 B2", "🔒 鎖定 $", "🔍 查出答案"],
            db: ["🔑 主鍵", "🔎 篩選查詢", "📄 乾淨報表"],
            cpu: ["📥 提取", "🧠 解碼執行", "💾 儲存結果"],
            os: ["📱 應用程式", "🚦 作業系統", "🖥️ 底層硬件"],
            net: ["💻 你的裝置", "🔀 路由器", "🌐 雲端主機"],
            packet: ["✂️ 拆成封包", "🧭 路由傳送", "🧩 重組完成"],
            web: ["🧱 HTML骨架", "🎨 CSS裝修", "📱 靚靚網頁"],
            flow: ["✂️ 拆解問題", "🔀 條件判斷", "🔁 重複完成"],
            code: ["📦 變數盒", "🗄️ 陣列櫃", "🧰 副程式"],
            bug: ["💻 寫好程式", "🔍 邊界測試", "✅ 捉蟲完成"],
            ai: ["📊 訓練數據", "🤖 AI 推論", "🧑‍🏫 人類把關"],
            sensor: ["🌡️ 感應環境", "🧠 條件判斷", "⚙️ 驅動裝置"]
        }[theme] || ["1️⃣ 概念", "2️⃣ 運作", "3️⃣ 應用"];
        return `<svg viewBox="0 0 520 112" class="easy-anim-svg" role="img" aria-label="步驟流程動畫">
            <rect x="14" y="24" width="136" height="62" rx="14" fill="${stepIdx===0?'#eef2ff':'#ffffff'}" stroke="${c1}" stroke-width="${stepIdx===0?3.5:2}"/>
            <text x="82" y="60" text-anchor="middle" font-size="15" font-weight="800" fill="${stepIdx===0?'#312e81':'#475569'}">${icons[0]}</text>
            <line x1="156" y1="55" x2="188" y2="55" stroke="${stepIdx>=1?'#4338ca':'#cbd5e1'}" stroke-width="4" stroke-dasharray="6 4" class="${stepIdx===1?'easy-dash-move':''}"/>
            <polygon points="188,48 198,55 188,62" fill="${stepIdx>=1?'#4338ca':'#cbd5e1'}"/>
            <rect x="200" y="24" width="136" height="62" rx="14" fill="${stepIdx===1?'#f0fdfa':'#ffffff'}" stroke="${c2}" stroke-width="${stepIdx===1?3.5:2}"/>
            <text x="268" y="60" text-anchor="middle" font-size="15" font-weight="800" fill="${stepIdx===1?'#0f766e':'#475569'}">${icons[1]}</text>
            <line x1="342" y1="55" x2="374" y2="55" stroke="${stepIdx>=2?'#0f766e':'#cbd5e1'}" stroke-width="4" stroke-dasharray="6 4" class="${stepIdx===2?'easy-dash-move':''}"/>
            <polygon points="374,48 384,55 374,62" fill="${stepIdx>=2?'#0f766e':'#cbd5e1'}"/>
            <rect x="386" y="24" width="120" height="62" rx="14" fill="${stepIdx===2?'#fffbeb':'#ffffff'}" stroke="${c3}" stroke-width="${stepIdx===2?3.5:2}"/>
            <text x="446" y="60" text-anchor="middle" font-size="15" font-weight="800" fill="${stepIdx===2?'#b45309':'#475569'}">${icons[2]}</text>
        </svg>`;
    };

    if (easyGuide && item.type === "lesson") {
        const easyCard = document.createElement("section");
        easyCard.className = "easy-selfstudy-card";
        easyCard.setAttribute("aria-label", "輕鬆一步步自學導航");
        let cur = 0;
        let autoTimer = null;
        const renderEasy = () => {
            const st = easyGuide.steps[cur];
            const pct = Math.round(((cur + 1) / easyGuide.steps.length) * 100);
            easyCard.innerHTML = `
                <div class="easy-head">
                    <div>
                        <span class="easy-badge">🌟 輕鬆一步步自學（少字・多圖・生活比喻）</span>
                        <h3>${escapeHTML(item.title)} — 3 步快速明晒！</h3>
                    </div>
                    <div class="easy-head-actions">
                        <button type="button" class="easy-btn" data-easy-play>${autoTimer ? "⏸ 暫停動畫" : "▶ 自動播放"}</button>
                        <button type="button" class="easy-btn" data-easy-focus>${document.body.classList.contains("easy-focus-mode") ? "📖 顯示完整課文" : "🎯 只看輕鬆版＋遊戲"}</button>
                    </div>
                </div>
                <div class="easy-bubble">
                    <span class="easy-mascot" aria-hidden="true">🤖</span>
                    <p>${escapeHTML(easyGuide.analogy)}</p>
                </div>
                <div class="easy-progress"><div class="easy-progress-fill" style="width:${pct}%"></div></div>
                <div class="easy-stage-box">
                    ${buildEasySvg(easyGuide.theme, cur)}
                    <div class="easy-step-card">
                        <span class="easy-step-emoji">${st.emoji}</span>
                        <div>
                            <h4>${escapeHTML(st.title)}</h4>
                            <p>${escapeHTML(st.text)}</p>
                        </div>
                    </div>
                </div>
                <div class="easy-foot">
                    <button type="button" class="easy-btn" data-easy-prev ${cur === 0 ? "disabled" : ""}>← 上一步</button>
                    <div class="easy-dots">
                        ${easyGuide.steps.map((_, i) => `<button type="button" class="easy-dot${i===cur?' is-active':''}" data-easy-dot="${i}" aria-label="第 ${i+1} 步">${i+1}</button>`).join("")}
                    </div>
                    ${cur < easyGuide.steps.length - 1
                        ? '<button type="button" class="easy-btn is-primary" data-easy-next>明咗！下一步 →</button>'
                        : '<button type="button" class="easy-btn is-teal" data-easy-jump-game>🎮 去玩本課小遊戲！</button>'}
                </div>
            `;
            easyCard.querySelector("[data-easy-prev]")?.addEventListener("click", () => { if (cur > 0) { cur--; renderEasy(); } });
            easyCard.querySelector("[data-easy-next]")?.addEventListener("click", () => { if (cur < easyGuide.steps.length - 1) { cur++; renderEasy(); } });
            easyCard.querySelectorAll("[data-easy-dot]").forEach(d => d.addEventListener("click", () => { cur = Number(d.dataset.easyDot); renderEasy(); }));
            easyCard.querySelector("[data-easy-play]")?.addEventListener("click", () => {
                if (autoTimer) { window.clearInterval(autoTimer); autoTimer = null; renderEasy(); }
                else {
                    autoTimer = window.setInterval(() => { cur = (cur + 1) % easyGuide.steps.length; renderEasy(); }, 3200);
                    renderEasy();
                }
            });
            easyCard.querySelector("[data-easy-focus]")?.addEventListener("click", () => {
                document.body.classList.toggle("easy-focus-mode");
                renderEasy();
            });
            easyCard.querySelector("[data-easy-jump-game]")?.addEventListener("click", () => {
                const g = document.querySelector("[data-lesson-game-root]");
                if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        };
        renderEasy();
        nav.insertAdjacentElement("afterend", easyCard);
    }

    const section = document.createElement("section");
    section.className = "lesson-companion";
    section.setAttribute("aria-labelledby", "lesson-companion-title");

    const concepts = page.concepts.map((concept, index) => `
        <button class="lesson-concept${index === 0 ? " is-active" : ""}" type="button" data-concept-index="${index}" aria-pressed="${index === 0}">
            <span class="lesson-concept-icon" aria-hidden="true">${concept.icon}</span>
            <span>${concept.label}</span>
        </button>
    `).join("");

    const misconceptions = page.misconceptions.map(item => `
        <details class="lesson-misconception">
            <summary>${item.claim}</summary>
            <p>${item.correction}</p>
        </details>
    `).join("");

    const quickOptions = page.quickCheck.options.map((option, index) => `
        <button class="lesson-check-option" type="button" data-answer-index="${index}">${String.fromCharCode(65 + index)}. ${option}</button>
    `).join("");

    const practiceLink = item.id === "tool-dse-practice"
        ? ""
        : `<a class="lesson-practice-link" href="practice.html?topic=${encodeURIComponent(item.id)}">練習此課題 →</a>`;

    const scopeNote = page.scopeNote
        ? `<p class="lesson-scope-note"><strong>官方課程對照（EDB 2021 課程及評估指引 · 2025+ DSE）：</strong>${escapeHTML(page.scopeNote)}</p>`
        : "";

    const featuredPractice = featuredQuestion ? `
        <div class="lesson-featured-practice" data-lesson-featured>
            <div class="lesson-featured-heading">
                <div>
                    <p class="lesson-check-label">原創 DSE 題型</p>
                    <h3>把概念放回考試情境</h3>
                </div>
                <span>${featuredQuestion.marks} 分 · ${featuredQuestion.difficulty === "advanced" ? "進階" : featuredQuestion.difficulty === "standard" ? "標準" : "基礎"}</span>
            </div>
            <p class="lesson-featured-question">${escapeHTML(featuredQuestion.question)}</p>
            ${featuredQuestion.questionCode ? `<pre class="lesson-featured-code"><code>${escapeHTML(featuredQuestion.questionCode)}</code></pre>` : ""}
            ${featuredQuestion.type === "mcq" ? `
                <div class="lesson-featured-options" role="group" aria-label="題目選項">
                    ${featuredQuestion.options.map(option => `<button type="button" data-featured-option="${escapeHTML(option.value)}" aria-pressed="false">${escapeHTML(option.value)}. ${escapeHTML(option.label)}</button>`).join("")}
                </div>
            ` : `<textarea class="lesson-featured-response" rows="3" aria-label="原創 DSE 題型答案" placeholder="先按題目指令詞作答，再逐點對照評分準則……"></textarea>`}
            <button class="lesson-featured-reveal" type="button" aria-expanded="false">提交並查看評分準則</button>
            <div class="lesson-featured-scheme" hidden>
                <p><strong>參考答案：</strong>${escapeHTML(featuredQuestion.answer)}</p>
                <ol>${featuredQuestion.markingScheme.map(point => `<li><b>${point.marks} 分</b>${escapeHTML(point.criterion)}</li>`).join("")}</ol>
                <p class="lesson-featured-explanation">${escapeHTML(featuredQuestion.explanation)}</p>
            </div>
        </div>
    ` : "";

    const lessonVisual = page.visual ? `
        <figure class="lesson-visual">
            <div class="lesson-visual-media">
                <img src="${escapeHTML(page.visual.src)}" alt="${escapeHTML(page.visual.alt)}" width="${Number(page.visual.width) || 1672}" height="${Number(page.visual.height) || 941}" loading="lazy" decoding="async">
            </div>
            <figcaption>
                <p class="lesson-check-label">圖像導讀</p>
                <h3>${escapeHTML(page.visual.title)}</h3>
                <p>${escapeHTML(page.visual.caption)}</p>
                <div class="lesson-visual-points">${page.visual.points.map(point => `<span>${escapeHTML(point)}</span>`).join("")}</div>
            </figcaption>
        </figure>
    ` : "";

    const layeredStudy = page.layeredLearning ? (() => {
        const { scenario, microLesson, levels } = page.layeredLearning;
        if (!levels.some(level => level.id === pageLayerProgress.activeLevelId)) pageLayerProgress.activeLevelId = levels[0].id;
        const completeCount = levels.filter(level => pageLayerProgress.levels[level.id]?.completed).length;
        const tabs = levels.map((level, index) => {
            const active = level.id === pageLayerProgress.activeLevelId;
            const complete = Boolean(pageLayerProgress.levels[level.id]?.completed);
            return `
                <button class="lesson-layer-tab${active ? " is-active" : ""}${complete ? " is-complete" : ""}" type="button" role="tab" aria-selected="${active}" aria-controls="lesson-layer-panel-${escapeHTML(level.id)}" data-layer-tab="${escapeHTML(level.id)}">
                    <span>${index + 1}</span>
                    <b>${escapeHTML(level.label)}</b>
                    <small>${escapeHTML(level.tag)}</small>
                </button>
            `;
        }).join("");
        const panels = levels.map(level => {
            const active = level.id === pageLayerProgress.activeLevelId;
            const saved = pageLayerProgress.levels[level.id] || {};
            const checkedCriteria = new Set(Array.isArray(saved.criteria) ? saved.criteria : []);
            const allChecked = level.criteria.every((criterion, index) => checkedCriteria.has(index));
            return `
                <section id="lesson-layer-panel-${escapeHTML(level.id)}" class="lesson-layer-panel" role="tabpanel" data-layer-panel="${escapeHTML(level.id)}"${active ? "" : " hidden"}>
                    <div class="lesson-layer-brief">
                        <div class="lesson-layer-meta"><span>${escapeHTML(level.duration)}</span><span>${escapeHTML(level.tag)}</span></div>
                        <h3>${escapeHTML(level.label)}：${escapeHTML(level.goal)}</h3>
                        <p><strong>本層課業：</strong>${escapeHTML(level.task)}</p>
                        <p class="lesson-layer-output"><strong>提交形式：</strong>${escapeHTML(level.output)}</p>
                        ${level.id === "exam" ? `<a class="lesson-layer-practice" href="practice.html?topic=${encodeURIComponent(item.id)}">開啟本課題題庫 →</a>` : ""}
                    </div>
                    <div class="lesson-layer-work">
                        <p class="lesson-check-label">完成準則</p>
                        <div class="lesson-layer-criteria">
                            ${level.criteria.map((criterion, index) => `
                                <label><input type="checkbox" data-layer-criterion="${index}"${checkedCriteria.has(index) ? " checked" : ""}> <span>${escapeHTML(criterion)}</span></label>
                            `).join("")}
                        </div>
                        <label class="lesson-layer-note">
                            <span>我的答案／證據筆記</span>
                            <textarea rows="4" data-layer-note placeholder="先草擬答案；內容只儲存在這個瀏覽器。">${escapeHTML(saved.note || "")}</textarea>
                        </label>
                        <div class="lesson-layer-actions">
                            <button type="button" data-layer-complete${allChecked ? "" : " disabled"}>${saved.completed ? "已完成 ✓" : "標記本層完成"}</button>
                            <span data-layer-save-status>${saved.note || checkedCriteria.size ? "已儲存在此瀏覽器" : "尚未儲存"}</span>
                        </div>
                    </div>
                </section>
            `;
        }).join("");
        const mediaSteps = microLesson.steps.map((step, index) => `
            <button type="button" data-media-step="${index}" aria-label="查看畫面 ${index + 1}" aria-pressed="${index === 0}"></button>
        `).join("");
        const firstStep = microLesson.steps[0];
        return `
            <section class="lesson-layered-study" aria-labelledby="lesson-layered-title">
                <div class="lesson-layered-heading">
                    <div>
                        <p class="lesson-check-label">分層學習與課業</p>
                        <h3 id="lesson-layered-title">由概念穩固到 DSE 應用</h3>
                        <p>三層可以按需要選做，不會鎖住內容；完成記錄只存於目前瀏覽器。</p>
                    </div>
                    <div class="lesson-layer-progress" aria-label="分層課業進度">
                        <strong data-layer-progress-text>${completeCount} / ${levels.length}</strong>
                        <span><i data-layer-progress-bar style="width:${(completeCount / levels.length) * 100}%"></i></span>
                    </div>
                </div>
                <div class="lesson-layer-tabs" role="tablist" aria-label="選擇學習層級">${tabs}</div>
                ${panels}
                <section class="lesson-media-lab" aria-labelledby="lesson-media-title">
                    <figure>
                        <img src="${escapeHTML(scenario.src)}" alt="${escapeHTML(scenario.alt)}" width="${Number(scenario.width) || 1672}" height="${Number(scenario.height) || 941}" loading="lazy" decoding="async">
                        <figcaption><strong>${escapeHTML(scenario.title)}</strong>${escapeHTML(scenario.caption)}</figcaption>
                    </figure>
                    <div class="lesson-media-player">
                        <div class="lesson-media-player-heading">
                            <div><p class="lesson-check-label">圖像微課</p><h3 id="lesson-media-title">${escapeHTML(microLesson.title)}</h3></div>
                            <span>約 90 秒</span>
                        </div>
                        <div class="lesson-media-frame" aria-live="polite">
                            <span class="lesson-media-icon" aria-hidden="true" data-media-icon>${escapeHTML(firstStep.icon)}</span>
                            <div><small data-media-kicker>${escapeHTML(firstStep.kicker)}</small><h4 data-media-title>${escapeHTML(firstStep.title)}</h4><p data-media-body>${escapeHTML(firstStep.body)}</p></div>
                        </div>
                        <div class="lesson-media-controls">
                            <button type="button" data-media-prev aria-label="上一個畫面">←</button>
                            <button type="button" data-media-play aria-pressed="false">播放微課</button>
                            <button type="button" data-media-next aria-label="下一個畫面">→</button>
                            <div class="lesson-media-dots">${mediaSteps}</div>
                        </div>
                    </div>
                </section>
            </section>
        `;
    })() : "";

    const dseFocus = page.dseFocus ? `
        <section class="lesson-dse-focus" aria-labelledby="lesson-dse-focus-title">
            <div class="lesson-dse-focus-heading">
                <div><p class="lesson-check-label">DSE 用字與重點</p><h3 id="lesson-dse-focus-title">這一課要懂甚麼、怎樣寫</h3></div>
                <a href="past-paper-index.html#topics">查看全部課題 →</a>
            </div>
            <div class="lesson-dse-focus-grid">
                <div class="lesson-dse-focus-block">
                    <h4>必用字詞</h4>
                    <div class="lesson-dse-term-list">${page.dseFocus.keyTerms.map(term => `<span>${escapeHTML(term)}</span>`).join("")}</div>
                </div>
                <div class="lesson-dse-focus-block">
                    <h4>核心重點</h4>
                    <ul>${page.dseFocus.mustKnow.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
                </div>
                <div class="lesson-dse-focus-block lesson-dse-losses">
                    <h4>常見失分</h4>
                    <ul>${page.dseFocus.lossPoints.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
                </div>
            </div>
            <div class="lesson-dse-answer-pattern"><strong>建議答題結構</strong><span>${escapeHTML(page.dseFocus.answerPattern)}</span></div>
            <div class="lesson-dse-question-forms"><strong>常見要求：</strong>${page.dseFocus.questionForms.map(form => `<span>${escapeHTML(form)}</span>`).join("")}</div>
        </section>
    ` : "";

    const zeroStart = item.type === "lesson" ? (() => {
        const starterConcepts = page.concepts.slice(0, 3);
        const starterTerms = (page.dseFocus?.keyTerms || starterConcepts.map(concept => concept.label)).slice(0, 5);
        const steps = [
            { title: "先認字詞", body: `讀出 ${starterTerms.slice(0, 3).join("、")}，暫時不用背長答案。`, target: ".lesson-zero-terms" },
            { title: "看一幅圖", body: "只找出圖中三個重點，然後用自己的說話描述一次。", target: ".lesson-visual" },
            { title: "理解第一個概念", body: `先掌握「${starterConcepts[0]?.label || "核心概念"}」，再逐個打開其餘概念。`, target: ".lesson-concept-explorer" },
            { title: "做 60 秒檢查", body: "先作答才看解釋；答錯並不扣分，重點是找出誤解。", target: ".lesson-quick-check" },
            { title: "完成基礎層課業", body: "寫三句概念筆記並勾選完成準則，才進入應試層。", target: "[data-layer-tab='foundation']" }
        ];
        return `
            <details class="lesson-zero-start" data-zero-start${pageZeroStart.size === steps.length ? "" : " open"}>
                <summary>
                    <span aria-hidden="true">🌱</span>
                    <span><small>完全未學過？由這裏開始</small><strong>零基礎起步：先識字詞，再做第一題</strong></span>
                    <b data-zero-progress>${pageZeroStart.size} / ${steps.length}</b>
                </summary>
                <div class="lesson-zero-body">
                    <p>每次只做一小步。這不是全站學習路徑，而是本課的起步扶手；已熟悉內容可直接跳到分層課業。</p>
                    <div class="lesson-zero-terms" aria-label="本課起步字詞">
                        <div><span>本課先認識</span>${starterTerms.map(term => `<b>${escapeHTML(term)}</b>`).join("")}</div>
                        <button type="button" data-zero-speak>讀出字詞</button>
                    </div>
                    <div class="lesson-zero-concepts">
                        ${starterConcepts.map((concept, index) => `<article><span>${index + 1}</span><div><strong>${escapeHTML(concept.label)}</strong><p>${escapeHTML(concept.detail)}</p></div></article>`).join("")}
                    </div>
                    <ol class="lesson-zero-steps">
                        ${steps.map((step, index) => `
                            <li class="${pageZeroStart.has(index) ? "is-complete" : ""}">
                                <label><input type="checkbox" data-zero-step="${index}"${pageZeroStart.has(index) ? " checked" : ""}> <span><strong>${index + 1}. ${escapeHTML(step.title)}</strong><small>${escapeHTML(step.body)}</small></span></label>
                                <button type="button" data-zero-jump="${escapeHTML(step.target)}">前往</button>
                            </li>
                        `).join("")}
                    </ol>
                    <p class="lesson-zero-next" data-zero-next>${pageZeroStart.size === steps.length ? "起步步驟已完成，可以進入應試層。" : `下一步：${steps.find((step, index) => !pageZeroStart.has(index))?.title || steps[0].title}`}</p>
                </div>
            </details>
        `;
    })() : "";

    const lessonGame = page.game ? `
        <section class="lesson-game" data-lesson-game-root aria-label="${escapeHTML(page.game.title)}">
            <p class="lesson-game-loading">正在載入互動活動……</p>
        </section>
    ` : "";

    const objectivesPanel = `
        <div class="lesson-objectives">
            <h3>完成本頁後，你應能夠</h3>
            <ul>${page.objectives.map(objective => `<li>${objective}</li>`).join("")}</ul>
            ${scopeNote}
        </div>
    `;
    const conceptPanel = `
        <div class="lesson-concept-explorer">
            <div class="lesson-section-heading">
                <div><span>互動概念圖</span><h3>點選節點查看關係</h3></div>
                ${practiceLink}
            </div>
            <div class="lesson-concept-track" role="group" aria-label="本頁概念節點">${concepts}</div>
            <p class="lesson-concept-detail" aria-live="polite"><strong>${page.concepts[0].label}：</strong>${page.concepts[0].detail}</p>
        </div>
    `;
    const mistakesPanel = `<div class="lesson-mistakes"><h3>常見誤解</h3>${misconceptions}<p class="lesson-exam-tip"><strong>DSE 提示：</strong>${page.examTip}</p></div>`;
    const quickCheckPanel = `<div class="lesson-quick-check"><p class="lesson-check-label">60 秒快速檢查</p><h3>${page.quickCheck.question}</h3><div class="lesson-check-options">${quickOptions}</div><p class="lesson-check-feedback" aria-live="polite">選擇答案後會顯示解釋。</p></div>`;
    const focusSteps = ["起步", "理解", "互動", "課業", "應試"];
    const savedFocus = item.type === "lesson" ? (progress?.getFocusState(item.id) || { step: 0, mode: "focus" }) : null;
    const activeFocusStep = Math.max(0, Math.min(4, Number(savedFocus?.step) || 0));
    const focusMode = savedFocus?.mode === "all" ? "all" : "focus";
    const focusPanel = (step, content) => `<section class="lesson-focus-panel" data-focus-panel="${step}"${focusMode === "focus" && step !== activeFocusStep ? " hidden" : ""}>${content}</section>`;
    const lessonBody = item.type === "lesson" ? `
        <nav class="lesson-focus-nav" aria-label="本課五步學習">
            <div class="lesson-focus-tabs">${focusSteps.map((label, index) => `<button type="button" data-focus-step="${index}" aria-current="${index === activeFocusStep ? "step" : "false"}"><span>${index + 1}</span>${label}</button>`).join("")}</div>
            <button class="lesson-focus-all" type="button" data-focus-all aria-pressed="${focusMode === "all"}">${focusMode === "all" ? "返回分步模式" : "一次顯示全部"}</button>
        </nav>
        <div class="lesson-focus-panels" data-focus-mode="${focusMode}">
            ${focusPanel(0, `${zeroStart}${lessonVisual || ""}`)}
            ${focusPanel(1, `${dseFocus}${objectivesPanel}${conceptPanel}${mistakesPanel}`)}
            ${focusPanel(2, `${lessonGame}${quickCheckPanel}`)}
            ${focusPanel(3, layeredStudy)}
            ${focusPanel(4, featuredPractice || `<div class="lesson-featured-practice"><h3>完成本課 DSE 練習</h3><p>前往題庫，選擇本課課題並由基礎難度開始。</p>${practiceLink}</div>`)}
            <div class="lesson-focus-controls"><button type="button" data-focus-prev>← 上一步</button><span data-focus-label>第 ${activeFocusStep + 1} 步／5 · ${focusSteps[activeFocusStep]}</span><button type="button" data-focus-next>下一步 →</button></div>
        </div>
    ` : `${zeroStart}${lessonVisual}${dseFocus}${lessonGame}${layeredStudy}${objectivesPanel}${conceptPanel}${mistakesPanel}${quickCheckPanel}${featuredPractice}`;

    section.innerHTML = `
        <div class="lesson-companion-heading">
            <div>
                <p class="lesson-companion-kicker">本頁學習助手</p>
                <h2 id="lesson-companion-title">先掌握重點，再操作頁內實驗</h2>
            </div>
            <button class="lesson-companion-toggle" type="button" aria-expanded="${expandedByDefault}" aria-controls="lesson-companion-content">${expandedByDefault ? "收起" : "展開學習重點"}</button>
        </div>
        <div id="lesson-companion-content" class="lesson-companion-content"${expandedByDefault ? "" : " hidden"}>
            ${lessonBody}
        </div>
    `;

    nav.insertAdjacentElement("afterend", section);

    let setFocusStep = () => {};
    const focusRoot = section.querySelector(".lesson-focus-panels");
    if (focusRoot) {
        let currentStep = activeFocusStep;
        let currentMode = focusMode;
        const renderFocus = () => {
            focusRoot.dataset.focusMode = currentMode;
            focusRoot.querySelectorAll("[data-focus-panel]").forEach(panel => {
                panel.hidden = currentMode === "focus" && Number(panel.dataset.focusPanel) !== currentStep;
            });
            section.querySelectorAll("[data-focus-step]").forEach(button => {
                button.setAttribute("aria-current", Number(button.dataset.focusStep) === currentStep ? "step" : "false");
            });
            const allButton = section.querySelector("[data-focus-all]");
            allButton.setAttribute("aria-pressed", String(currentMode === "all"));
            allButton.textContent = currentMode === "all" ? "返回分步模式" : "一次顯示全部";
            section.querySelector("[data-focus-label]").textContent = currentMode === "all" ? "正在顯示全部 5 步" : `第 ${currentStep + 1} 步／5 · ${focusSteps[currentStep]}`;
            section.querySelector("[data-focus-prev]").disabled = currentMode === "focus" && currentStep === 0;
            section.querySelector("[data-focus-next]").disabled = currentMode === "focus" && currentStep === focusSteps.length - 1;
            progress?.setFocusState(item.id, { step: currentStep, mode: currentMode });
        };
        setFocusStep = (step, mode = "focus") => {
            currentStep = Math.max(0, Math.min(focusSteps.length - 1, Number(step) || 0));
            currentMode = mode;
            renderFocus();
        };
        section.querySelectorAll("[data-focus-step]").forEach(button => button.addEventListener("click", () => setFocusStep(button.dataset.focusStep)));
        section.querySelector("[data-focus-all]").addEventListener("click", () => {
            currentMode = currentMode === "all" ? "focus" : "all";
            renderFocus();
        });
        section.querySelector("[data-focus-prev]").addEventListener("click", () => setFocusStep(currentStep - 1));
        section.querySelector("[data-focus-next]").addEventListener("click", () => setFocusStep(currentStep + 1));
        renderFocus();
    }

    const zeroRoot = section.querySelector("[data-zero-start]");
    if (zeroRoot) {
        const zeroSteps = Array.from(zeroRoot.querySelectorAll("[data-zero-step]"));
        const progressNode = zeroRoot.querySelector("[data-zero-progress]");
        const nextNode = zeroRoot.querySelector("[data-zero-next]");
        const stepTitles = ["先認字詞", "看一幅圖", "理解第一個概念", "做 60 秒檢查", "完成基礎層課業"];
        const saveZeroStart = () => {
            try {
                zeroStartProgress[item.id] = Array.from(pageZeroStart).sort((a, b) => a - b);
                window.localStorage.setItem(zeroStartStorageKey, JSON.stringify(zeroStartProgress));
            } catch (error) {
                // 起步扶手仍可使用；只是不會在私隱模式下保留記錄。
            }
            progressNode.textContent = `${pageZeroStart.size} / ${zeroSteps.length}`;
            const nextIndex = stepTitles.findIndex((title, index) => !pageZeroStart.has(index));
            nextNode.textContent = nextIndex === -1 ? "起步步驟已完成，可以進入應試層。" : `下一步：${stepTitles[nextIndex]}`;
        };
        zeroSteps.forEach(input => input.addEventListener("change", () => {
            const index = Number(input.dataset.zeroStep);
            if (input.checked) pageZeroStart.add(index);
            else pageZeroStart.delete(index);
            input.closest("li")?.classList.toggle("is-complete", input.checked);
            saveZeroStart();
            if (input.checked) progress?.recordEvent("zero-step-complete", { topicId: item.id, source: "lesson", score: 1, maxScore: 1, metadata: { step: index } });
        }));
        zeroRoot.querySelectorAll("[data-zero-jump]").forEach(button => button.addEventListener("click", () => {
            const target = section.querySelector(button.dataset.zeroJump);
            const targetPanel = target?.closest("[data-focus-panel]");
            if (targetPanel) setFocusStep(targetPanel.dataset.focusPanel);
            if (target?.matches("[data-layer-tab]")) target.click();
            target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        }));
        zeroRoot.querySelector("[data-zero-speak]")?.addEventListener("click", event => {
            if (!("speechSynthesis" in window)) {
                event.currentTarget.textContent = "此瀏覽器不支援朗讀";
                return;
            }
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance((page.dseFocus?.keyTerms || page.concepts.map(concept => concept.label)).slice(0, 5).join("，"));
            utterance.lang = "zh-HK";
            utterance.rate = 0.82;
            window.speechSynthesis.speak(utterance);
        });
    }

    if (page.game) {
        if (!document.querySelector('link[data-lesson-games-style]')) {
            const gameStyle = document.createElement("link");
            gameStyle.rel = "stylesheet";
            gameStyle.href = "assets/css/lesson-games.css?v=3";
            gameStyle.dataset.lessonGamesStyle = "true";
            document.head.append(gameStyle);
        }
        if (!document.querySelector('script[data-lesson-games-script]')) {
            const gameScript = document.createElement("script");
            gameScript.src = "assets/js/lesson_games.js?v=3";
            gameScript.dataset.lessonGamesScript = "true";
            document.body.append(gameScript);
        }
    }

    const content = section.querySelector(".lesson-companion-content");
    const toggle = section.querySelector(".lesson-companion-toggle");
    toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        toggle.textContent = expanded ? "展開學習重點" : "收起";
        content.hidden = expanded;
    });

    const layeredSection = section.querySelector(".lesson-layered-study");
    if (layeredSection && page.layeredLearning) {
        const levels = page.layeredLearning.levels;
        const updateLayerProgressUI = () => {
            const completed = levels.filter(level => pageLayerProgress.levels[level.id]?.completed).length;
            const progressText = layeredSection.querySelector("[data-layer-progress-text]");
            const progressBar = layeredSection.querySelector("[data-layer-progress-bar]");
            if (progressText) progressText.textContent = `${completed} / ${levels.length}`;
            if (progressBar) progressBar.style.width = `${(completed / levels.length) * 100}%`;
            layeredSection.querySelectorAll("[data-layer-tab]").forEach(tab => {
                tab.classList.toggle("is-complete", Boolean(pageLayerProgress.levels[tab.dataset.layerTab]?.completed));
            });
        };
        const showLayer = levelId => {
            pageLayerProgress.activeLevelId = levelId;
            layeredSection.querySelectorAll("[data-layer-tab]").forEach(tab => {
                const active = tab.dataset.layerTab === levelId;
                tab.classList.toggle("is-active", active);
                tab.setAttribute("aria-selected", String(active));
            });
            layeredSection.querySelectorAll("[data-layer-panel]").forEach(panel => {
                panel.hidden = panel.dataset.layerPanel !== levelId;
            });
            saveLayerProgress();
        };
        layeredSection.querySelectorAll("[data-layer-tab]").forEach(tab => {
            tab.addEventListener("click", () => showLayer(tab.dataset.layerTab));
        });
        layeredSection.querySelectorAll("[data-layer-panel]").forEach(panel => {
            const levelId = panel.dataset.layerPanel;
            const level = levels.find(candidate => candidate.id === levelId);
            if (!level) return;
            const state = pageLayerProgress.levels[levelId] ||= { criteria: [], note: "", completed: false };
            const criteria = [...panel.querySelectorAll("[data-layer-criterion]")];
            const completeButton = panel.querySelector("[data-layer-complete]");
            const saveStatus = panel.querySelector("[data-layer-save-status]");
            const updateCompletionAvailability = () => {
                const allChecked = criteria.every(input => input.checked);
                completeButton.disabled = !allChecked;
                if (!allChecked && state.completed) {
                    state.completed = false;
                    completeButton.textContent = "標記本層完成";
                }
                updateLayerProgressUI();
            };
            criteria.forEach(input => {
                input.addEventListener("change", () => {
                    state.criteria = criteria.flatMap((candidate, index) => candidate.checked ? [index] : []);
                    updateCompletionAvailability();
                    saveStatus.textContent = saveLayerProgress() ? "已儲存在此瀏覽器" : "瀏覽器未能儲存";
                });
            });
            panel.querySelector("[data-layer-note]").addEventListener("input", event => {
                state.note = event.currentTarget.value;
                saveStatus.textContent = saveLayerProgress() ? "已儲存在此瀏覽器" : "瀏覽器未能儲存";
            });
            completeButton.addEventListener("click", () => {
                if (completeButton.disabled) return;
                const wasCompleted = state.completed;
                state.completed = true;
                state.completedAt = new Date().toISOString();
                completeButton.textContent = "已完成 ✓";
                saveStatus.textContent = saveLayerProgress() ? "完成記錄已儲存" : "瀏覽器未能儲存";
                updateLayerProgressUI();
                if (!wasCompleted) progress?.recordEvent("lesson-layer-complete", { topicId: item.id, source: "lesson-assignment", score: 1, maxScore: 1, difficulty: levelId, metadata: { levelId } });
            });
            updateCompletionAvailability();
        });

        const mediaSteps = page.layeredLearning.microLesson.steps;
        let mediaIndex = 0;
        let mediaTimer = null;
        const mediaPlay = layeredSection.querySelector("[data-media-play]");
        const renderMediaStep = index => {
            mediaIndex = (index + mediaSteps.length) % mediaSteps.length;
            const step = mediaSteps[mediaIndex];
            layeredSection.querySelector("[data-media-icon]").textContent = step.icon;
            layeredSection.querySelector("[data-media-kicker]").textContent = step.kicker;
            layeredSection.querySelector("[data-media-title]").textContent = step.title;
            layeredSection.querySelector("[data-media-body]").textContent = step.body;
            layeredSection.querySelectorAll("[data-media-step]").forEach((dot, dotIndex) => {
                dot.classList.toggle("is-active", dotIndex === mediaIndex);
                dot.setAttribute("aria-pressed", String(dotIndex === mediaIndex));
            });
        };
        const stopMedia = () => {
            if (mediaTimer) window.clearInterval(mediaTimer);
            mediaTimer = null;
            mediaPlay.setAttribute("aria-pressed", "false");
            mediaPlay.textContent = "播放微課";
            layeredSection.classList.remove("is-playing");
        };
        const startMedia = () => {
            mediaTimer = window.setInterval(() => renderMediaStep(mediaIndex + 1), 4000);
            mediaPlay.setAttribute("aria-pressed", "true");
            mediaPlay.textContent = "暫停微課";
            layeredSection.classList.add("is-playing");
        };
        mediaPlay.addEventListener("click", () => mediaTimer ? stopMedia() : startMedia());
        layeredSection.querySelector("[data-media-prev]").addEventListener("click", () => { stopMedia(); renderMediaStep(mediaIndex - 1); });
        layeredSection.querySelector("[data-media-next]").addEventListener("click", () => { stopMedia(); renderMediaStep(mediaIndex + 1); });
        layeredSection.querySelectorAll("[data-media-step]").forEach(dot => {
            dot.addEventListener("click", () => { stopMedia(); renderMediaStep(Number(dot.dataset.mediaStep)); });
        });
        renderMediaStep(0);
        window.addEventListener("pagehide", stopMedia, { once: true });
    }

    const conceptDetail = section.querySelector(".lesson-concept-detail");
    section.querySelectorAll(".lesson-concept").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.conceptIndex);
            const concept = page.concepts[index];
            section.querySelectorAll(".lesson-concept").forEach(candidate => {
                const active = candidate === button;
                candidate.classList.toggle("is-active", active);
                candidate.setAttribute("aria-pressed", String(active));
            });
            conceptDetail.innerHTML = `<strong>${concept.label}：</strong>${concept.detail}`;
        });
    });

    const feedback = section.querySelector(".lesson-check-feedback");
    section.querySelectorAll(".lesson-check-option").forEach(button => {
        button.addEventListener("click", () => {
            const selectedIndex = Number(button.dataset.answerIndex);
            const correct = selectedIndex === page.quickCheck.answerIndex;
            section.querySelectorAll(".lesson-check-option").forEach(candidate => {
                const candidateIndex = Number(candidate.dataset.answerIndex);
                candidate.classList.remove("is-correct", "is-incorrect");
                if (candidateIndex === page.quickCheck.answerIndex) candidate.classList.add("is-correct");
            });
            if (!correct) button.classList.add("is-incorrect");
            feedback.className = `lesson-check-feedback ${correct ? "is-correct" : "is-incorrect"}`;
            feedback.textContent = `${correct ? "答對。" : "未正確。"}${page.quickCheck.explanation}`;
            progress?.recordEvent("quick-check", { topicId: item.id, source: "lesson", score: correct ? 1 : 0, maxScore: 1, difficulty: "foundation", metadata: { selectedIndex, answerIndex: page.quickCheck.answerIndex } });
        });
    });

    const featured = section.querySelector("[data-lesson-featured]");
    if (featured && featuredQuestion) {
        featured.querySelectorAll("[data-featured-option]").forEach(option => {
            option.addEventListener("click", () => {
                featured.querySelectorAll("[data-featured-option]").forEach(candidate => {
                    const selected = candidate === option;
                    candidate.classList.toggle("is-selected", selected);
                    candidate.setAttribute("aria-pressed", String(selected));
                });
            });
        });

        const reveal = featured.querySelector(".lesson-featured-reveal");
        const scheme = featured.querySelector(".lesson-featured-scheme");
        reveal.addEventListener("click", () => {
            const willOpen = scheme.hidden;
            scheme.hidden = !willOpen;
            reveal.setAttribute("aria-expanded", String(willOpen));
            reveal.textContent = willOpen ? "收起評分準則" : "提交並查看評分準則";
            featured.querySelectorAll("[data-featured-option]").forEach(option => {
                option.classList.remove("is-correct", "is-incorrect");
                if (willOpen && option.dataset.featuredOption === featuredQuestion.answer) option.classList.add("is-correct");
                if (willOpen && option.classList.contains("is-selected") && option.dataset.featuredOption !== featuredQuestion.answer) {
                    option.classList.add("is-incorrect");
                }
            });
            if (willOpen) progress?.recordEvent("featured-practice-reviewed", { topicId: item.id, source: "lesson", score: 0, maxScore: 0, difficulty: featuredQuestion.difficulty, metadata: { questionId: featuredQuestion.id, questionType: featuredQuestion.type } });
        });
    }
})();
