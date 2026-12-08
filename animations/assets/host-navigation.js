(function () {
  'use strict';
  const file = location.pathname.split('/').pop().replace(/\.html$/,'');
  const mapping = {
    'chb.1':'chb-1','chb.2':'chb-1','chb.3':'chb-2',
    'chc.5':'chc-5','chc.6':'chc-5',
    'chd.1':'chd-1','chd.2':'chd-2','chd.3':'chd-2','chd.4':'chd-3','chd.5':'chd-3','chd.6':'chd-4',
    'eleca.1':'ea-1','eleca.2':'ea-2','eleca.3':'ea-2','eleca.4':'ea-3','eleca.5':'ea-3',
    'elecb.1':'eb-1','elecb.2':'eb-1','elecb.3':'eb-2','elecb.4':'eb-2','elecb.5':'eb-2',
    'elecc.1':'ec-1','elecc.2':'ec-1','elecc.3':'ec-1','elecc.4':'ec-1','elecc.5':'ec-1','elecc.6':'ec-1','elecc.7':'ec-1','elecc.8':'ec-2',
    'sba.1':'tool-sba-prep','db_simulator':'ea-2','pki_animation':'chc-5','python_converter':'chd-3'
  };
  const id = mapping[file] || (/^(cha|chc|che)\.[1-5]$/.test(file) ? file.replace('.','-') : '');

  if (!document.getElementById('unified-platform-host-style')) {
    const style = document.createElement('style');
    style.id = 'unified-platform-host-style';
    style.textContent = `
      .unified-host-nav, .unified-host-nav * { box-sizing: border-box; }
      .unified-host-nav {
        position: relative;
        z-index: 10000;
        display: flex;
        min-height: 64px;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px 20px;
        padding: 10px max(16px, calc((100vw - 1180px) / 2));
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        background: linear-gradient(120deg, #1e1b4b, #3730a3 62%, #0f766e);
        color: #ffffff;
        box-shadow: 0 5px 20px rgba(15, 23, 42, 0.16);
        font-family: "Noto Sans TC", system-ui, -apple-system, sans-serif;
      }
      .unified-host-brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        color: #ffffff;
        text-decoration: none;
      }
      .unified-host-mark {
        display: grid;
        width: 40px;
        height: 40px;
        place-items: center;
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.13);
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.04em;
      }
      .unified-host-copy { display: flex; flex-direction: column; line-height: 1.2; }
      .unified-host-copy strong { font-size: 14px; color: #ffffff; }
      .unified-host-copy span { color: #c7d2fe; font-size: 11px; }
      .unified-host-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      .unified-host-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 36px;
        padding: 6px 12px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff !important;
        font-size: 13px;
        font-weight: 700;
        text-decoration: none !important;
        transition: background 0.15s ease, transform 0.15s ease;
      }
      .unified-host-action:hover { background: rgba(255, 255, 255, 0.22); transform: translateY(-1px); }
      .unified-host-action-primary { background: #ffffff; color: #312e81 !important; border-color: #ffffff; }
      .unified-host-action-primary:hover { background: #eef2ff; }
    `;
    document.head.appendChild(style);
  }

  const nav = document.createElement('nav');
  nav.className = 'unified-host-nav';
  nav.setAttribute('aria-label', '全站導覽');
  nav.innerHTML = `
    <a class="unified-host-brand" href="../index.html" aria-label="返回 ICT 學習資源網首頁">
      <span class="unified-host-mark" aria-hidden="true">ICT</span>
      <span class="unified-host-copy">
        <strong>ICT 學習資源網</strong>
        <span>HKDSE Interactive Learning</span>
      </span>
    </a>
    <div class="unified-host-actions">
      <a class="unified-host-action" href="../progress.html">我的學習</a>
      <a class="unified-host-action unified-host-action-primary" href="../practice.html">DSE 練習</a>
      <a class="unified-host-action" href="../course-manual/index.html${id ? '?unit=' + id : ''}">${id ? '本課課文與教學' : '課文與教學'}</a>
      <a class="unified-host-action" href="../spreadsheet_xlookup_lab.html">XLOOKUP 實驗室</a>
      <a class="unified-host-action" href="index.html">分課目錄</a>
      <a class="unified-host-action" href="../index.html">課程目錄</a>
    </div>
  `;
  document.body.prepend(nav);
})();
