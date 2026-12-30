/**
 * 各課程／工具的共用學習提示。
 *
 * 這些資料只負責「如何學習本頁」：目標、概念關係、常見誤解及快速檢查。
 * 詳細教學內容仍保留在各 HTML 頁面，題型練習則由 question_data.js 管理。
 */
const learningData = {
    schemaVersion: 3,
    pages: {
        "cha-1": {
            objectives: [
                "分辨原始數據與經處理後的資訊",
                "辨認資訊系統的輸入、處理、輸出及儲存",
                "從生活例子分析資訊科技帶來的影響"
            ],
            scopeNote: "本課集中資訊系統、數據與資訊、資訊處理及資訊時代影響；字符和多媒體的編碼及檔案大小會在 A(c) 深入處理。",
            featuredQuestionId: "q-a-a-002",
            concepts: [
                { icon: "⌨️", label: "輸入", detail: "收集原始數據，例如掃描條碼、填寫表格或感應溫度。" },
                { icon: "⚙️", label: "處理", detail: "按規則計算、分類、比較或整理數據，使其產生意義。" },
                { icon: "📊", label: "輸出", detail: "以屏幕、報告、聲音或其他形式呈現處理結果。" },
                { icon: "💾", label: "儲存", detail: "保留數據及資訊，供日後檢索、更新或再次處理。" }
            ],
            misconceptions: [
                { claim: "所有數據都是資訊。", correction: "數據要經處理、整理並能在特定情境中產生意義，才可視為資訊。" },
                { claim: "資訊系統只包括電腦硬件。", correction: "完整資訊系統還包括軟件、數據、程序及使用者。" }
            ],
            quickCheck: {
                question: "收銀系統把交易記錄整理成每週銷售報告，『每週銷售報告』屬於哪一項？",
                options: ["輸入裝置", "原始數據", "資訊", "數據驗證"],
                answerIndex: 2,
                explanation: "報告是交易數據經整理後得到、可支援決策的資訊。"
            },
            examTip: "題目要求辨認資訊時，應說明數據經過甚麼處理，以及結果如何支援某個目的。"
        },
        "cha-2": {
            objectives: [
                "說明欄、記錄、檔案及數據庫的層級關係",
                "分辨有效性檢驗、驗證及錯誤檢測",
                "為指定輸入選擇合適的檢查方法"
            ],
            scopeNote: "必修重點包括數據分級、有效性檢驗、驗證、錯誤檢測、數據庫功能，以及順序與直接檔案存取。",
            featuredQuestionId: "q-a-b-002",
            concepts: [
                { icon: "🔤", label: "字符", detail: "數據表示的基本符號，例如字母、數字或標點。" },
                { icon: "🏷️", label: "欄", detail: "描述一項屬性，例如姓名、出生日期或班別。" },
                { icon: "🧾", label: "記錄", detail: "一組互相關聯的欄，描述一個人、物件或事件。" },
                { icon: "🗂️", label: "檔案／數據庫", detail: "有組織地保存多筆記錄，方便檢索、更新及分析。" }
            ],
            misconceptions: [
                { claim: "通過有效性檢驗的資料一定正確。", correction: "檢驗只證明輸入符合規則；一個合理的年齡仍可能與原始資料不符。" },
                { claim: "校驗位屬於數據驗證。", correction: "校驗位用於偵測傳輸或儲存錯誤，並非把輸入與原始文件比較。" }
            ],
            quickCheck: {
                question: "把輸入的身份證號碼與申請表原件逐字比較，屬於甚麼？",
                options: ["範圍檢查", "數據驗證", "格式檢查", "校驗位檢查"],
                answerIndex: 1,
                explanation: "與原始文件比較輸入是否準確，屬於數據驗證（verification）。"
            },
            examTip: "回答檢查方法時，要同時寫出方法名稱、檢查規則及適用的欄位。"
        },
        "cha-3": {
            objectives: [
                "在二、十及十六進制之間轉換整數",
                "解釋文字、圖像、聲音及視像如何數碼化",
                "利用位元數、解像度及取樣參數估算檔案大小"
            ],
            scopeNote: "計算題須分清 bit 和 byte；壓縮率、檔案格式或編碼標準的答案亦要按題目給定資料作判斷。",
            featuredQuestionId: "q-a-c-003",
            concepts: [
                { icon: "01", label: "位元模式", detail: "電腦以 0 和 1 表示數值、字符及其他數碼資料。" },
                { icon: "🔡", label: "字符編碼", detail: "編碼標準把字符對應至碼位；UTF-8 再以不同位元組序列儲存 Unicode 字符。" },
                { icon: "🟪", label: "圖像", detail: "點陣圖由像素組成；解像度及色彩深度共同影響未壓縮大小。" },
                { icon: "〰️", label: "聲音", detail: "取樣頻率、取樣解像度、聲道數及時間共同影響未壓縮大小。" }
            ],
            misconceptions: [
                { claim: "Unicode 和 UTF-8 是完全相同的東西。", correction: "Unicode 定義字符及碼位；UTF-8 是把 Unicode 碼位編碼成位元組的其中一種方式。" },
                { claim: "放大點陣圖會自動增加細節。", correction: "單純放大只會放大原有像素，並不會產生原本不存在的影像資料。" }
            ],
            quickCheck: {
                question: "一幅未壓縮點陣圖增加色彩深度，但寬度和高度不變，檔案大小通常會怎樣？",
                options: ["減少", "增加", "保持不變", "必定變成零"],
                answerIndex: 1,
                explanation: "每個像素需要更多位元表示顏色，所以未壓縮檔案大小會增加。"
            },
            examTip: "計算檔案大小時先寫公式和單位，再決定答案要用 bit、byte、KB 或 MB。"
        },
        "cha-4": {
            objectives: [
                "正確輸入公式並使用常見試算表函數",
                "預測相對、絕對及混合參照複製後的變化",
                "選擇合適工具整理、分析及演示數據"
            ],
            scopeNote: "試算表題通常把公式、函數、參照、排序／篩選及圖表放在同一工作表情境中，需留意公式複製方向。",
            featuredQuestionId: "q-a-d-sheet-003",
            concepts: [
                { icon: "🧮", label: "公式", detail: "以等號開始，利用運算子、常數及儲存格參照進行計算。" },
                { icon: "ƒ", label: "函數", detail: "預先定義的運算，例如 SUM、AVERAGE、MAX、MIN 及 COUNT。" },
                { icon: "$", label: "參照", detail: "相對參照會隨複製改變；美元符號可鎖定欄或列。" },
                { icon: "📈", label: "分析與演示", detail: "排序、篩選、情境分析及圖表分別支援不同的分析目的。" }
            ],
            misconceptions: [
                { claim: "公式和函數是同一個概念。", correction: "公式是完整的計算表達式；函數是可以放進公式內使用的預設運算。" },
                { claim: "所有圖表都適合比較同一組資料。", correction: "柱形圖適合分類比較、折線圖適合趨勢、圓形圖適合顯示整體中的比例。" }
            ],
            quickCheck: {
                question: "把公式 =B2*$F$1 向下複製一列，哪個部分保持不變？",
                options: ["B2", "$F$1", "兩者都改變", "兩者都不變"],
                answerIndex: 1,
                explanation: "$F$1 的欄和列均被鎖定；B2 則會變成 B3。"
            },
            examTip: "解釋參照變化時，應逐一指出欄和列是否被鎖定，而不是只寫『絕對參照不變』。"
        },
        "cha-5": {
            objectives: [
                "辨認數據表、欄、記錄及不同數據庫物件",
                "解釋主關鍵碼與外關鍵碼的用途",
                "追蹤及解釋簡單單一數據表 SQL 查詢"
            ],
            scopeNote: "必修部分集中基本數據庫結構、關鍵碼、數據庫物件及簡單單表 SQL；多表 JOIN 和較深入設計屬選修延伸。",
            featuredQuestionId: "q-a-d-db-002",
            concepts: [
                { icon: "▦", label: "數據表", detail: "以欄定義屬性、以記錄保存每個實體的資料。" },
                { icon: "🔑", label: "主關鍵碼", detail: "以唯一而且非空的值辨認每筆記錄。" },
                { icon: "🔗", label: "外關鍵碼", detail: "引用另一數據表的主關鍵碼，建立數據表之間的關係。" },
                { icon: "🔎", label: "查詢", detail: "按指定欄、來源、條件及排序方式擷取所需資料。" }
            ],
            misconceptions: [
                { claim: "主關鍵碼只可使用自動編號。", correction: "任何能穩定、唯一而且不為空的合適欄位，都可能成為主關鍵碼。" },
                { claim: "表單和數據表會保存兩份不同資料。", correction: "表單通常只是輸入或顯示數據表資料的介面，並非另一份獨立記錄。" }
            ],
            quickCheck: {
                question: "哪項最能解釋數據表需要主關鍵碼的原因？",
                options: ["令所有欄位變成文字", "唯一識別每筆記錄", "自動產生所有報告", "防止使用查詢"],
                answerIndex: 1,
                explanation: "主關鍵碼的核心作用是唯一識別每筆記錄。"
            },
            examTip: "必修部分集中追蹤和解釋簡單單表查詢；多表 JOIN 等較深入 SQL 屬選修範圍。"
        },
        "chb-1": {
            objectives: [
                "說明輸入、輸出、處理、匯流排及儲存硬件如何合作",
                "追蹤擷取—解碼—執行周期中 CPU 部件、暫存器和匯流排的角色",
                "按容量、速度、存取方式及揮發性選擇合適記憶體或儲存裝置"
            ],
            scopeNote: "本課依 B(a) 涵蓋 CPU／GPU、CPU 結構、機器周期、RAM／ROM／快取、輸入輸出及儲存裝置；個別裝置的內部工程細節毋須掌握。",
            featuredQuestionId: "q-b-a-cycle-001",
            concepts: [
                { icon: "⌨", label: "輸入／輸出", detail: "輸入裝置收集數據；輸出裝置把處理結果轉化成使用者可理解的形式。" },
                { icon: "CPU", label: "處理單元", detail: "CPU 執行一般指令；GPU 擅長大量可並行的圖像及矩陣運算。" },
                { icon: "⇄", label: "匯流排", detail: "地址、數據及控制匯流排在 CPU、記憶體與裝置之間傳送位置、內容及控制訊號。" },
                { icon: "▤", label: "記憶／儲存", detail: "快取和 RAM 供處理器快速使用；非揮發性儲存裝置則長期保存程式與數據。" }
            ],
            misconceptions: [
                { claim: "CPU 頻率較高，任何情況下一定較快。", correction: "整體效能亦受核心數目、架構、快取、記憶體及工作類型等因素影響。" },
                { claim: "RAM 和 SSD 都是永久儲存裝置。", correction: "一般 RAM 是揮發性主記憶體；SSD 是非揮發性次級儲存裝置。" }
            ],
            quickCheck: {
                question: "在機器周期中，哪個 CPU 部件負責解釋目前指令並發出控制訊號？",
                options: ["算術邏輯單元", "控制單元", "輸出單元", "固態硬碟"],
                answerIndex: 1,
                explanation: "控制單元解碼指令並協調其他部件；ALU 則主要進行算術和邏輯運算。"
            },
            examTip: "硬件選擇題要先指出裝置，再用題目需要的同一準則解釋，例如速度、容量、流動性或輸入數據類型。"
        },
        "chb-2": {
            objectives: [
                "解釋硬件、系統軟件、應用軟件和使用者之間的關係",
                "說明操作系統、實用程式及驅動程式的主要功能",
                "按情境分辨批次、實時、並行、分布式處理及虛擬化"
            ],
            scopeNote: "本課依 B(b) 集中系統與應用軟件、操作系統、實用／驅動程式，以及五種操作模式；不要求實用程式的技術實作細節。",
            featuredQuestionId: "q-b-b-mode-002",
            concepts: [
                { icon: "OS", label: "操作系統", detail: "管理處理器、記憶體、檔案及裝置等資源，並為應用程式和使用者提供介面。" },
                { icon: "🧰", label: "實用程式", detail: "執行壓縮、防毒、檔案管理、重組及系統監察等維護工作。" },
                { icon: "↔", label: "驅動程式", detail: "把操作系統的通用要求轉化成指定硬件可理解的控制方式。" },
                { icon: "⏱", label: "操作模式", detail: "按回應時限、工作分組及運算資源分配選擇合適的處理方式。" }
            ],
            misconceptions: [
                { claim: "實時處理就是運算速度非常快。", correction: "關鍵是系統必須在規定時限內回應事件；純粹『較快』不足以證明屬實時處理。" },
                { claim: "驅動程式是用來建立文件的應用軟件。", correction: "驅動程式屬系統軟件，讓操作系統控制特定硬件。" }
            ],
            quickCheck: {
                question: "防毒軟件在檔案開啟前立即檢查並封鎖病毒，最符合哪種操作模式？",
                options: ["批次處理", "實時處理", "分布式處理", "虛擬化"],
                answerIndex: 1,
                explanation: "系統在檔案執行前必須即時回應偵測事件，符合實時處理；排程一次掃描多個檔案才較接近批次處理。"
            },
            examTip: "判斷操作模式時要引用情境字眼，例如『累積後一次處理』或『事件發生後必須立即回應』，不要只寫模式名稱。"
        },
        "chc-1": {
            objectives: [
                "按覆蓋範圍比較 LAN 與 WAN",
                "解釋數據機、NIC、通訊鏈路、交換器、路由器及無線接達點的功能",
                "按速度、成本、安全性及可用性比較通訊及互聯網連接方法"
            ],
            scopeNote: "本頁依核心 C(a) 處理 LAN／WAN、網絡服務、硬件、通訊鏈路及無線概念；詳細網絡設計屬選修延伸。",
            embeddedExamPractice: true,
            concepts: [
                { icon: "💻", label: "NIC 與鏈路", detail: "NIC 提供網絡介面；UTP、光纖或無線鏈路負責承載訊號。" },
                { icon: "🔀", label: "交換器", detail: "連接同一 LAN 內多部有線裝置，並把訊框轉送至合適連接埠。" },
                { icon: "📡", label: "接達點", detail: "利用無線電訊號，讓 Wi-Fi 裝置接入有線 LAN。" },
                { icon: "🌐", label: "路由器", detail: "連接不同網絡，並按目的地 IP 位址轉送封包。" }
            ],
            misconceptions: [
                { claim: "交換器和路由器的功能完全相同。", correction: "交換器主要連接同一 LAN 內的裝置；路由器則連接不同網絡。" },
                { claim: "家用 Wi-Fi 路由器的外觀代表路由器、交換器和 AP 是同一種裝置。", correction: "家用產品可整合多項功能；考試仍要按題目指定的個別網絡功能作答。" }
            ],
            quickCheck: {
                question: "學校要把校內 LAN 連接到互聯網，主要需要哪種設備？",
                options: ["路由器", "掃描器", "顯示器", "鍵盤"],
                answerIndex: 0,
                explanation: "路由器負責在校內 LAN 與外部網絡之間轉送封包。"
            },
            examTip: "回答硬件功能時，寫清楚它連接甚麼、如何處理數據或訊號，以及為何符合題目情境。"
        },
        "chc-2": {
            objectives: [
                "描述 TCP 與 IP 在數據傳輸中的不同角色",
                "解釋 IP 位址、網域名稱、DNS 及 URL 的關係",
                "按服務用途配對常見互聯網協定"
            ],
            scopeNote: "本課集中 TCP／IP、IPv4／IPv6、網域名稱、DNS、URL 及常見互聯網協定之間的功能關係。",
            featuredQuestionId: "q-c-a-url-001",
            concepts: [
                { icon: "🧩", label: "TCP", detail: "把資料分段、標上序號，並在接收端檢查和重組。" },
                { icon: "📍", label: "IP", detail: "使用來源及目的地 IP 位址協助封包在網絡間傳送。" },
                { icon: "📖", label: "DNS", detail: "把易讀的網域名稱解析成連線所需的 IP 位址。" },
                { icon: "🔒", label: "HTTPS", detail: "透過 TLS 保護傳輸，並可驗證伺服器身分；不保證網頁內容一定真確。" }
            ],
            misconceptions: [
                { claim: "DNS 負責把整個網頁傳送到瀏覽器。", correction: "DNS 主要進行名稱解析；網頁內容由 HTTP／HTTPS 等協定傳送。" },
                { claim: "IPv6 位址數量是無限的。", correction: "IPv6 提供 2^128 個組合，數量極大但仍然有限。" }
            ],
            quickCheck: {
                question: "使用者輸入網域名稱後，DNS 首先協助取得甚麼？",
                options: ["打印密碼", "相應 IP 位址", "電腦序號", "檔案壓縮率"],
                answerIndex: 1,
                explanation: "DNS 把網域名稱解析成相應 IP 位址，讓裝置尋找目標伺服器。"
            },
            examTip: "回答協定題時，要寫清楚協定處理的對象及功能，例如 DNS 是『網域名稱 → IP 位址』。"
        },
        "chc-3": {
            objectives: [
                "制定有效搜尋策略並按權威、時效、證據及目的評估來源",
                "按網頁用途選擇合適圖像、聲音及視像格式",
                "解釋電郵、檔案傳送、遠端登入、網上討論及串流的特點和應用"
            ],
            scopeNote: "本課依 C(b) 涵蓋網上搜尋與來源分析、網頁多媒體格式、常見互聯網服務、串流，以及 IoT／雲端服務的社會應用；串流技術細節毋須掌握。",
            featuredQuestionId: "q-c-b-search-002",
            concepts: [
                { icon: "⌕", label: "搜尋策略", detail: "以具體關鍵字、詞組和篩選條件逐步收窄結果，再按需要修訂查詢。" },
                { icon: "✓", label: "來源評估", detail: "檢查作者／機構、發布日期、證據、交叉印證及內容目的，而不只看搜尋排名。" },
                { icon: "▶", label: "串流", detail: "媒體數據一邊傳送一邊播放；緩衝可應付短暫速度波動，但網絡過慢仍會停頓。" },
                { icon: "☁", label: "網上應用", detail: "電郵、遠端登入、雲端服務和 IoT 以不同方式支援通訊、共享與遙距控制。" }
            ],
            misconceptions: [
                { claim: "搜尋結果排第一代表內容一定最可信。", correction: "排名可能受相關性、廣告或優化影響；仍須評估來源、日期、證據及目的。" },
                { claim: "串流必須先下載完整檔案才可播放。", correction: "串流通常在接收部分數據並建立緩衝後便開始播放，毋須等待完整檔案。" }
            ],
            quickCheck: {
                question: "以下哪項最能提高網上健康資料的可信程度？",
                options: ["只有大量分享次數", "由具名專業機構發布並附可核實證據", "標題使用很多感嘆號", "搜尋結果排在廣告首位"],
                answerIndex: 1,
                explanation: "具名權威來源和可核實證據能支援內容；仍應同時檢查日期及與其他可靠來源交叉印證。"
            },
            examTip: "可信性題要引用題目中的具體線索，例如作者資格、更新日期、證據來源或商業目的，不能只寫『我認為可信』。"
        },
        "chc-4": {
            objectives: [
                "辨認 HTML 文件的基本結構及常見元素功能",
                "按目標受眾改善導覽、連結、表格、多媒體、顏色和文字設計",
                "解釋 HTML 的跨平台特點及把網站上載至 Web 的基本流程"
            ],
            scopeNote: "本課依 C(c) 集中辨認 HTML 基本結構及為目標受眾組織網頁；課程明確不要求背誦 HTML 程式碼。",
            featuredQuestionId: "q-c-c-design-002",
            concepts: [
                { icon: "<> ", label: "HTML 結構", detail: "HTML 以標記描述標題、段落、連結、表格和多媒體等內容結構。" },
                { icon: "⇥", label: "導覽", detail: "一致而清楚的選單、描述性連結和合理資訊層次，協助受眾找到內容。" },
                { icon: "Aa", label: "可讀設計", detail: "字體大小、顏色對比、留白和一致版面須符合目標受眾及裝置。" },
                { icon: "↑", label: "發布", detail: "整理相對路徑和資源後，把網站檔案上載至 Web 伺服器，再測試公開網址和連結。" }
            ],
            misconceptions: [
                { claim: "HTML 的主要作用是控制所有視覺效果。", correction: "HTML 主要描述內容結構；視覺樣式通常由 CSS 控制，互動行為可由 JavaScript 提供。" },
                { claim: "圖片本身可見，所以毋須替代文字。", correction: "合適的 alt 文字可讓屏幕閱讀器傳達圖片用途，亦在圖片載入失敗時提供資訊。" }
            ],
            quickCheck: {
                question: "為長者設計健康資訊網頁，以下哪項最合適？",
                options: ["使用細小淺灰文字", "只用顏色表示錯誤", "使用清楚標題、足夠字體及高對比", "把所有內容放進一個沒有標題的長段落"],
                answerIndex: 2,
                explanation: "清楚層次、足夠字體和高對比能改善可讀性，並回應長者受眾的需要。"
            },
            examTip: "設計建議要寫成『改動 → 對目標受眾的效果』，例如增加字體大小令長者較易閱讀，而不只寫『更美觀』。"
        },
        "chc-5": {
            objectives: [
                "分辨常見惡意程式、未授權存取、截取、網絡釣魚及 DoS 等威脅",
                "按風險選擇防毒、防火牆、WPA、VPN、瀏覽器及權限控制等措施",
                "解釋加密、認證、授權、數碼證書及電子交易保安的不同作用"
            ],
            scopeNote: "本課依 C(d) 涵蓋網絡威脅、保安措施、私隱、加密、認證／授權、數碼證書及電子交易保安；深入密碼學算法不在要求內。",
            featuredQuestionId: "q-c-d-security-003",
            concepts: [
                { icon: "!", label: "威脅", detail: "先辨認攻擊如何發生及會破壞保密性、完整性或可用性，再選擇措施。" },
                { icon: "▰", label: "防護", detail: "防火牆、更新、防毒、WPA、VPN 和最小權限處理不同攻擊面，沒有單一措施可阻擋所有威脅。" },
                { icon: "🔐", label: "加密", detail: "把明文轉成密文以減低截取後被閱讀的風險；密碼匙管理同樣重要。" },
                { icon: "ID", label: "存取控制", detail: "認證確認身分；授權決定已確認身分的使用者可存取甚麼資源。" }
            ],
            misconceptions: [
                { claim: "防火牆可以偵測和刪除所有電腦病毒。", correction: "防火牆按規則控制網絡流量；防毒軟件才主要掃描惡意程式，但兩者都不能保證攔截所有威脅。" },
                { claim: "HTTPS 代表網站內容一定真確。", correction: "HTTPS 保護傳輸並可驗證證書所代表的伺服器身分，但不保證頁面聲稱或商品一定可信。" }
            ],
            quickCheck: {
                question: "使用者登入後，只可讀取自己班別的檔案。『只可讀取自己班別』主要屬於甚麼？",
                options: ["認證", "授權", "壓縮", "串流"],
                answerIndex: 1,
                explanation: "登入核實使用者身分屬認證；決定該使用者可讀取哪些檔案則屬授權。"
            },
            examTip: "保安建議題要使用『威脅 → 措施 → 如何減低風險』句式；只列出防火牆、VPN 等名稱通常不足以取得解釋分。"
        },
        "chd-1": {
            objectives: ["界定問題目標和範圍並辨認輸入、處理及輸出", "把複雜問題分解成較小而可管理的子問題", "辨認相似問題的模式並保留解題所需的關鍵資料"],
            scopeNote: "本課依 D(a) 集中問題定義、IPO、分解、模式辨認及抽象化；具體算法表示與控制結構會在 D(b) 處理。",
            featuredQuestionId: "q-d-a-analysis-002",
            concepts: [
                { icon: "◎", label: "定義", detail: "寫清楚目標、使用者、限制和成功條件，避免解決錯誤或過大的問題。" },
                { icon: "IPO", label: "分析", detail: "辨認所需輸入、處理規則和輸出，建立問題與方案之間的清楚界線。" },
                { icon: "▦", label: "分解", detail: "把複雜工作拆成輸入、計算、驗證、儲存和輸出等較小子問題。" },
                { icon: "⌁", label: "模式與抽象", detail: "找出可重用的共同方法，忽略不影響解答的細節，只保留必要特徵。" }
            ],
            misconceptions: [
                { claim: "分解就是把程式每一行分開。", correction: "分解在設計前把問題拆成有清晰責任的子問題，並不等於把現有程式逐行切開。" },
                { claim: "抽象化代表把所有細節刪除。", correction: "抽象化只忽略與目前目標無關的細節，必須保留解題所需的資料和規則。" }
            ],
            quickCheck: { question: "計算 BMI 的問題中，哪組最合適作輸入？", options: ["姓名和班別", "身高和體重", "BMI 和健康分類", "打印機和顯示器"], answerIndex: 1, explanation: "BMI 的計算需要身高和體重；BMI 值和分類是處理後的輸出。" },
            examTip: "分析題先逐項寫出 input、process、output；處理要用動詞和規則，例如『以體重除以身高平方』。"
        },
        "chd-2": {
            objectives: ["以偽代碼或流程圖表示順序、選擇和迭代算法", "選擇合適數據類型、字串及一維陣列並運用 Boolean 邏輯", "以追蹤表檢查變數值、找出邏輯錯誤並解釋模組化好處"],
            scopeNote: "本課依 D(b) 涵蓋 dry run、偽代碼／流程圖、介面、簡單數據類型、字串、一維陣列、Boolean、控制結構、追蹤表和模組化；不要求巢狀迴圈。",
            featuredQuestionId: "q-d-b-trace-002",
            concepts: [
                { icon: "→", label: "順序", detail: "步驟按指定次序執行；次序改變可令結果不同。" },
                { icon: "◇", label: "選擇", detail: "binary 或 multi-way selection 按條件結果選擇一條執行路徑。" },
                { icon: "↻", label: "迭代", detail: "按次數或條件重複步驟；要確保終止條件可達成。" },
                { icon: "▤", label: "追蹤與模組", detail: "追蹤表記錄每步狀態；模組把複雜方案分成可理解、測試和重用的部分。" }
            ],
            misconceptions: [
                { claim: "流程圖和偽代碼會被電腦直接執行。", correction: "兩者主要用來表示和溝通算法；需轉成程式語言才由電腦執行。" },
                { claim: "追蹤表只需寫最終答案。", correction: "追蹤表應在指定語句每次執行後更新相關變數和條件，顯示過程。" }
            ],
            quickCheck: { question: "要保存 30 名學生的分數並以索引逐一處理，最合適使用甚麼？", options: ["一個 Boolean", "一個 character", "一維陣列／列表", "只用常數"], answerIndex: 2, explanation: "一維陣列／列表可用同一名稱和索引保存多個同類數值。" },
            examTip: "dry run 時按執行次序逐行更新追蹤表；不要以心算跳到答案，尤其要記錄迴圈索引和條件真假。"
        },
        "chd-3": {
            objectives: ["正確使用變數、常數、運算子、表達式及輸入輸出", "以順序、選擇及非巢狀迭代建立程式方案", "對字串及一維列表進行搜尋、計數、最大／最小和次序檢查"],
            scopeNote: "本課依 D(c) 集中變數、常數、簡單列表、運算子、輸入輸出及基本控制結構；公開試指定語言及語法以最新考評資料為準。",
            featuredQuestionId: "q-d-c-list-002",
            concepts: [
                { icon: "x", label: "變數與常數", detail: "變數保存會改變的值；常數代表運行期間不應改變的命名資料。" },
                { icon: "+−", label: "運算與表達式", detail: "算術、關係和 Boolean 運算把值組合成新值或條件結果。" },
                { icon: "◇↻", label: "控制流程", detail: "if／else 作選擇，for／while 作迭代；順序決定狀態何時更新。" },
                { icon: "[ ]", label: "字串與列表", detail: "以索引存取元素，配合迴圈搜尋、計數、比較或擷取。" }
            ],
            misconceptions: [
                { claim: "= 在所有情況都表示數學相等。", correction: "在多數程式語言中 = 用於賦值，而相等比較使用另一運算子；應按指定語言規則判斷。" },
                { claim: "while 迴圈至少會執行一次。", correction: "一般 while 先檢查條件；若開始時已為 false，迴圈本體可一次也不執行。" }
            ],
            quickCheck: { question: "要判斷 age 介乎 12 至 18（包括端點），概念上應使用哪個 Boolean 關係？", options: ["age ≥ 12 AND age ≤ 18", "age ≥ 12 OR age ≤ 18", "NOT age", "age + 12"], answerIndex: 0, explanation: "兩個限制必須同時成立，所以使用 AND。" },
            examTip: "程式題先列出變數用途和初值，再處理控制結構；計數、總和、最大值等累積變數的初值尤其重要。"
        },
        "chd-4": {
            objectives: ["按驗證規則設計正常、邊界、異常及無效測試數據", "分辨語法、邏輯及執行時錯誤並提出修正", "比較解決同一問題的方案步驟和資源使用"],
            scopeNote: "本課依 D(d) 涵蓋測試數據、邊界情況、三類程式錯誤、除錯及方案比較；測試不能證明程式在所有輸入下絕對沒有錯誤。",
            featuredQuestionId: "q-d-d-test-002",
            concepts: [
                { icon: "✓", label: "正常數據", detail: "符合所有規則而且不在邊界的典型輸入，用來檢查一般功能。" },
                { icon: "| |", label: "邊界數據", detail: "選擇剛好在、剛低於和剛高於限制的值，找出 < 與 ≤ 等錯誤。" },
                { icon: "!", label: "異常／無效", detail: "不符合類型、格式或範圍的輸入，用來檢查驗證和錯誤處理。" },
                { icon: "🐞", label: "除錯", detail: "根據錯誤訊息、追蹤表和最小測試案例定位原因，修正後再執行回歸測試。" }
            ],
            misconceptions: [
                { claim: "程式可以執行，就代表沒有錯誤。", correction: "語法正確的程式仍可能有邏輯錯誤，或只在特定輸入發生執行時錯誤。" },
                { claim: "測試一個正常數據便足夠。", correction: "還要覆蓋邊界、異常和不同分支；一個測試不能證明所有情況正確。" }
            ],
            quickCheck: { question: "有效年齡範圍是 12 至 18（包括端點）。以下哪組最適合測試下邊界？", options: ["12, 13, 14", "11, 12, 13", "0, 50, 100", "只測 15"], answerIndex: 1, explanation: "11、12、13 分別是剛低於、等於和剛高於下邊界。" },
            examTip: "邊界測試要寫出具體數值及預期結果；指出錯誤類型後，還要解釋發生時機或不正確輸出。"
        },
        "che-1": {
            objectives: ["說明人工智能、數據科學及模式辨認的基本概念和應用", "比較 3D 打印、擴增實境及虛擬實境的特點和合適情境", "分析科技創新帶來的效益、限制、數據風險及偏差"],
            scopeNote: "本課依 E(a) 集中人工智能／數據科學的模式辨認、3D 打印、擴增實境及虛擬實境的基本概念與應用；不要求推導機器學習算法或操作專業建模軟件。",
            featuredQuestionId: "q-e-a-innovation-002",
            concepts: [
                { icon: "AI", label: "模式辨認", detail: "系統從已標註例子找出數據特徵和規律，再為新輸入作分類或預測。" },
                { icon: "▤", label: "數據科學", detail: "收集、整理、分析及呈現數據，支援發現模式和作出有理據的決定。" },
                { icon: "3D", label: "增材製造", detail: "3D 打印按數碼模型逐層加入材料，適合原型和小量度身訂造製品。" },
                { icon: "AR", label: "AR 與 VR", detail: "AR 在真實景象疊加數碼內容；VR 以電腦產生的沉浸環境取代主要視野。" }
            ],
            misconceptions: [
                { claim: "人工智能的答案一定客觀而正確。", correction: "模型輸出受訓練數據、標註、特徵和規則影響；不完整或有偏差的數據可產生不公平或錯誤結果。" },
                { claim: "AR 和 VR 都必須完全遮蔽真實世界。", correction: "VR 通常讓使用者進入虛擬環境；AR 則保留真實景象並在其上加入數碼資料。" }
            ],
            quickCheck: { question: "維修員透過手機鏡頭觀看真實機器，畫面同時標示零件名稱。這最符合哪項科技？", options: ["擴增實境（AR）", "虛擬實境（VR）", "批次處理", "數碼水印"], answerIndex: 0, explanation: "真實景象仍然可見，數碼標示疊加其上，屬擴增實境。" },
            examTip: "科技應用題不要只寫名稱；以『情境需要 → 科技特點 → 實際效益／限制』完成解釋。"
        },
        "che-2": {
            objectives: ["辨認長時間使用 ICT 的健康風險並提出具體人體工學措施", "分析數碼鴻溝、性別平等、殘疾人士使用及資訊自由的利弊", "按持份者、權利、影響及責任評估 ICT 使用的道德問題"],
            scopeNote: "本課依 E(b) 涵蓋健康危害、家具和工作環境、軟件易用性、公平使用、資訊自由及 ICT 道德考慮；健康內容屬一般教育資訊，如有不適應尋求合資格專業意見。",
            featuredQuestionId: "q-e-b-ergonomics-002",
            concepts: [
                { icon: "⌁", label: "健康風險", detail: "重複動作、不良姿勢、眩光和長時間近距離觀看可引致手腕、背頸或眼睛不適。" },
                { icon: "▱", label: "人體工學", detail: "調整椅背、屏幕、鍵盤、光線和休息安排，使設備配合使用者和工作。" },
                { icon: "=", label: "公平使用", detail: "設備、連線、能力、語言和無障礙設計都會影響不同群體獲得 ICT 的機會。" },
                { icon: "⚖", label: "道德判斷", detail: "除問『能否做到』，還要衡量知情同意、私隱、公平、傷害、透明度和問責。" }
            ],
            misconceptions: [
                { claim: "購買最快的電腦便可消除健康風險。", correction: "風險主要與姿勢、重複動作、設備位置、環境和使用時間有關，需配合具體人體工學措施。" },
                { claim: "把服務放上網便代表所有人都可公平使用。", correction: "使用者仍可能缺乏設備、寬頻、數碼技能、合適語言或無障礙介面。" }
            ],
            quickCheck: { question: "哪項最直接減低長時間使用滑鼠造成的重複性勞損風險？", options: ["把屏幕亮度調至最高", "手腕保持自然位置並定時休息伸展", "增加喇叭音量", "每天更改桌面背景"], answerIndex: 1, explanation: "自然手腕姿勢和休息可減少重複動作及持續受力；其餘選項不能針對 RSI。" },
            examTip: "健康建議要寫『危害 → 身體部位／原因 → 具體改善』；道德題則要點出受影響的持份者和後果。"
        },
        "che-3": {
            objectives: ["解釋知識產權、版權和承認資料來源的重要性", "分辨 freeware、shareware、open source 及受版權保護的商業軟件授權", "分析侵權和網絡盜版的影響，並說明數碼水印與數碼簽署的作用"],
            scopeNote: "本課依 E(c) 說明知識產權、常見軟件授權、侵權／盜版及保護技術，屬課程層面的通識內容；實際權利、例外和法律後果應查閱香港官方資料或尋求法律意見。",
            featuredQuestionId: "q-e-c-licence-002",
            concepts: [
                { icon: "©", label: "版權", detail: "原創作品通常受版權保護；取得檔案或在網上找到內容，不等於取得複製和發布權。" },
                { icon: "⌘", label: "軟件授權", detail: "授權條款決定可否安裝、修改、分發、商業或教育使用；免費價格不等於沒有限制。" },
                { icon: "WM", label: "數碼水印", detail: "在數碼內容嵌入可見或隱藏標記，協助顯示擁有者或追查未授權複製來源。" },
                { icon: "✓", label: "數碼簽署", detail: "協助驗證簽署者來源和內容完整性；它與把所有內容保密的加密目的不同。" }
            ],
            misconceptions: [
                { claim: "Freeware 一定會提供源代碼並容許修改。", correction: "Freeware 強調可免費使用；是否提供源代碼及准許修改要看授權。Open source 才以可取得源代碼和相應授權為核心。" },
                { claim: "在作品列出作者姓名後，就一定可以任意複製。", correction: "承認來源很重要，但通常不能取代所需的許可或授權；使用者仍須遵守適用條款。" }
            ],
            quickCheck: { question: "哪項最準確描述 open source software？", options: ["只可免費試用 30 日", "按授權提供源代碼，容許使用者在條款下查看、修改或分發", "一定沒有版權", "只可由原作者閱讀程式碼"], answerIndex: 1, explanation: "開放源碼軟件仍受版權及授權條款約束，但授權會提供源代碼及相應使用權。" },
            examTip: "授權題要分開回答價格、源代碼和准許行為；不要把『免費』、『可修改』和『沒有版權』混為一談。"
        },
        "ea-1": {
            objectives: ["辨認實體、屬性、關係、domain、index 及不同種類的鍵", "以實體、參照及 domain 完整性檢查數據", "建立合理的關聯表並解釋 rollback 的目的"],
            scopeNote: "本課依 Elective A(a) 涵蓋關聯數據庫基本概念、簡單關聯數據庫及 rollback；SQL 操作與設計方法分別在 A(b)、A(c) 處理。",
            featuredQuestionId: "q-ea-rel-002",
            concepts: [{ icon: "▦", label: "實體與屬性", detail: "實體是要保存資料的對象，屬性描述該對象；domain 限制屬性的有效值。" }, { icon: "PK", label: "鍵", detail: "候選鍵可唯一識別記錄；選定一個作主鍵，外鍵則連結另一表的鍵。" }, { icon: "✓", label: "完整性", detail: "實體、參照及 domain 完整性分別保護識別、關係和有效值。" }, { icon: "↶", label: "Rollback", detail: "交易失敗時撤銷未完成變更，把數據庫還原至一致狀態。" }],
            misconceptions: [{ claim: "每個表只可以有一個候選鍵。", correction: "一個表可有多個候選鍵，但只選其中一個作主鍵。" }, { claim: "外鍵每個值都必須不同。", correction: "外鍵可以重複；它通常用來表示多筆記錄指向同一筆父表記錄。" }],
            quickCheck: { question: "STUDENT 表的 StudentID 可唯一識別每名學生，而 Email 亦不重複。兩者在選定主鍵前都屬於甚麼？", options: ["候選鍵", "外鍵", "索引一定不是鍵", "交易"], answerIndex: 0, explanation: "任何能唯一識別記錄的最小屬性組合均可成為候選鍵，再從中選一個作主鍵。" },
            examTip: "鍵與完整性題要寫明『哪一個表、哪一個欄位、限制甚麼不合法數據』。"
        },
        "ea-2": {
            objectives: ["使用 SQL 建立／修改表並新增、更新及刪除數據", "以運算子、函數、排序和分組從最多三表擷取資料", "正確使用各類 JOIN、一層子查詢及 view"],
            scopeNote: "本課依 Elective A(b) 涵蓋最多三表的維護與查詢、運算式、aggregate／string functions、equi／natural／outer join 及一層子查詢。",
            featuredQuestionId: "q-ea-sql-002",
            concepts: [{ icon: "DDL", label: "表結構", detail: "CREATE、ALTER、DROP 等語句處理表的定義和結構。" }, { icon: "DML", label: "數據維護", detail: "INSERT、UPDATE、DELETE 改變記錄；WHERE 遺漏可影響多筆資料。" }, { icon: "JOIN", label: "多表查詢", detail: "按相關鍵連接表，選擇 join 類型決定是否保留沒有配對的記錄。" }, { icon: "Σ", label: "分析", detail: "aggregate、GROUP BY、HAVING 和子查詢把問題分層處理。" }],
            misconceptions: [{ claim: "WHERE 和 HAVING 可以在所有情況互換。", correction: "WHERE 在分組前篩選記錄；HAVING 在 GROUP BY 後篩選群組。" }, { claim: "LEFT JOIN 只顯示兩表都有配對的記錄。", correction: "LEFT JOIN 保留左表所有記錄，右表沒有配對時相應欄位為空值。" }],
            quickCheck: { question: "要找出平均分高於 70 的班別，哪個子句用來篩選計算後的群組？", options: ["HAVING", "WHERE", "ORDER BY", "ALTER TABLE"], answerIndex: 0, explanation: "平均分是群組聚合結果，因此以 HAVING 篩選。" },
            examTip: "SQL 題先逐段圈出輸出欄、來源表、連接條件、記錄條件、分組條件和排序，再組成語句。"
        },
        "ea-3": {
            objectives: ["由情境建立只含二元關係的 ER 圖並處理 1:1、1:M、M:N", "把 ER 圖轉成關聯表並把 M:N 拆成兩個 1:M", "以 1NF、2NF、3NF 減少冗餘並說明反正規化及存取權"],
            scopeNote: "本課依 Elective A(c) 涵蓋簡單 ER 圖、M:N resolution、正規化至 3NF、反正規化、ER-to-table 及以 access rights 保護私隱。",
            featuredQuestionId: "q-ea-design-002",
            concepts: [{ icon: "ER", label: "ER 模型", detail: "先辨認實體、鍵屬性和二元關係，再標示基數及 mandatory／optional participation。" }, { icon: "M:N", label: "解拆多對多", detail: "建立橋接實體，把 M:N 關係改成兩個 1:M，並保存兩邊外鍵。" }, { icon: "3NF", label: "正規化", detail: "逐步移除 repeating group、partial dependency 和 transitive dependency。" }, { icon: "ACL", label: "存取權", detail: "按職責授予讀、寫或修改權，減少不必要的個人資料存取。" }],
            misconceptions: [{ claim: "表越多，數據庫一定越好。", correction: "設計要減少異常和冗餘，同時符合查詢需要；過度拆分也會增加複雜度。" }, { claim: "正規化完成後永遠不能反正規化。", correction: "在有理據的效能需要下可反正規化，但要接受冗餘和一致性管理成本。" }],
            quickCheck: { question: "ENROLMENT(StudentID, CourseID, Grade) 最適合用來解拆哪類關係？", options: ["學生與課程的多對多關係", "學生與姓名的一對一關係", "主鍵與 domain", "一次 rollback"], answerIndex: 0, explanation: "橋接表保存兩邊外鍵和關係本身的屬性 Grade，把 M:N 解成兩個 1:M。" },
            examTip: "正規化題每一步都要指出依賴關係和新表的主鍵／外鍵，不要只寫最後表名。"
        },
        "eb-1": {
            objectives: ["解釋 request／response、TCP port 及客戶端與伺服器角色", "配對 DHCP、domain controller、file／proxy／web／database server 和 gateway", "設計簡單有線／無線網絡、分享資源並設定 read／write／execute 權限"],
            scopeNote: "本課依 Elective B(a) 涵蓋客戶端—伺服器通訊、HTTP GET／POST、TCP port、常用伺服器、簡單網絡實作、資源分享及檔案權限。",
            featuredQuestionId: "q-eb-network-002",
            concepts: [{ icon: "→", label: "Request", detail: "客戶端向指定伺服器和服務連接埠發出請求；伺服器處理後回應。" }, { icon: "GET", label: "GET／POST", detail: "GET 常把查詢參數放入 URL；POST 把提交資料放在請求內容，兩者都不等於自動加密。" }, { icon: "Srv", label: "伺服器角色", detail: "不同伺服器集中提供位址、身分、檔案、代理、網頁或數據庫服務。" }, { icon: "rwx", label: "權限", detail: "read、write、execute 要按使用者工作需要分配，遵守最小權限。" }],
            misconceptions: [{ claim: "POST 比 GET 安全，所以不需要 HTTPS。", correction: "POST 只改變資料放置方式；傳輸保密仍需要 HTTPS 等加密連線。" }, { claim: "DHCP 伺服器把域名轉成 IP 位址。", correction: "DHCP 配發網絡設定；DNS 才把域名解析成 IP 位址。" }],
            quickCheck: { question: "新連接的電腦自動取得 IP 位址、預設閘道和 DNS 設定，主要由哪類伺服器提供？", options: ["DHCP server", "Web server", "File server", "Database server"], answerIndex: 0, explanation: "DHCP 自動租用 IP 位址及相關網絡參數。" },
            examTip: "網絡服務題先寫服務名稱，再以『誰向誰發出甚麼請求／取得甚麼資源』解釋。"
        },
        "eb-2": {
            objectives: ["以 HTML 和 CSS 建立一致的網頁介面並說明發布方法", "分辨客戶端和伺服器端腳本的執行位置與工作", "建立表單驗證、單表查詢／更新、cookies 及簡單整合式網頁應用"],
            scopeNote: "本課依 Elective B(b) 涵蓋 HTML／CSS、網頁發布、client／server-side scripting、輸入處理與驗證、單一數據表存取、cookies 及簡單網頁應用整合。",
            featuredQuestionId: "q-eb-web-002",
            concepts: [{ icon: "HTML", label: "結構", detail: "HTML 表達標題、段落、表單和內容語意；CSS 統一呈現。" }, { icon: "JS", label: "客戶端", detail: "在瀏覽器提供即時介面和初步驗證，但不能成為唯一安全防線。" }, { icon: "PHP", label: "伺服器端", detail: "接收請求、再次驗證、執行商業規則和安全地讀寫數據庫。" }, { icon: "Cookie", label: "狀態", detail: "cookies 可在請求之間保存識別或偏好；不應存放明文密碼和敏感資料。" }],
            misconceptions: [{ claim: "有 JavaScript 驗證後，伺服器不必再驗證。", correction: "客戶端程式可被繞過；伺服器必須重新驗證所有不可信輸入。" }, { claim: "Cookie 是伺服器上的數據庫表。", correction: "Cookie 由瀏覽器保存並隨合適請求傳送；伺服器可另用資料庫保存正式記錄。" }],
            quickCheck: { question: "使用者停用 JavaScript 後仍要阻止非法分數寫入數據庫。最重要的措施是甚麼？", options: ["伺服器端再次驗證", "只更改 CSS 顏色", "把密碼放入 Cookie", "刪除 POST"] , answerIndex: 0, explanation: "客戶端驗證改善使用體驗；只有伺服器端驗證能處理被修改或直接送出的請求。" },
            examTip: "網頁流程題逐步寫 browser → request → server validation／processing → database → response。"
        },
        "ec-1": {
            objectives: ["選擇並追蹤 linear／binary search、bubble／insertion／selection sort 和 merge", "使用巢狀迴圈、sub-program、參數、局部／全域變數及良好程式風格", "以陣列實作 linked list、stack、queue，操作文字檔並使用進階除錯方法"],
            scopeNote: "本課依 Elective C(a) 涵蓋指定搜尋／排序／合併算法、巢狀迴圈、線性鏈結串列／堆疊／佇列、文字檔、參數傳遞、結構化程式及數值與一般程式錯誤。",
            featuredQuestionId: "q-ec-program-002",
            concepts: [{ icon: "⌕", label: "搜尋排序", detail: "按資料是否排序、規模、穩定性和操作成本選擇算法，而不是只背名稱。" }, { icon: "LIFO", label: "Stack", detail: "最後加入的項目最先移除；push／pop 只在頂端進行。" }, { icon: "FIFO", label: "Queue", detail: "最先加入的項目最先移除；enqueue 在尾，dequeue 在首。" }, { icon: "🐞", label: "除錯", detail: "使用 stub、flag、breakpoint、trace 和測試數據定位錯誤，包括 overflow／underflow。" }],
            misconceptions: [{ claim: "Binary search 可直接用於任何未排序列表。", correction: "Binary search 依賴有序資料；未排序時必須先排序或改用其他搜尋。" }, { claim: "Stack 和 queue 只是兩個不同名稱的陣列。", correction: "兩者可用陣列實作，但允許加入和移除的位置不同，形成 LIFO 與 FIFO 行為。" }],
            quickCheck: { question: "打印工作的先到先處理最適合使用哪種結構？", options: ["Queue", "Stack", "只有 Boolean", "Binary tree（本課必須）"], answerIndex: 0, explanation: "打印佇列按 FIFO 處理；較早 enqueue 的工作較早 dequeue。" },
            examTip: "算法比較題要同時交代前置條件、步驟數趨勢和資料結構；追蹤時標示索引及每次交換。"
        },
        "ec-2": {
            objectives: ["使用擴充模組或函式庫讀取感應器及控制輸出裝置", "以使用者操作或感應器閾值觸發事件處理程序", "把輸入、處理、輸出、邊界安全和失效狀況整合成實體裝置方案"],
            scopeNote: "本課依 Elective C(b) 涵蓋感應器、馬達等實體裝置、擴充函式庫及 event-driven programs；不要求擴充模組或事件處理器的內部實作細節。",
            featuredQuestionId: "q-ec-device-002",
            concepts: [{ icon: "◉", label: "Sensor", detail: "光線、加速度等感應器把環境狀態轉成程式可讀數值。" }, { icon: "◇", label: "Event", detail: "按鍵或數值越過閾值時觸發 handler，主程式不必不斷執行同一動作。" }, { icon: "⚙", label: "Actuator", detail: "馬達、顯示器或聲音裝置把程式輸出轉成物理效果。" }, { icon: "!", label: "安全狀態", detail: "設定有效範圍、去抖動、超時和失效預設，避免錯誤讀數造成危險動作。" }],
            misconceptions: [{ claim: "事件驅動程式的步驟一定按固定次序發生。", correction: "事件由使用者或環境觸發，次序和時間未必可預測。" }, { claim: "感應器每次讀數都完全準確。", correction: "讀數可受噪聲、校準和環境影響，方案應考慮範圍、平均、閾值和異常處理。" }],
            quickCheck: { question: "當光線讀數低於 20 時自動開燈，『低於 20』在事件方案中主要是甚麼？", options: ["觸發條件／閾值", "資料庫主鍵", "HTML 標籤", "排序結果"], answerIndex: 0, explanation: "感應器數值越過指定閾值時觸發開燈處理程序。" },
            examTip: "實體裝置題使用 sensor input → condition／event → processing → actuator output，再補充錯誤讀數與安全狀態。"
        },
        "tool-mock-exam": {
            objectives: ["在正式限時和完成前不顯示答案的情況完成原創題組", "練習卷一甲乙分部或卷二任選兩個選修單元的作答安排", "使用標記、未答導覽、答題紙及交卷後課題分析"],
            concepts: [{ icon: "⏱", label: "正式限時", detail: "卷一 2 小時；卷二 1 小時 30 分鐘，時間到會自動交卷。" }, { icon: "1", label: "Paper 1", detail: "甲部 40 分選擇題、乙部 60 分短答／結構題，共有三套穩定組卷。" }, { icon: "2", label: "Paper 2", detail: "從 A、B、C 選取兩個 38 小時選修單元，每個選修有兩套題組。" }, { icon: "✓", label: "交卷檢討", detail: "交卷後按正式成績比重換算，並按課題列出失分和遺漏評分點。" }],
            misconceptions: [{ claim: "本站模擬卷的分數可直接換算正式等級。", correction: "題目是自行編寫，未經正式等級設定，只能用作診斷與時間管理練習。" }],
            quickCheck: { question: "模擬考途中遇到不肯定的題目，較合適做法是甚麼？", options: ["先標記並按時間安排繼續", "立即查看答案", "退出並重開直至抽到熟悉題目", "只做選擇題"], answerIndex: 0, explanation: "先控制時間並完成可取得的分數，最後才返回較困難題目。" },
            examTip: "第一次以準確為先，第二次才比較用時；交卷後按評分點重寫失分答案。"
        },
        "tool-mistake-book": {
            objectives: ["找出錯題所屬課題、錯誤類型及遺漏評分點", "比較第一次與最近一次得分", "按 1、3、7、14 日節奏完成弱項重練"],
            concepts: [{ icon: "!", label: "錯誤記錄", detail: "只有未取得滿分的題目才加入錯題簿，資料只存在目前瀏覽器。" }, { icon: "•", label: "評分點", detail: "短答題逐點顯示遺漏內容，讓重溫有明確目標。" }, { icon: "↻", label: "間隔重練", detail: "答對後依次延長至 3、7、14 日；再次失分會回到較短間隔。" }, { icon: "⌂", label: "課題重溫", detail: "每項記錄可返回所屬課程頁或直接重做原題。" }],
            misconceptions: [{ claim: "錯題簿會把學生資料上載到網站管理員。", correction: "目前版本只用瀏覽器 localStorage；清除網站資料或轉用裝置後不會自動同步。" }],
            quickCheck: { question: "短答題失分後，哪項記錄最有助下一次改善？", options: ["遺漏的具體評分點", "只記錄總分", "只保存作答日期", "只保存題目顏色"], answerIndex: 0, explanation: "具體評分點能指出答案欠缺的概念或因果關係。" },
            examTip: "重做前先遮住答案，用一句話重述每個遺漏評分點，再完整作答。"
        },
        "tool-past-paper-index": {
            objectives: ["按必修及選修單元掌握全部 26 課的核心重點", "辨認每課必用字詞、常見題型及失分位置", "使用課題專屬答題結構完成原創練習"],
            concepts: [{ icon: "詞", label: "必用字詞", detail: "使用課程中的準確名詞，避免以『較好』『方便』等籠統字眼代替機制。" }, { icon: "點", label: "核心重點", detail: "每課先整理必須理解的三個關係，再進入細節及題型。" }, { icon: "寫", label: "答題結構", detail: "把情境證據、技術機制和直接結果組成可逐點判讀的答案。" }, { icon: "失", label: "常見失分", detail: "針對單位、條件、欄名、步驟、比較準則及情境連結逐項核對。" }],
            misconceptions: [{ claim: "只背課題名詞便足以回答解釋題。", correction: "名詞只是答案起點；仍要寫出如何運作，以及為何能處理題目中的需要或風險。" }],
            quickCheck: { question: "題目要求『解釋』時，答案通常要包含甚麼？", options: ["原因、機制或因果關係", "只有一個名詞", "只抄題目", "只寫個人喜好"], answerIndex: 0, explanation: "解釋題要交代如何或為何，而不是只列出答案名稱。" },
            examTip: "先圈起命令詞，再估計每分需要一個可獨立辨認的答案點。"
        },
        "tool-my-learning": {
            objectives: ["閱讀課堂瀏覽、練習、錯題及模擬考紀錄", "按證據找出今天可執行的下一步", "匯出或匯入只存於目前瀏覽器的學習備份"],
            concepts: [
                { icon: "續", label: "繼續學習", detail: "按最近瀏覽紀錄返回上一個課題，不必每次從目錄重新尋找。" },
                { icon: "證", label: "作答證據", detail: "得分率只由本站已作答題目計算；作答越少，判斷的不確定性越高。" },
                { icon: "弱", label: "弱項檢討", detail: "先重溫最低得分率課題，再用新題檢查能否把原理轉移到另一情境。" },
                { icon: "私", label: "本機私隱", detail: "資料不會上載；轉換瀏覽器或清除網站資料前，需要自行匯出備份。" }
            ],
            misconceptions: [
                { claim: "頁面顯示 80% 便等於公開試取得某個等級。", correction: "這只反映本站已完成題目的累積得分率，不包含正式卷難度、臨場表現、SBA 或等級界線。" },
                { claim: "GitHub Pages 會自動替我跨裝置同步進度。", correction: "沒有登入及後端服務時，localStorage 只屬於目前瀏覽器；要轉移需匯出再匯入。" }
            ],
            quickCheck: { question: "準備轉用另一部電腦前，應如何保留本站學習紀錄？", options: ["先匯出 JSON 備份，再在新瀏覽器匯入", "只關閉分頁", "只收藏首頁", "清除網站資料"], answerIndex: 0, explanation: "進度只在本機保存；匯出檔案才可由使用者自行轉移。" },
            examTip: "把弱項提示視為下一步練習方向，不要把單一百分比當成公開試等級預測。"
        },
        "tool-answer-lab": {
            objectives: ["辨認不完整公式、SQL、算法及解釋句的缺口", "以情境證據、技術機制和直接結果組織答案", "完成基礎診斷、應試改寫及高階整合三層原創練習"],
            concepts: [{ icon: "眼", label: "診斷", detail: "辨認留白、籠統術語、欠條件公式及不完整 SQL 等可見缺口。" }, { icon: "鏈", label: "因果鏈", detail: "解釋題由題目證據連到技術機制，再寫出對情境的直接結果。" }, { icon: "分", label: "評分點", detail: "按分數和命令詞檢查答案點數量、單位、條件、輸出及步驟。" }, { icon: "改", label: "重寫", detail: "先診斷，再把答案重組；最後在新情境中獨立作答和自評。" }],
            misconceptions: [{ claim: "背熟一份參考答案便能應付相同題型。", correction: "真正能力是把原理移植到新的數據、欄位、硬件和限制。" }, { claim: "答案越長便越高分。", correction: "每句應回應命令詞或形成可辨認的評分點；無關背景不會取代準確的機制與結果。" }],
            quickCheck: { question: "解釋某硬件適合題目情境時，哪種結構最完整？", options: ["硬件名稱 → 運作機制 → 情境效果", "只寫『較快』", "只抄產品規格", "列出所有認識的硬件"], answerIndex: 0, explanation: "由選擇、機制到情境效果能形成可辨認的因果鏈，也較容易逐點核對。" },
            examTip: "答案完成後逐項問：有沒有回應命令詞、引用情境、寫出機制、交代結果，以及核對分數與單位？"
        },
        "tool-sba-prep": {
            objectives: ["把問題、使用者需要和成功準則轉成可驗證規格", "用設計和實作證據說明方案決定", "建立測試計劃並以結果、限制和改善作評估"],
            concepts: [{ icon: "D", label: "Design", detail: "用需求、數據、介面和算法設計說明方案如何符合問題。" }, { icon: "I", label: "Implementation", detail: "保留版本和自己完成工作的證據，解釋關鍵技術決定。" }, { icon: "T", label: "Testing", detail: "測試正常、邊界、異常及主要功能，記錄預期與實際結果。" }, { icon: "E", label: "Evaluation", detail: "按原定準則判斷成效，引用測試證據並提出具體改善。" }],
            misconceptions: [{ claim: "SBA 報告越長便一定越高分。", correction: "重點是證據是否直接回應要求、設計決定和評估準則，而不是頁數。" }],
            quickCheck: { question: "哪項最能支持『輸入驗證有效』的評估？", options: ["正常、邊界及異常測試的預期與實際結果", "只放首頁截圖", "寫『程式很好用』", "複製網上說明"], answerIndex: 0, explanation: "可重現的測試數據和結果能直接證明驗證規則是否正確。" },
            examTip: "只使用一般框架準備技能；實際受監管題目必須按教師指示在課堂完成並保留真實工作證據。"
        },
        "tool-dse-practice": {
            objectives: ["按課題和難度選擇題目", "提交後逐點閱讀評分準則", "把錯誤連回相關課程及互動工具"],
            concepts: [
                { icon: "✍️", label: "先作答", detail: "先獨立完成答案，避免直接抄寫參考答案。" },
                { icon: "✅", label: "按點檢查", detail: "把答案逐項對照評分準則，而不只看總分。" },
                { icon: "🔁", label: "修正重試", detail: "找出遺漏概念後返回課程頁，再用另一題檢查理解。" }
            ],
            misconceptions: [{ claim: "自動評分等同正式公開考試評分。", correction: "短答自動評分只提供學習提示；完整答案仍須按語意及正式評分要求判斷。" }],
            quickCheck: {
                question: "短答題取得部分分數後，最合適的下一步是甚麼？",
                options: ["只記住分數", "逐點比較評分準則和參考答案", "立即關閉頁面", "把題目視為無效"],
                answerIndex: 1,
                explanation: "逐點檢查能找出答題中遺漏的概念或關鍵字。"
            },
            examTip: "先回答題目使用的動詞：『指出』通常較短；『解釋』則要交代原因或關係。"
        },
        "tool-sql-simulator": {
            objectives: ["執行查詢並閱讀結果表", "把 SELECT、FROM、WHERE 等子句連回用途", "利用錯誤訊息修正語法"],
            concepts: [
                { icon: "SELECT", label: "選擇欄", detail: "SELECT 決定結果要顯示哪些欄位。" },
                { icon: "FROM", label: "指定來源", detail: "FROM 指出查詢使用的數據表。" },
                { icon: "WHERE", label: "篩選記錄", detail: "WHERE 只保留符合條件的記錄。" },
                { icon: "ORDER", label: "排列結果", detail: "ORDER BY 按指定欄位以升序或降序排列輸出。" }
            ],
            misconceptions: [{ claim: "SQL 執行成功就代表查詢一定符合題目要求。", correction: "語法正確只代表可以執行；仍須核對輸出欄、條件和結果是否符合要求。" }],
            quickCheck: {
                question: "在 SELECT 查詢中，哪個子句用來篩選符合條件的記錄？",
                options: ["WHERE", "FROM", "SELECT", "CREATE"],
                answerIndex: 0,
                explanation: "WHERE 後面寫篩選條件；SELECT 決定輸出欄，FROM 指定來源表。"
            },
            examTip: "先以自然語言圈出『顯示甚麼、來自哪個表、符合甚麼條件、如何排序』，再逐段寫 SQL。"
        },
        "tool-python-converter": {
            objectives: ["在流程圖、偽代碼與 Python 之間對照算法", "逐步追蹤變數及控制流程", "以測試數據檢查邊界和分支"],
            concepts: [
                { icon: "→", label: "順序", detail: "指令按既定次序逐步執行。" },
                { icon: "◇", label: "選擇", detail: "if／else 按條件結果選擇其中一條路徑。" },
                { icon: "↻", label: "迭代", detail: "for 或 while 重複一組步驟，直至次數完成或條件改變。" },
                { icon: "▱", label: "輸入輸出", detail: "輸入提供算法所需數據，輸出呈現處理結果。" }
            ],
            misconceptions: [{ claim: "只要程式沒有語法錯誤，算法就一定正確。", correction: "程式仍可能有邏輯錯誤；必須用正常、邊界及異常數據測試。" }],
            quickCheck: {
                question: "range(1, 4) 會依次產生哪些整數？",
                options: ["1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3", "只產生 4"],
                answerIndex: 0,
                explanation: "Python 的 range 不包括終止值，所以 4 不會出現在序列中。"
            },
            examTip: "追蹤程式時建立變數表，每執行一行才更新一次數值，並記錄條件結果。"
        },
        "tool-xlookup-lab": {
            objectives: ["區分儲存格顯示格式與實際儲存值", "靈活運用 54 條 DSE 常用函數及 XLOOKUP 進階查找參數", "掌握相對、絕對與混合參照、模擬分析（分析藍本／目標搜尋）及樞紐分析表配置"],
            concepts: [
                { icon: "🔎", label: "XLOOKUP", detail: "分離 lookup_array 與 return_array，支援直向、橫向、反向查找、自訂找不到文字、近似匹配及萬用字元。" },
                { icon: "📌", label: "儲存格參照", detail: "利用 $ 鎖定欄或列（如 $A2、B$1、$E$2:$F$10），避免複製公式時範圍錯位。" },
                { icon: "🎯", label: "模擬分析", detail: "分析藍本管理員比較多組假設方案；目標搜尋由已知目標結果反推單一輸入變數。" },
                { icon: "📊", label: "樞紐分析表", detail: "不改動原始數據表，動態以列、欄、值及篩選分組彙總，並與樞紐分析圖同步連動。" }
            ],
            misconceptions: [
                { claim: "使用工具列「減少小數位」會改變公式後續計算的數值。", correction: "數值格式與增減小數位只改變顯示外觀，實際儲存值不變；真正四捨五入須使用 ROUND 函數。" },
                { claim: "INT(-2.5) 與 ROUNDDOWN(-2.5, 0) 的結果相同。", correction: "INT 向負無窮取整得 -3，而 ROUNDDOWN 向零捨去得 -2。" }
            ],
            quickCheck: {
                question: "在 XLOOKUP 中，若要啟用萬用字元（* 與 ?）並由尾至首反向搜尋，[match_mode] 與 [search_mode] 應分別設為？",
                options: ["0 與 1", "2 與 -1", "-1 與 1", "1 與 -1"],
                answerIndex: 1,
                explanation: "match_mode = 2 啟用萬用字元匹配；search_mode = -1 表示由最後一項往回搜尋。"
            },
            examTip: "寫查找公式時先確認是否需要鎖定範圍（$），並留意 XLOOKUP 的第 4 參數 [if_not_found] 可直接避免 #N/A。"
        },
        "tool-pki-lab": {
            objectives: ["分辨傳輸加密與數碼簽署的目的", "正確配對公開及私人密碼匙", "說明保密性、完整性及來源驗證的分別"],
            concepts: [
                { icon: "🔐", label: "傳輸加密", detail: "寄件者以收件者的公開密碼匙加密，只有收件者的私人密碼匙能解密。" },
                { icon: "#", label: "摘要", detail: "實際數碼簽署通常先為文件計算雜湊摘要。" },
                { icon: "✍️", label: "簽署", detail: "簽署者以自己的私人密碼匙處理摘要，產生數碼簽署。" },
                { icon: "✅", label: "驗證", detail: "接收者以簽署者的公開密碼匙檢查來源及文件完整性。" }
            ],
            misconceptions: [
                { claim: "數碼簽署會自動把文件內容保密。", correction: "簽署主要保障來源及完整性；如要保密，仍須另外加密內容。" },
                { claim: "公開密碼匙必須保密。", correction: "公開密碼匙可以公開取得；需要嚴格保護的是私人密碼匙。" }
            ],
            quickCheck: {
                question: "Bob 要驗證 Alice 的數碼簽署，應使用哪條密碼匙？",
                options: ["Bob 的私人密碼匙", "Bob 的公開密碼匙", "Alice 的私人密碼匙", "Alice 的公開密碼匙"],
                answerIndex: 3,
                explanation: "Alice 用自己的私人密碼匙簽署；其他人以 Alice 的公開密碼匙驗證。"
            },
            examTip: "先判斷題目要求保密、簽署還是驗證，再寫清楚密碼匙的擁有者和公開／私人種類。"
        },
        "tool-data-representation-lab": {
            objectives: ["利用位值把無符號二進制與十進制互轉", "辨認二進制補碼加法中的溢出錯誤", "比較 ASCII 與 Unicode，以及點陣圖、向量圖及有損／無損壓縮的取捨"],
            concepts: [
                { icon: "💡", label: "二進制位值", detail: "由右至左位值依次為 1、2、4、8、16、32、64、128，開燈（1）相加即得十進制數。" },
                { icon: "➖", label: "補碼與溢出", detail: "兩正數相加得出符號位 1（負數）或兩負數相加得出符號位 0（正數）即屬溢出。" },
                { icon: "🔤", label: "Unicode (UTF-8)", detail: "支援繁簡中文、英文及多國字元，避免 Big5 與 GB 互轉出現亂碼。" },
                { icon: "🖼️", label: "點陣 vs 向量", detail: "點陣圖由像素組成放大易失真；向量圖以數學公式繪製，縮放依然清晰。" }
            ],
            misconceptions: [
                { claim: "檔案壓縮一定會令畫質或音質變差。", correction: "無損壓縮（如 PNG、ZIP）可百分百還原原始數據；只有有損壓縮（如 JPEG、MP3）會捨棄部分細節。" }
            ],
            quickCheck: {
                question: "二進制數 1010₂ 相等於哪一個十進制數？",
                options: ["8", "10", "12", "14"],
                answerIndex: 1,
                explanation: "1010₂ = 1×8 + 0×4 + 1×2 + 0×1 = 10。"
            },
            examTip: "遇到 8 位元補碼題目時，先記住範圍是 -128 至 +127，再核對最左符號位有否變號。"
        },
        "tool-data-control-lab": {
            objectives: ["按大小順序分辨位元、字符、欄位、記錄及檔案", "準確區分數據校驗（Validation）與數據驗證（Verification）", "為不同輸入情境選配範圍、存在、長度、檢驗數位及雙重輸入，並比較順序與直接存取"],
            concepts: [
                { icon: "🗂️", label: "數據層級", detail: "由細到大：位元（Bit）→ 字符（Byte）→ 欄位（Field）→ 記錄（Record）→ 檔案（File）。" },
                { icon: "🛡️", label: "數據校驗", detail: "電腦自動檢查輸入是否合理，如範圍、存在、長度、類型、格式及檢驗數位檢查。" },
                { icon: "✍️", label: "數據驗證", detail: "透過雙重輸入或目測核對，檢查抄錄或打字有否手誤（如把 87 誤打成 78）。" },
                { icon: "⚡", label: "直接存取", detail: "按關鍵碼直接跳至目標記錄，適合圖書館借書等即時查詢系統。" }
            ],
            misconceptions: [
                { claim: "通過數據校驗的資料就一定百分百正確。", correction: "合理範圍內的抄寫錯誤（例如把 87 誤打成 78）仍會通過範圍檢查，必須靠數據驗證發現。" }
            ],
            quickCheck: {
                question: "註冊新帳戶時要求輸入兩次密碼以防打錯，屬於哪一種數據控制？",
                options: ["範圍檢查", "數據驗證（雙重輸入）", "存在檢查", "檔案壓縮"],
                answerIndex: 1,
                explanation: "輸入兩次並比對一致性屬於數據驗證（Verification）。"
            },
            examTip: "作答時先分清「檢查合不合理（校驗）」與「核對有沒有打錯（驗證）」，再舉出具體檢查名稱。"
        },
        "tool-database-sql-lab": {
            objectives: ["區分主鍵（Primary Key）與外鍵（Foreign Key）的作用", "運用 SELECT、FROM、WHERE、AND/OR 及 ORDER BY 編寫基礎 SQL 查詢", "使用 COUNT、AVG 等彙總函數統計資料表數據"],
            concepts: [
                { icon: "🔑", label: "主鍵 Primary Key", detail: "唯一識別資料表每一條記錄的欄位，不可重複亦不可留空（NOT NULL）。" },
                { icon: "🔗", label: "外鍵 Foreign Key", detail: "指向另一資料表主鍵的欄位，用來建立表與表之間的關聯並減少資料重複。" },
                { icon: "🔍", label: "SELECT / WHERE", detail: "SELECT 指定輸出欄位，FROM 指定資料表，WHERE 按條件篩選記錄（文字加單引號，數字不加）。" },
                { icon: "📊", label: "ORDER BY / 統計", detail: "DESC 由高至低排序，ASC 由低至高排序；COUNT(*) 計算記錄數量，AVG() 計算平均值。" }
            ],
            misconceptions: [
                { claim: "學生姓名可以作為學生資料表的主鍵。", correction: "不同學生可能同名同姓，因此姓名不具備唯一性；應選用獨一無二的學生編號作為主鍵。" }
            ],
            quickCheck: {
                question: "要在 STUDENT 表中選出 5A 班學生的姓名（SName），哪一句 SQL 正確？",
                options: ["SELECT SName FROM STUDENT WHERE SClass = '5A';", "FROM STUDENT SELECT SName WHERE SClass = '5A';", "SELECT STUDENT FROM SName;", "WHERE SClass = '5A' SELECT SName;"],
                answerIndex: 0,
                explanation: "SQL 標準子句順序為 SELECT 欄位 FROM 資料表 WHERE 條件。"
            },
            examTip: "寫 SQL 時留意文字值要加單引號（如 '5A'），數字值不加引號，且兩個條件需同時成立時用 AND。"
        },
        "tool-algorithm-trace-lab": {
            objectives: ["辨認流程圖四大基本符號及順序、選擇、重複三種控制結構", "理解變數賦值覆蓋舊值，並利用追蹤表逐行記錄變數變化", "比較線性搜尋與二分搜尋的效率及先決條件"],
            concepts: [
                { icon: "◇", label: "流程圖符號", detail: "圓角矩形代表開始／結束，平行四邊形代表輸入／輸出，長方形代表處理，菱形代表條件判斷。" },
                { icon: "🔁", label: "FOR vs WHILE", detail: "已知重複次數適合用 FOR 迴圈；未知次數、按條件結束時適合用 WHILE 迴圈。" },
                { icon: "📦", label: "變數與追蹤表", detail: "執行 total = total + 5 會先算右邊再覆蓋舊值；畫追蹤表時每執行一行才更新一次數值。" },
                { icon: "🔎", label: "二分搜尋", detail: "每次比較中間元素並捨棄一半範圍，速度快，但資料必須預先排序（Sorted）。" }
            ],
            misconceptions: [
                { claim: "二分搜尋可以直接用於未經排序的隨機數列。", correction: "二分搜尋依賴大小比較來捨棄一半範圍，因此資料必須先按順序排列。" }
            ],
            quickCheck: {
                question: "Python 程式 for i in range(1, 4): 會依次產生哪些數值？",
                options: ["1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3", "1, 4"],
                answerIndex: 0,
                explanation: "range(1, 4) 由 1 開始至 4 之前結束，因此輸出 1、2、3。"
            },
            examTip: "遇上追蹤題切勿心算，在草稿紙列出每個變數欄，逐行抄寫最新數值最穩陣。"
        },
        "tool-network-security-lab": {
            objectives: ["分辨交換器、路由器、無線接達點及數據機的職責", "解釋 DNS 域名解析、IP 位址及封包交換的基本流程", "比較 HTTP 與 HTTPS、多層資訊保安措施及公開／私人密碼匙的用途"],
            concepts: [
                { icon: "🧭", label: "路由器與交換器", detail: "交換器連接同一區域網絡（LAN）內的裝置；路由器連接不同網絡並為封包選擇路徑。" },
                { icon: "📖", label: "DNS 與 IP 位址", detail: "DNS 像互聯網電話簿，把人類易記的域名轉換成電腦通訊使用的 IP 位址。" },
                { icon: "🔒", label: "HTTPS 加密傳輸", detail: "HTTPS 為瀏覽器與伺服器之間的資料加密，防止在公共 Wi-Fi 被竊聽或竄改。" },
                { icon: "🔑", label: "非對稱加密", detail: "傳輸保密用收件人的公開密碼匙加密、收件人的私人密碼匙解密；數碼簽署則相反。" }
            ],
            misconceptions: [
                { claim: "安裝防火牆後就不再需要定期製作離線備份。", correction: "防火牆只協助阻擋未授權連線；若不慎點擊釣魚連結或中勒索軟件，仍須依靠離線備份復原資料。" }
            ],
            quickCheck: {
                question: "域名系統（DNS）的主要功能是甚麼？",
                options: ["把域名轉換成 IP 位址", "壓縮圖像檔案大小", "清理硬碟空間", "把程式轉換成機器碼"],
                answerIndex: 0,
                explanation: "DNS 把網址域名解析為對應的 IP 位址，讓瀏覽器能夠連接目標伺服器。"
            },
            examTip: "遇到非對稱加密題目，先分清目標是「保密（用收件人公匙鎖）」還是「核實寄件人身分（用寄件人私匙簽）」。"
        }
    }
};

const lessonVisualAssets = {
    dataControl: {
        src: "assets/images/lesson-visuals/core-a-data-control.webp",
        alt: "數據分級（位元、欄、紀錄、檔案）經數據校驗與驗證保護罩進入儲存裝置的運作流程圖",
        width: 1376,
        height: 768
    },
    spreadsheetXlookup: {
        src: "assets/images/lesson-visuals/core-a-spreadsheet-xlookup.webp",
        alt: "試算表工作格、公式列、跨欄查找箭頭、樞紐分析摘要表與同步圖表的互動分析圖解",
        width: 1376,
        height: 768
    },
    systemSoftware: {
        src: "assets/images/lesson-visuals/core-b-system-software.webp",
        alt: "應用軟件、作業系統核心（排程、記憶體及檔案管理）與底層電腦硬件三層架構圖解",
        width: 1376,
        height: 768
    },
    protocolsWeb: {
        src: "assets/images/lesson-visuals/core-c-protocols-web.webp",
        alt: "瀏覽器網頁結構透過路由器、加密安全鎖與互聯網雲端向伺服器傳送封包的網絡協定圖解",
        width: 1376,
        height: 768
    },
    testingDebugging: {
        src: "assets/images/lesson-visuals/core-d-testing-debugging.webp",
        alt: "演算法流程圖、程式碼除錯放大鏡與追蹤表驗證計算思維與程式測試的圖解",
        width: 1376,
        height: 768
    },
    sqlNormalization: {
        src: "assets/images/lesson-visuals/elective-a-sql-normalization.webp",
        alt: "把單一冗餘數據表透過主鍵與外鍵正規化為多個關聯數據表的設計圖解",
        width: 1376,
        height: 768
    },
    coreA: {
        src: "assets/images/lesson-visuals/core-a-data-information.webp",
        alt: "由條碼、鍵盤和感應器輸入數據，經電腦處理後形成圖表、數據表及支援決策的資訊",
        width: 1672,
        height: 941
    },
    representation: {
        src: "assets/images/lesson-visuals/core-a-data-representation.webp",
        alt: "二進制數據分別表示像素與色彩、字符、聲音取樣及視像畫面",
        width: 1672,
        height: 941
    },
    coreB: {
        src: "assets/images/lesson-visuals/core-b-computer-system.webp",
        alt: "打開的桌面電腦機箱，以及 CPU、暫存器、主記憶體和儲存裝置之間的關係",
        width: 1672,
        height: 941
    },
    coreC: {
        src: "assets/images/lesson-visuals/core-c-internet-security.webp",
        alt: "電腦和手機經無線接達點、路由器及互聯網連接多種伺服器，防火牆阻擋惡意請求",
        width: 1672,
        height: 941
    },
    coreD: {
        src: "assets/images/lesson-visuals/core-d-program-development.webp",
        alt: "現實問題經分析、流程圖、程式編寫、追蹤測試及除錯成為可用程式",
        width: 1672,
        height: 941
    },
    coreE: {
        src: "assets/images/lesson-visuals/core-e-responsible-ict.webp",
        alt: "學生使用擴增實境、3D 打印及人工智能，並注意人體工學、私隱同意和知識產權",
        width: 1672,
        height: 941
    },
    electiveA: {
        src: "assets/images/lesson-visuals/elective-a-database-design.webp",
        alt: "重複資料拆分成以鍵連接的關聯表，再按條件產生查詢結果",
        width: 1672,
        height: 941
    },
    electiveB: {
        src: "assets/images/lesson-visuals/elective-b-web-application.webp",
        alt: "瀏覽器表單經安全請求傳送到網頁伺服器，驗證後讀寫數據庫並回傳結果",
        width: 1672,
        height: 941
    },
    electiveC: {
        src: "assets/images/lesson-visuals/elective-c-algorithms-devices.webp",
        alt: "排序與二分搜尋、堆疊與佇列、鏈結資料，以及感應器控制風扇和馬達",
        width: 1672,
        height: 941
    }
};

const lessonVisualAssignments = {
    "cha-1": { asset: "coreA", title: "從數據到決策", caption: "沿箭嘴辨認輸入、處理、輸出和儲存；最後的圖表只有在能回答問題時才成為有用資訊。", points: ["原始輸入", "分類與計算", "資訊支援決策"] },
    "cha-2": { asset: "dataControl", title: "數據進入系統前後都要受控", caption: "收集階段要用 validation 和 verification 控制質素；儲存後仍要以欄位結構、存取權和備份維持可靠性。", points: ["收集與核對", "結構化儲存", "可靠輸出"] },
    "cha-3": { asset: "representation", title: "同一串 bit，可以表示不同媒體", caption: "先辨認媒體類型，再把解像度、色彩深度、取樣率或畫面數量連到檔案大小及品質。", points: ["像素與色彩", "聲音取樣", "視像壓縮"] },
    "cha-4": { asset: "spreadsheetXlookup", title: "試算表把記錄轉成趨勢", caption: "公式先處理每列數據，圖表再把比較和趨勢顯示出來；留意複製公式時哪些參照需要固定。", points: ["輸入記錄", "公式處理", "圖表比較"] },
    "cha-5": { asset: "coreA", title: "數據表支援檢索和決策", caption: "不要只看數據庫圓柱圖示；要追問每個欄位保存甚麼、如何識別記錄，以及查詢如何產生所需資訊。", points: ["欄位與記錄", "鍵與關係", "查詢結果"] },
    "chb-1": { asset: "coreB", title: "由機箱看到 CPU 與記憶體", caption: "分清主機板上的 CPU、RAM 和儲存裝置，再追蹤指令位址及內容在暫存器與主記憶體之間的流動。", points: ["CPU 與主機板", "RAM 與儲存", "機器周期"] },
    "chb-2": { asset: "systemSoftware", title: "軟件如何控制硬件資源", caption: "操作系統和 device driver 令程式能使用處理器、記憶體、儲存和周邊設備；不同處理模式則決定工作何時執行。", points: ["硬件資源", "系統軟件", "處理模式"] },
    "chc-1": { asset: "coreC", title: "由裝置接入網絡，再連到服務", caption: "先辨認 NIC、接達點、switch、router 和 modem 的位置，再判斷它們連接同一網絡還是不同網絡。", points: ["有線與無線接入", "LAN 內轉送", "連接不同網絡"] },
    "chc-2": { asset: "protocolsWeb", title: "一次網頁請求經過多個協定", caption: "域名先解析成 IP，傳輸層建立連線，封包再經路由到伺服器；答案要把協定和任務逐一配對。", points: ["名稱解析", "可靠傳輸", "Request／response"] },
    "chc-3": { asset: "coreC", title: "互聯網服務背後仍是請求與伺服器", caption: "搜尋、串流、雲端和通訊服務的介面不同，但都要考慮伺服器角色、頻寬、延遲及資料可信性。", points: ["客戶端請求", "雲端服務", "資訊可信性"] },
    "chc-4": { asset: "electiveB", title: "網頁由介面連到後端處理", caption: "HTML 表達結構，CSS 控制呈現；表單資料若送到伺服器，仍要驗證並安全地處理。", points: ["語意結構", "一致呈現", "表單與回應"] },
    "chc-5": { asset: "coreC", title: "保安是多層控制", caption: "加密保護傳輸，認證確認身分，防火牆及更新阻擋或減少攻擊；備份則處理資料受損後的復原。", points: ["認證與加密", "阻擋威脅", "備份復原"] },
    "chd-1": { asset: "coreD", title: "先理解問題，再決定寫甚麼", caption: "把現實情境分成必要輸入、處理和輸出，忽略無關細節，再把大問題拆成可測試的子問題。", points: ["問題與使用者", "分解與抽象", "IPO 規格"] },
    "chd-2": { asset: "coreD", title: "算法把想法變成可追蹤步驟", caption: "利用流程圖或偽代碼表達 sequence、selection 和 iteration；每條分支及迴圈都要有清楚條件。", points: ["流程圖符號", "三種控制結構", "逐步追蹤"] },
    "chd-3": { asset: "coreD", title: "由算法走到可執行程式", caption: "變數、輸入輸出、條件和迴圈要逐一對應算法；程式能執行不代表邏輯必定正確。", points: ["變數與資料", "條件與迴圈", "程式輸出"] },
    "chd-4": { asset: "testingDebugging", title: "測試用證據找出錯誤", caption: "先寫 expected result，再用正常、邊界和不合法數據執行；利用 trace 或 debugger 找出結果不同的第一步。", points: ["測試計劃", "邊界與異常", "定位及修正"] },
    "che-1": { asset: "coreE", title: "新科技仍要由問題和限制出發", caption: "AR、3D 打印和人工智能各有合適用途；評估時同時考慮所需數據、硬件、準確度和人類監督。", points: ["AR／VR", "3D 打印", "AI 與人類監督"] },
    "che-2": { asset: "coreE", title: "有效率不等於負責任", caption: "使用 ICT 時要同時處理人體工學、數碼鴻溝、個人資料、演算法偏差及不同持份者的影響。", points: ["健康與姿勢", "私隱同意", "公平與共融"] },
    "che-3": { asset: "coreE", title: "數碼作品仍受權利和授權約束", caption: "先確認作品擁有者和軟件授權，再判斷可否複製、修改或分發；保留來源和使用條款證據。", points: ["作品與版權", "軟件授權", "標示來源"] },
    "ea-1": { asset: "electiveA", title: "關聯表靠鍵維持連接", caption: "主鍵唯一識別記錄，外鍵連到另一表；完整性規則阻止不存在、重複或超出 domain 的數值。", points: ["主鍵與候選鍵", "外鍵關係", "完整性"] },
    "ea-2": { asset: "electiveA", title: "SQL 由表及關係產生結果", caption: "先找出需要的欄、表和連接條件，再處理篩選、分組和 aggregate；放大鏡代表查詢只選出所需記錄。", points: ["SELECT 欄位", "JOIN 關係", "篩選與分組"] },
    "ea-3": { asset: "sqlNormalization", title: "由重複大表走到 3NF", caption: "按 functional dependency 拆表，為每個表選鍵，再用外鍵保留關係；M:N 則需要橋接表。", points: ["辨認依賴", "拆表與鍵", "橋接關係"] },
    "eb-1": { asset: "electiveB", title: "網絡服務各有清楚職責", caption: "客戶端可同時使用位址配置、登入、檔案、代理、網頁和數據庫服務；答案要寫清楚誰向誰請求甚麼。", points: ["Client／server", "服務與連接埠", "權限與回應"] },
    "eb-2": { asset: "electiveB", title: "完整網頁應用是往返流程", caption: "瀏覽器先提供介面和初步檢查，伺服器再驗證並讀寫數據庫，最後把結果回傳；安全決定不能只留在 client。", points: ["HTML／CSS／JS", "Server validation", "Database response"] },
    "ec-1": { asset: "electiveC", title: "演算法和資料結構要配合問題", caption: "排序及搜尋按資料狀態選擇；stack、queue 和 linked list 則以不同加入、移除及連接規則保存項目。", points: ["搜尋與排序", "LIFO／FIFO", "鏈結結構"] },
    "ec-2": { asset: "electiveC", title: "程式讀取環境，再安全地控制裝置", caption: "sensor 提供輸入，event handler 判斷閾值，actuator 產生動作；異常讀數、超時和頻繁切換都要處理。", points: ["Sensor input", "Event／threshold", "Actuator 與安全狀態"] }
};

const scenarioMediaAssets = {
    schoolData: {
        src: "assets/images/scenario-media/smart-school-data.webp",
        alt: "學生在圖書館掃描圖書、填寫平板問卷及讀取環境感應器，教師查看不含個人資料的統計圖表",
        width: 1672,
        height: 941
    },
    computerNetwork: {
        src: "assets/images/scenario-media/computer-network-lab.webp",
        alt: "學生在電腦室辨認桌面電腦內部組件，接駁交換器和無線路由器，教師檢查伺服器機櫃",
        width: 1672,
        height: 941
    },
    softwareWeb: {
        src: "assets/images/scenario-media/software-web-project.webp",
        alt: "學生由問題分析及流程圖開始，進行程式編寫、網頁介面預覽，以及正常、邊界和不合法數據測試",
        width: 1672,
        height: 941
    },
    relationalDatabase: {
        src: "assets/images/scenario-media/relational-database-project.webp",
        alt: "學生把重複的活動報名記錄整理成以關係連接的實體卡及數據表，再查看查詢結果圖表",
        width: 1672,
        height: 941
    },
    smartGreenhouse: {
        src: "assets/images/scenario-media/smart-greenhouse-iot.webp",
        alt: "學生在溫室把溫度和土壤濕度感應器接到微控制器，利用程式控制風扇、水泵和警示燈",
        width: 1672,
        height: 941
    }
};

const layeredLearningAssignments = {
    "cha-1": { asset: "schoolData", scenarioTitle: "圖書館數據如何成為決策", scenario: "圖書借閱、問卷及環境讀數只是原始數據；只有經過整理、比較和呈現，才可支援延長開放時間或調配資源等決策。", challengeTask: "為學校圖書館設計一個資訊系統 IPO：列出三項輸入、兩個處理步驟、兩項輸出和一個儲存需要，並說明其中一項輸出如何支援決策。", challengeOutput: "一張 IPO 表及 120–160 字理據。", criteria: ["輸入是可收集的原始數據", "處理和輸出有清楚因果關係", "決策用途與情境一致"] },
    "cha-2": { asset: "schoolData", scenarioTitle: "收集之前，先設計數據控制", scenario: "問卷和感應器資料可能遺漏、超出合理範圍或輸入錯誤；有效性檢驗、驗證及錯誤檢測的目的並不相同。", challengeTask: "為校外活動報名表選擇四個欄位，分別設計合適的 validation 或 verification，寫出檢查規則，並指出仍可能通過檢查的錯誤例子。", challengeOutput: "四列表格：欄位、方法、規則、限制。", criteria: ["正確分辨 validation 和 verification", "規則具體而可執行", "能指出檢查不能保證資料真確"] },
    "cha-3": { asset: "schoolData", scenarioTitle: "同一活動需要多種數碼媒體", scenario: "活動宣傳可能同時使用圖片、錄音和視像；解像度、色彩深度、取樣參數及壓縮會影響品質和傳送時間。", challengeTask: "為校園直播準備一幅圖片、一段 30 秒立體聲錄音及一段短片。自訂合理參數，列式估算未壓縮大小，再提出一項減少檔案大小的方法及代價。", challengeOutput: "完整算式、單位和一段品質取捨說明。", criteria: ["公式包含所有必要參數", "bit、byte、KB／MB 單位正確", "壓縮方法和品質代價相符"] },
    "cha-4": { asset: "schoolData", scenarioTitle: "用試算表找出借閱趨勢", scenario: "把借閱記錄輸入工作表後，可用公式計算、排序篩選及圖表比較月份或書籍類別，但公式參照必須正確。", challengeTask: "設計一個 8 列的借閱分析工作表，加入至少兩個函數、一條可向下複製的公式、一個絕對或混合參照，並選擇合適圖表回答一個管理問題。", challengeOutput: "工作表草圖、公式和圖表選擇理據。", criteria: ["公式參照可正確複製", "函數與所求結果相符", "圖表類型能回答指定問題"] },
    "cha-5": { asset: "schoolData", scenarioTitle: "以數據庫保存可檢索的記錄", scenario: "圖書館需要欄、記錄、主鍵和查詢；表單只是輸入介面，報告則把查詢結果整理成可閱讀格式。", challengeTask: "為校內器材借用設計一個單表數據庫：列出六個欄位及數據類型、選擇主鍵，再寫出兩個單表查詢要求及預期結果。", challengeOutput: "數據字典及兩條自然語言／SQL 查詢。", criteria: ["主鍵唯一、穩定且非空", "數據類型符合欄位內容", "查詢欄位和條件可由單表完成"] },
    "chb-1": { asset: "computerNetwork", scenarioTitle: "由零件到完整電腦系統", scenario: "處理器、RAM、儲存、輸入輸出裝置及匯流排共同工作；硬件選擇必須按工作需要比較速度、容量和用途。", challengeTask: "學校要購置一台剪片電腦。從 CPU／GPU、RAM、儲存和輸入輸出四方面提出規格，並以相同準則比較至少兩個選擇。", challengeOutput: "四項規格建議及 150 字選擇理據。", criteria: ["每項規格對應剪片需要", "能分辨 RAM 和非揮發性儲存", "比較使用一致而可量度的準則"] },
    "chb-2": { asset: "computerNetwork", scenarioTitle: "系統軟件協調共用資源", scenario: "操作系統、驅動程式和實用程式讓多個應用使用處理器、記憶體、儲存和周邊裝置；工作性質亦決定處理模式。", challengeTask: "把薪酬計算、網上報名、天氣站分析、影片轉碼和虛擬伺服器分配到合適處理模式，並為每項寫一個決定性情境特徵。", challengeOutput: "五行情境—模式—理據配對表。", criteria: ["模式名稱使用正確", "理據引用時限、工作量或資源特徵", "沒有把 multitasking 當成所有模式的統稱"] },
    "chc-1": { asset: "computerNetwork", scenarioTitle: "為電腦室選擇正確網絡硬件", scenario: "NIC、接達點、switch、router 和 modem／ONT 位於不同位置，各自負責接入、LAN 內轉送或連接不同網絡。", challengeTask: "為 24 台電腦、10 部平板及一台網絡打印機畫出校園電腦室網絡，標示所需硬件、傳輸媒介、LAN／WAN 邊界及一項可用性措施。", challengeOutput: "有標示的拓撲圖及 120 字設計說明。", criteria: ["硬件角色和連接位置正確", "有線與無線媒介選擇有理據", "能清楚分辨 LAN 和 WAN"] },
    "chc-2": { asset: "computerNetwork", scenarioTitle: "一次請求會經過多層協定", scenario: "裝置先取得網絡設定，再把域名解析成 IP；資料分段後經路由到伺服器，應用協定才完成登入或下載。", challengeTask: "由學生輸入校網網址開始，畫出六步時序，加入 DNS、IP、TCP、HTTP／HTTPS 及 router，並在每一步說明輸入和輸出。", challengeOutput: "六步時序圖或表格。", criteria: ["協定與任務正確配對", "次序能由名稱解析走到回應", "分清 IP 位址、域名和 URL"] },
    "chc-3": { asset: "computerNetwork", scenarioTitle: "服務體驗受網絡條件影響", scenario: "搜尋、串流、雲端及通訊服務都由客戶端向伺服器提出請求；頻寬、延遲、緩衝和資料可信性會改變體驗。", challengeTask: "比較直播課堂和下載錄影兩個情境，解釋頻寬、延遲、buffering 及壓縮的影響，並提出兩項改善直播體驗的方法。", challengeOutput: "比較表及兩項附因果說明的建議。", criteria: ["能分辨頻寬和延遲", "改善方法針對題目瓶頸", "同時考慮品質和傳送成本"] },
    "chc-4": { asset: "softwareWeb", scenarioTitle: "網頁結構、呈現與互動各有責任", scenario: "活動報名頁需要有語意的 HTML、跨頁一致 CSS、清楚表單標籤和不同裝置可用的版面。", challengeTask: "為校園活動設計一個可回應手機的報名頁 wireframe，標示 header、navigation、main、form 和 footer，再寫出三項無障礙或易用性決定。", challengeOutput: "桌面／手機 wireframe 及三項設計理據。", criteria: ["主要 HTML 結構語意正確", "手機版不依賴固定寬度", "表單標籤、焦點或錯誤訊息清楚"] },
    "chc-5": { asset: "computerNetwork", scenarioTitle: "保安依靠多層而非單一產品", scenario: "身份認證、加密、更新、防火牆、權限和備份分別處理不同風險；控制措施要配合威脅和資產。", challengeTask: "校網發現釣魚電郵、過期系統及未授權登入。為每項風險選擇預防、偵測及復原控制，並說明控制失效時的剩餘風險。", challengeOutput: "三項風險的多層控制矩陣。", criteria: ["控制與威脅有直接關係", "包含技術及使用者措施", "能指出備份不是阻止入侵的措施"] },
    "chd-1": { asset: "softwareWeb", scenarioTitle: "先把現實問題拆成可處理部分", scenario: "程式開發由使用者需要、限制及 IPO 出發；分解和抽象可把複雜情境變成可測試的子問題。", challengeTask: "分析午膳取餐排隊問題：列出使用者、三項功能要求、兩項限制、IPO，以及至少三個可獨立開發和測試的子問題。", challengeOutput: "一頁問題分析及 IPO 規格。", criteria: ["要求可測量而非空泛", "IPO 之間有資料流關係", "分解後子問題沒有重疊關鍵責任"] },
    "chd-2": { asset: "softwareWeb", scenarioTitle: "流程圖要能被逐步追蹤", scenario: "Sequence、selection 和 iteration 應由清楚條件連接；dry run 可檢查分支、更新及終止是否符合預期。", challengeTask: "設計一個重複輸入分數直至輸入 -1、拒絕不合法分數並輸出平均值的算法，再用正常、邊界和不合法數據各追蹤一次。", challengeOutput: "流程圖或偽代碼及三張追蹤表。", criteria: ["迴圈終止條件清楚", "不合法數據不會加入計算", "追蹤表顯示每次變數更新"] },
    "chd-3": { asset: "softwareWeb", scenarioTitle: "程式必須忠實實現算法", scenario: "變數、輸入輸出、條件、迴圈和函數要逐一對應設計；能執行只代表沒有立即停止，並不保證結果正確。", challengeTask: "把本課其中一個算法改寫成 Python，至少使用一個自訂函數、selection 和 iteration，並加入輸入檢查及三組測試輸出。", challengeOutput: "附註解的程式、測試數據及輸出截圖／文字。", criteria: ["程式結構對應算法", "輸入檢查不破壞正常流程", "測試包含正常、邊界和不合法數據"] },
    "chd-4": { asset: "softwareWeb", scenarioTitle: "測試要在執行前寫預期結果", scenario: "測試計劃先定義正常、邊界和不合法數據及 expected result；trace 和 debugger 再協助找出第一個偏差。", challengeTask: "為活動報名程式設計六個測試個案，最少各有兩個正常、邊界和不合法數據；加入預期結果、實際結果、通過／失敗和修正後重測欄。", challengeOutput: "完整測試表及一段除錯紀錄。", criteria: ["每組數據有具體預期結果", "邊界值正好位於規則前後", "失敗個案能連到修正和重測證據"] },
    "che-1": { asset: "schoolData", scenarioTitle: "新科技要由用途和限制評估", scenario: "感應器、AR、3D 打印和人工智能可改善學習或管理，但仍要考慮數據品質、硬件成本、準確度和人類監督。", challengeTask: "評估以 AI 分析圖書借閱並推薦書籍的方案：列出兩項效益、三項限制或風險、所需數據，以及一個必須由人決定的環節。", challengeOutput: "持份者評估表及有條件的建議結論。", criteria: ["效益和風險來自同一情境", "包括數據品質或偏差", "結論列明採用條件及人類監督"] },
    "che-2": { asset: "schoolData", scenarioTitle: "收集得到，不代表應該收集", scenario: "智能校園同時涉及人體工學、私隱同意、數碼鴻溝及演算法公平；便利性不能取代比例原則。", challengeTask: "學校計劃以平板和感應器記錄學習活動。從學生、教師和家長角度分析需要收集、可選擇及不應收集的資料，並提出四項保障。", challengeOutput: "三類數據清單、持份者分析及保障建議。", criteria: ["收集目的和資料項目相稱", "同意和拒絕機制具體", "同時處理私隱、共融或健康影響"] },
    "che-3": { asset: "schoolData", scenarioTitle: "數碼作品仍有作者和授權", scenario: "網站圖片、程式碼及軟件都有擁有者和使用條款；標示來源不一定等於已取得所需權利。", challengeTask: "為一個校園網站建立素材登記表，包含五項圖片／字款／程式庫，記錄作者、來源、授權、可否修改及署名要求，並替其中一項寫合規署名。", challengeOutput: "五項素材登記表及一個署名示例。", criteria: ["能分辨免費使用和公有領域", "授權條件與使用方式相符", "署名包含來源及授權資料"] },
    "ea-1": { asset: "relationalDatabase", scenarioTitle: "關聯表以鍵維持一致資料", scenario: "活動報名涉及學生、活動及報名三類實體；主鍵、外鍵、domain 和參照完整性阻止重複或不存在的關係。", challengeTask: "從活動報名情境找出三個實體，為每個實體列出屬性、候選鍵和主鍵，建立關係，並為 entity、domain、referential integrity 各寫一條規則。", challengeOutput: "關係綱要及三類完整性規則。", criteria: ["主鍵和候選鍵選擇合理", "外鍵方向及 cardinality 正確", "三類完整性規則沒有混淆"] },
    "ea-2": { asset: "relationalDatabase", scenarioTitle: "SQL 把關係轉成可用資訊", scenario: "查詢要先決定所需欄位、來源表、JOIN 條件和篩選，再處理排序、grouping、aggregate 或 subquery。", challengeTask: "為活動報名數據庫寫六個逐步查詢：基本 SELECT、WHERE／ORDER BY、aggregate、GROUP BY／HAVING、JOIN 及 subquery 各一，並寫出每條的預期結果。", challengeOutput: "六條 SQL、用途及結果摘要。", criteria: ["JOIN 條件對應主鍵／外鍵", "WHERE 和 HAVING 使用位置正確", "輸出欄位能回答指定問題"] },
    "ea-3": { asset: "relationalDatabase", scenarioTitle: "由重複表走到可維護設計", scenario: "把學生、活動及導師資料放在同一大表會造成更新、插入及刪除異常；functional dependency 指引拆表至 3NF。", challengeTask: "把一張含學生、活動、導師和報名資料的非正規化表逐步整理至 1NF、2NF、3NF，標示主鍵、外鍵和 functional dependency，再解釋一項反正規化取捨。", challengeOutput: "三階段關係綱要及 150 字設計解釋。", criteria: ["每次拆表有依賴理據", "最終關係仍能重建原有資料", "反正規化同時說明效能收益和一致性代價"] },
    "eb-1": { asset: "softwareWeb", scenarioTitle: "網絡服務共同支援校園網站", scenario: "客戶端會使用 DNS、DHCP、登入、檔案、代理、網頁及數據庫服務；每個服務有不同請求、回應和權限。", challengeTask: "為學校內聯網畫出 client、web、database、file、authentication、proxy／firewall 的架構，標示主要請求，並提出最小權限、備份及可用性措施。", challengeOutput: "服務架構圖及三項實施控制。", criteria: ["服務角色和資料流正確", "權限只開放工作所需", "可用性和保安措施能對應風險"] },
    "eb-2": { asset: "softwareWeb", scenarioTitle: "網頁應用是完整往返流程", scenario: "HTML／CSS 建立介面，client script 提供即時回應，server 必須重新驗證，再以受控方法讀寫數據庫及回傳結果。", challengeTask: "設計一個活動報名 web application：畫出 client—server—database 流程，列出 client 和 server 各自檢查，設計成功及錯誤回應，並說明 cookie 只保存甚麼。", challengeOutput: "流程圖、驗證表及一個介面 wireframe。", criteria: ["敏感驗證不只在 client 執行", "數據庫操作有清楚輸入和結果", "cookie 不保存密碼或不必要個人資料"] },
    "ec-1": { asset: "smartGreenhouse", scenarioTitle: "算法和資料結構按操作需要選擇", scenario: "排序狀態、資料規模及加入／移除方式會影響 linear／binary search、sorting、stack、queue 或 linked structure 的選擇。", challengeTask: "為圖書搜尋、打印工作、瀏覽返回、成績排序和動態播放清單各選一個演算法或資料結構，寫出核心操作、時間／結構優勢及一項限制。", challengeOutput: "五行情境選擇矩陣。", criteria: ["binary search 只用於已排序資料", "LIFO／FIFO 操作次序正確", "每項選擇同時包含優勢和限制"] },
    "ec-2": { asset: "smartGreenhouse", scenarioTitle: "程式由環境輸入控制實體輸出", scenario: "感應器提供輸入，事件或閾值觸發程式判斷，actuator 產生動作；異常值、超時及快速切換需要安全處理。", challengeTask: "設計溫室控制器：定義兩個 sensor input、風扇／水泵／警示燈的觸發條件、hysteresis、安全狀態和人工 override，再以四個情境追蹤輸出。", challengeOutput: "狀態／流程圖、偽代碼及四行情境追蹤表。", criteria: ["輸入—處理—輸出關係完整", "hysteresis 能避免頻繁切換", "感應器失效時進入明確安全狀態"] }
};

/**
 * 每課的 DSE 用字與作答重點。
 * 內容把常見作答缺口轉成課題專屬提示；不按年份或試卷來源分類。
 */
const dseExamFocusAssignments = {
    "cha-1": {
        keyTerms: ["原始數據", "資訊", "輸入", "處理", "輸出", "儲存"],
        mustKnow: ["數據經處理並在情境中產生意義才成為資訊", "資訊系統包括硬件、軟件、數據、程序及使用者", "用 IPO 加儲存描述完整資料流"],
        questionForms: ["辨認數據／資訊", "描述資訊處理流程", "解釋資訊如何支援決策"],
        answerPattern: "指出輸入的原始數據 → 寫出處理方法 → 說明輸出資訊及用途。",
        lossPoints: ["只寫裝置名稱，沒有資料內容", "把未處理數據直接稱為資訊", "列出 IPO 後沒有連回題目用途"]
    },
    "cha-2": {
        keyTerms: ["欄", "記錄", "檔案", "有效性檢驗", "驗證", "校驗位"],
        mustKnow: ["字符、欄、記錄、檔案及數據庫的層級", "有效性檢驗不能證明輸入與原件相同", "順序存取與直接存取的適用情境"],
        questionForms: ["選擇檢查方法", "比較驗證與檢驗", "解釋檔案存取方式"],
        answerPattern: "方法名稱 → 寫出實際規則或比較動作 → 說明可找出哪類錯誤。",
        lossPoints: ["只寫 range check，沒有範圍", "混淆 validation、verification 和 error detection", "沒有引用題目的欄位或原始文件"]
    },
    "cha-3": {
        keyTerms: ["bit", "byte", "二進制", "十六進制", "解像度", "色彩深度", "取樣頻率"],
        mustKnow: ["進制轉換及有符號數的表示", "文字編碼與字符集的分別", "圖像、聲音及視像未壓縮大小的計算因素"],
        questionForms: ["進制轉換", "計算檔案大小", "解釋數碼化參數的影響"],
        answerPattern: "寫公式 → 代入數值 → 轉換 bit／byte 及容量單位 → 以結果作判斷。",
        lossPoints: ["漏乘聲道、時間、色彩深度或幀率", "bit 與 byte 沒有除以 8", "只有最後數值，沒有步驟或單位"]
    },
    "cha-4": {
        keyTerms: ["相對參照", "絕對參照", "混合參照", "IF", "COUNTIF", "SUMIF", "AVERAGEIF"],
        mustKnow: ["由題意辨認輸出、條件範圍及計算範圍", "複製公式時判斷列與欄是否需要鎖定", "按資料與比較目的選擇合適圖表"],
        questionForms: ["完成／修正公式", "預測複製後參照", "選擇圖表並解釋"],
        answerPattern: "先圈出輸出與條件 → 選函數 → 填入正確範圍／準則 → 檢查 $ 鎖定位置。",
        lossPoints: ["使用一般函數但沒有套用條件", "criteria range 與 sum／average range 對調", "公式可執行但沒有符合複製方向"]
    },
    "cha-5": {
        keyTerms: ["數據表", "欄", "記錄", "主鍵", "外鍵", "查詢", "表單", "報表"],
        mustKnow: ["主鍵唯一識別記錄，外鍵建立數據表關係", "查詢篩選及組合資料，表單處理輸入，報表安排輸出", "數據庫減少重複並支援一致更新"],
        questionForms: ["辨認數據庫物件", "選擇主鍵／外鍵", "解釋數據庫優點"],
        answerPattern: "指出物件或鍵 → 說明其功能 → 連回題目中的資料或操作。",
        lossPoints: ["把欄和記錄對調", "以容易重複的姓名作主鍵", "只寫『方便』而沒有說明查詢、更新或一致性"]
    },
    "chb-1": {
        keyTerms: ["控制器", "算術邏輯單元", "暫存器", "RAM", "ROM", "輸入／輸出裝置", "輔助儲存"],
        mustKnow: ["提取、解碼、執行、儲存的機器周期", "CPU、主記憶體、輸入輸出及儲存裝置的角色", "容量、速度、揮發性、可攜性及耐用度的比較準則"],
        questionForms: ["標示硬件結構", "比較裝置", "按情境建議硬件"],
        answerPattern: "硬件名稱 → 準確功能／特性 → 題目工作如何受惠或受限。",
        lossPoints: ["只寫『較快／較好』，沒有比較準則", "混淆 RAM、ROM 與輔助儲存", "寫出硬件規格但沒有連回使用情境"]
    },
    "chb-2": {
        keyTerms: ["操作系統", "實用程式", "驅動程式", "批次處理", "實時處理", "互動處理", "多工"],
        mustKnow: ["操作系統管理處理器、記憶體、檔案、裝置及介面", "驅動程式讓系統控制指定硬件", "以輸入時間、回應期限及工作安排分辨處理模式"],
        questionForms: ["辨認軟件類別", "判斷處理模式", "解釋操作系統功能"],
        answerPattern: "引用情境訊號 → 判斷軟件／模式 → 說明其運作及為何符合時限或工作方式。",
        lossPoints: ["只憑『很快』判斷實時處理", "把應用軟件當成操作系統功能", "混淆多工與多道程式處理"]
    },
    "chc-1": {
        keyTerms: ["LAN", "WAN", "網絡介面卡", "交換器", "路由器", "無線接入點", "傳輸媒介"],
        mustKnow: ["交換器處理同一 LAN 的幀，路由器連接不同網絡", "按距離、頻寬、干擾、成本及流動性選媒介", "拓撲圖要清楚表示裝置、連線及互聯網邊界"],
        questionForms: ["辨認網絡硬件", "設計／修正拓撲", "比較有線與無線連線"],
        answerPattern: "裝置／媒介 → 運作角色或特性 → 在圖中連接位置 → 對情境的效果。",
        lossPoints: ["把交換器和路由器功能互換", "拓撲只有裝置名稱，沒有正確連線", "比較時兩邊使用不同準則"]
    },
    "chc-2": {
        keyTerms: ["IP 位址", "MAC 位址", "DNS", "URL", "TCP/IP", "HTTP／HTTPS", "SMTP／IMAP"],
        mustKnow: ["DNS 把域名解析成 IP 位址", "IP 支援跨網絡定址，MAC 用於本地鏈路識別", "協定名稱要連同通訊工作及資料方向理解"],
        questionForms: ["拆解 URL", "描述存取網站流程", "配對網絡協定"],
        answerPattern: "使用者動作 → DNS／位址處理 → 建立連線及傳送請求 → 伺服器回應。",
        lossPoints: ["把 DNS 說成配發 IP 設定", "只列協定縮寫，沒有功能", "混淆網頁、檔案傳送及電郵協定"]
    },
    "chc-3": {
        keyTerms: ["搜尋運算子", "可信性", "相關性", "串流", "緩衝", "雲端服務", "物聯網"],
        mustKnow: ["以作者、日期、證據、目的及交叉核對評估來源", "串流先接收部分內容並以緩衝減少播放中斷", "按即時性、頻寬、儲存及控制權選擇服務"],
        questionForms: ["改善搜尋式", "評估網上資訊", "解釋串流／雲端服務"],
        answerPattern: "指出服務或資料特徵 → 以準則分析 → 說明對使用者的效益、限制或風險。",
        lossPoints: ["只以網站外觀判斷可信", "把下載與串流說成完全相同", "只列優點，沒有題目限制或風險"]
    },
    "chc-4": {
        keyTerms: ["HTML 元素", "屬性", "超連結", "相對路徑", "導覽", "目標受眾", "跨平台"],
        mustKnow: ["HTML 表達內容結構，CSS 控制呈現", "連結、圖片及表單要使用正確元素與屬性", "介面決定要連回目標受眾、可讀性、導覽及不同裝置"],
        questionForms: ["完成 HTML", "判斷頁面輸出", "改善介面並解釋"],
        answerPattern: "指出元素／設計改動 → 寫出正確語法或做法 → 說明對指定受眾的效果。",
        lossPoints: ["開始與結束標籤不配對", "路徑或 href／src 用錯", "只寫『美觀』，沒有可讀性或操作理由"]
    },
    "chc-5": {
        keyTerms: ["惡意程式", "社交工程", "防火牆", "加密", "認證", "授權", "數碼簽署", "備份"],
        mustKnow: ["威脅、漏洞、攻擊方法及控制措施要分清", "加密保密；雜湊支援完整性；數碼簽署支援完整性及身分驗證", "認證確認身分，授權決定可使用的資源"],
        questionForms: ["辨認威脅", "建議保安措施", "描述加密／簽署程序"],
        answerPattern: "具體威脅 → 如何造成影響 → 控制措施的機制 → 可降低的風險。",
        lossPoints: ["只寫『加密／防毒』而沒有機制", "把備份當成阻止感染的方法", "混淆公開／私人密碼匙或認證／授權"]
    },
    "chd-1": {
        keyTerms: ["問題範圍", "輸入", "處理", "輸出", "分解", "模式辨認", "抽象化"],
        mustKnow: ["先界定目標、限制、使用者及成功準則", "以分解把大問題拆成可處理子問題", "抽象化保留解題所需資料並移除無關細節"],
        questionForms: ["建立 IPO 表", "分解真實問題", "辨認運算思維方法"],
        answerPattern: "題目目標／限制 → 所需輸入 → 處理規則 → 可驗證輸出。",
        lossPoints: ["IPO 只寫裝置而非資料", "處理步驟太籠統，無法轉成算法", "沒有區分問題要求與解決方案"]
    },
    "chd-2": {
        keyTerms: ["順序", "選擇", "迭代", "流程圖", "偽代碼", "追蹤表", "陣列", "子程序"],
        mustKnow: ["條件必須清楚指出 True／False 分支", "迴圈要有初始化、條件、更新及終止", "追蹤時逐次記錄變數、索引和輸出"],
        questionForms: ["完成流程圖／偽代碼", "追蹤算法", "找出邏輯或邊界問題"],
        answerPattern: "列初值 → 逐步判斷條件 → 記錄每次更新 → 寫出終止時的輸出。",
        lossPoints: ["只寫最後答案，沒有中間值", "迴圈變數沒有更新或邊界差一", "流程圖符號或箭嘴造成不完整路徑"]
    },
    "chd-3": {
        keyTerms: ["變數", "數據類型", "運算子", "selection", "iteration", "字串", "列表", "函數"],
        mustKnow: ["變數和運算子要配合數據類型", "if／elif／else 及 for／while 的條件與縮排", "列表索引、字串處理及函數參數的資料流"],
        questionForms: ["預測程式輸出", "完成程式片段", "把算法轉成程式"],
        answerPattern: "先追蹤輸入與初值 → 檢查條件／迴圈 → 更新變數或列表 → 核對輸出格式。",
        lossPoints: ["使用未初始化變數", "把賦值和比較運算子混淆", "索引超出範圍或縮排改變程式邏輯"]
    },
    "chd-4": {
        keyTerms: ["正常數據", "邊界數據", "異常數據", "語法錯誤", "邏輯錯誤", "執行錯誤", "追蹤"],
        mustKnow: ["測試前寫輸入、目的及預期結果", "邊界數據包括界線本身及其相鄰值", "由第一個實際與預期不符的位置定位邏輯錯誤"],
        questionForms: ["設計測試數據", "分類錯誤", "使用追蹤表除錯"],
        answerPattern: "測試目的 → 輸入數據 → 預期結果 → 實際結果 → 判斷及修正。",
        lossPoints: ["把極大數值一律稱為邊界值", "只有輸入，沒有預期結果", "指出錯誤類型但沒有定位或修正"]
    },
    "che-1": {
        keyTerms: ["人工智能", "數據科學", "模式辨認", "訓練數據", "3D 打印", "擴增實境", "虛擬實境"],
        mustKnow: ["新科技的輸入數據、處理及輸出", "效益要連回速度、準確度、成本或使用者體驗", "限制包括數據品質、偏差、硬件要求及人類監督"],
        questionForms: ["解釋科技應用", "比較 AR／VR", "評估 AI 方案"],
        answerPattern: "使用情境 → 技術如何處理資料 → 一項效益 → 一項限制 → 有條件結論。",
        lossPoints: ["只說『AI 很聰明』，沒有資料或處理", "效益與限制不屬同一情境", "評估題沒有最終判斷或採用條件"]
    },
    "che-2": {
        keyTerms: ["人體工學", "重複性勞損", "數碼鴻溝", "無障礙使用", "私隱", "同意", "資訊自由"],
        mustKnow: ["健康措施要對應姿勢、顯示器、重複動作或休息問題", "社會影響要辨認不同持份者", "私隱措施要處理目的、最少收集、存取、保留及同意"],
        questionForms: ["建議健康措施", "分析持份者影響", "評估私隱／道德問題"],
        answerPattern: "受影響者 → 具體問題及原因 → 對應措施 → 成效與剩餘限制。",
        lossPoints: ["措施與風險不配對", "只寫個人感受，沒有持份者或證據", "只有單方面好處，沒有公平或私隱代價"]
    },
    "che-3": {
        keyTerms: ["版權", "授權條款", "侵權", "盜版", "freeware", "shareware", "開放源碼", "數碼水印"],
        mustKnow: ["免費取得不等於沒有版權或可任意修改", "軟件授權決定安裝、複製、修改及分發權利", "數碼水印支援來源追蹤，數碼簽署處理完整性及身分"],
        questionForms: ["判斷侵權情境", "比較軟件授權", "建議保護作品方法"],
        answerPattern: "作品／行為 → 適用權利或授權條款 → 是否合規 → 改正方法。",
        lossPoints: ["把 freeware 當成 public domain", "只寫『標明來源』便視為已獲授權", "混淆數碼水印、加密與數碼簽署"]
    },
    "ea-1": {
        keyTerms: ["實體", "屬性", "元組", "候選鍵", "主鍵", "外鍵", "實體／域／參照完整性"],
        mustKnow: ["由實體和屬性建立關係綱要", "候選鍵可唯一識別元組，主鍵由候選鍵選出", "外鍵值必須參照存在的主鍵或按規則為空值"],
        questionForms: ["選擇鍵", "套用完整性規則", "解釋索引／交易／回復"],
        answerPattern: "指出關係與鍵 → 寫出完整性條件 → 以題目記錄示範合法或不合法操作。",
        lossPoints: ["選用會重複或改變的欄作主鍵", "外鍵方向寫反", "只背完整性名稱，沒有規則或例子"]
    },
    "ea-2": {
        keyTerms: ["SELECT", "FROM", "WHERE", "ORDER BY", "GROUP BY", "HAVING", "JOIN", "子查詢"],
        mustKnow: ["由題意拆出輸出欄、來源表、連接、條件及排列", "WHERE 篩選記錄，HAVING 篩選群組", "JOIN 條件通常連接主鍵與外鍵"],
        questionForms: ["寫出 SQL", "修正查詢", "預測結果表"],
        answerPattern: "SELECT 輸出 → FROM／JOIN 來源 → WHERE 條件 → GROUP／HAVING → ORDER BY。",
        lossPoints: ["查詢可執行但輸出欄或條件答非所問", "漏寫 JOIN 條件造成錯配記錄", "聚合欄與 GROUP BY／HAVING 使用不一致"]
    },
    "ea-3": {
        keyTerms: ["ER 圖", "cardinality", "功能依賴", "1NF", "2NF", "3NF", "更新異常", "反正規化"],
        mustKnow: ["ER 圖清楚標示實體、屬性、鍵及關係數量", "由功能依賴判斷部分依賴及傳遞依賴", "正規化減少重複與異常，反正規化以一致性換取部分效能"],
        questionForms: ["完成 ER 圖", "逐步正規化", "評估反正規化／存取權"],
        answerPattern: "找出鍵與依賴 → 指出違反的正規形 → 拆表並保留鍵關係 → 說明消除的異常。",
        lossPoints: ["只給最終數據表，沒有依賴理據", "拆表後沒有主鍵／外鍵可重建資料", "混淆部分依賴與傳遞依賴"]
    },
    "eb-1": {
        keyTerms: ["客戶端—伺服器", "request／response", "GET／POST", "連接埠", "DHCP", "代理伺服器", "最小權限"],
        mustKnow: ["客戶端向指定伺服器及服務發出請求", "GET／POST 是傳送方式，不代表是否加密", "伺服器、資源及使用者權限要按工作需要配置"],
        questionForms: ["描述網絡服務流程", "選擇伺服器角色", "設計權限／服務架構"],
        answerPattern: "哪個客戶端 → 向哪個服務／連接埠發出甚麼請求 → 伺服器處理 → 回應及權限。",
        lossPoints: ["只列伺服器名稱，沒有請求與回應", "把 POST 當成自動加密", "給予所有使用者完整權限，沒有最小權限"]
    },
    "eb-2": {
        keyTerms: ["HTML／CSS", "客戶端腳本", "伺服器端腳本", "表單驗證", "cookie", "session", "數據庫"],
        mustKnow: ["客戶端驗證改善即時回饋，伺服器仍須重新驗證", "伺服器端處理規則及受控讀寫數據庫", "cookie 只保存必要識別或偏好，不存明文密碼"],
        questionForms: ["完成網頁程式", "描述 client—server 流程", "改善表單及保安"],
        answerPattern: "使用者輸入 → client 初步檢查 → request → server 驗證／處理 → database → response。",
        lossPoints: ["把保安完全交給 JavaScript", "沒有說明程式在哪一端執行", "表單改善只有外觀，沒有錯誤提示或伺服器控制"]
    },
    "ec-1": {
        keyTerms: ["linear／binary search", "bubble／insertion／selection sort", "stack", "queue", "linked list", "文字檔", "子程序"],
        mustKnow: ["binary search 需要已排序資料", "stack 是 LIFO，queue 是 FIFO", "追蹤搜尋、排序及資料結構時要記錄索引和每次操作"],
        questionForms: ["追蹤算法", "選擇資料結構", "完成／除錯程序"],
        answerPattern: "寫初始資料與索引 → 逐次比較／加入／移除 → 記錄結構變化 → 寫結果及終止原因。",
        lossPoints: ["只寫最終列表，沒有每輪變化", "在未排序資料直接使用 binary search", "混淆 stack 的 top 與 queue 的 front／rear"]
    },
    "ec-2": {
        keyTerms: ["感應器", "輸出裝置", "事件", "事件處理程序", "閾值", "hysteresis", "人工 override", "安全狀態"],
        mustKnow: ["感應器輸入經條件或事件觸發輸出裝置", "事件驅動流程的發生時間及次序未必固定", "異常讀數、超時及失效要有明確安全處理"],
        questionForms: ["設計裝置程式", "完成事件處理", "評估安全及邊界情況"],
        answerPattern: "sensor input → threshold／event → processing → actuator output → 異常及 fail-safe。",
        lossPoints: ["只列硬件，沒有觸發條件", "沒有處理讀數在閾值附近反覆切換", "感應器失效時仍持續危險輸出"]
    }
};

/**
 * 首批課題互動遊戲。
 * 活動要求學生先作出選擇、預測或修正，再顯示答案；最佳分數只儲存在目前瀏覽器。
 */
const lessonGameAssignments = {
    "cha-1": {
            "type": "sequence-lab",
            "eyebrow": "互動流程動畫遊戲 · A(a)",
            "title": "IPO 周期與儲存程式排程室",
            "intro": "按《課程及評估指引》A(a) 的輸入—處理—輸出周期與儲存程式概念，排列資訊系統處理數據的正確次序，並播放流程動畫。",
            "steps": [
                    {
                            "id": "s1",
                            "label": "輸入階段（Input）",
                            "detail": "透過條碼掃描器、鍵盤或感應器收集原始數據並轉為電腦可處理訊號。"
                    },
                    {
                            "id": "s2",
                            "label": "載入儲存程式與數據",
                            "detail": "把作業指令（儲存程式）與待處理數據載入主記憶體，免卻每次重新接線。"
                    },
                    {
                            "id": "s3",
                            "label": "處理階段（Process）",
                            "detail": "中央處理器依儲存程式執行計算、排序、篩選或比較，把數據轉化為有意義資訊。"
                    },
                    {
                            "id": "s4",
                            "label": "輸出與儲存（Output & Storage）",
                            "detail": "以報表、圖表或畫面呈現結果供決策使用，並把檔案儲存於輔助儲存裝置備用。"
                    }
            ]
    },
    "cha-2": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · A(b)",
            "title": "數據組織與數據控制配對賽",
            "intro": "把每個現實數據控制情境，配對至正確的官方課程術語（數據驗證、數據校驗、檢驗數位或檔案存取方式）。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "兩名輸入員各自輸入同一份表格，系統自動比對差異",
                            "right": "數據驗證（雙重輸入）",
                            "explanation": "數據驗證（Verification）檢查數據在輸入或轉移時是否抄錄準確，例如雙重輸入或目測核對。"
                    },
                    {
                            "id": "p2",
                            "left": "系統拒絕輸入「150 分」或把日期欄留空",
                            "right": "數據校驗（範圍與存在檢查）",
                            "explanation": "數據校驗（Validation）由電腦自動檢查數據是否合理，包括範圍、存在、類型、長度及格式檢查。"
                    },
                    {
                            "id": "p3",
                            "left": "用特定算式計算商品條碼最後一位數字以偵測換位錯誤",
                            "right": "檢驗數位（Check Digit）",
                            "explanation": "檢驗數位可有效偵測單一字元錯誤及相鄰數字對調（換位錯誤）。"
                    },
                    {
                            "id": "p4",
                            "left": "輸入學生編號後不需從頭掃描即可立即讀取該筆紀錄",
                            "right": "直接存取（Direct Access）",
                            "explanation": "直接存取透過索引或關鍵碼直接定位紀錄，適合即時查詢系統。"
                    }
            ]
    },
    "cha-3": {
            "type": "scenario-quest",
            "eyebrow": "互動情境闖關 · A(c)",
            "title": "數據表示與多媒體編碼挑戰",
            "intro": "完成 4 個核心數據表示任務，掌握二進制補碼、溢出判斷、字符編碼及多媒體檔案格式取捨。",
            "rounds": [
                    {
                            "title": "關卡 1：8 位元二進制補碼範圍",
                            "prompt": "使用 8 位元二進制補碼（Two's Complement）表示有符號整數時，可表示的最小與最大十進制數值為何？",
                            "options": [
                                    "-127 至 +127",
                                    "-128 至 +127",
                                    "0 至 255",
                                    "-256 至 +255"
                            ],
                            "answerIndex": 1,
                            "explanation": "8 位元二進制補碼的範圍為 -2⁷ 至 +(2⁷ - 1)，即 -128 至 +127，且 0 只有唯一表示法 00000000。"
                    },
                    {
                            "title": "關卡 2：有符號加法溢出判斷",
                            "prompt": "在 8 位元二進制補碼運算中，把兩個正數 01100000 (+96) 與 01000000 (+64) 相加得到 10100000，這代表什麼？",
                            "options": [
                                    "結果正確等於 +160",
                                    "發生溢出（Overflow），因兩正數相加得出負數符號位",
                                    "只需捨棄最高位即可修正",
                                    "發生下溢（Underflow）"
                            ],
                            "answerIndex": 1,
                            "explanation": "+96 + 64 = +160 超出 8 位元補碼上限 +127，兩正數相加得出符號位 1（負數），即屬溢出錯誤。"
                    },
                    {
                            "title": "關卡 3：繁簡中文與多語網頁編碼",
                            "prompt": "學校網站需同時正確顯示繁體中文、簡體中文、英文及日文，應選用哪種字符編碼標準？",
                            "options": [
                                    "7 位元 ASCII",
                                    "Big5",
                                    "Unicode（如 UTF-8）",
                                    "GB2312"
                            ],
                            "answerIndex": 2,
                            "explanation": "Unicode（UTF-8）涵蓋全球多種語言字元且向下兼容 ASCII，避免 Big5 與 GB 互轉出現亂碼。"
                    },
                    {
                            "title": "關卡 4：多媒體檔案格式取捨",
                            "prompt": "要把校慶相片上載至流動網頁加快載入速度，同時接受極輕微畫質損失，最適合由 BMP 轉換成哪種格式？",
                            "options": [
                                    "WAV",
                                    "JPEG（有損壓縮）",
                                    "TXT",
                                    "未壓縮 BMP"
                            ],
                            "answerIndex": 1,
                            "explanation": "JPEG 採用有損壓縮，可大幅縮減相片檔案體積並加快網頁下載，適合真實相片發布。"
                    }
            ]
    },
    "cha-5": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · A(d) 數據庫",
            "title": "數據庫物件與關鍵碼配對賽",
            "intro": "掌握必修部分 A(d) 數據庫核心物件與關鍵碼用途，把左側需求配對到正確的數據庫概念。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "在學生資料表中唯一識別每位學生且不可留空的欄位",
                            "right": "主關鍵碼（Primary Key）",
                            "explanation": "主關鍵碼確保每筆紀錄具唯一性（不可重複且不可為 NULL）。"
                    },
                    {
                            "id": "p2",
                            "left": "在借書紀錄表中用來對應圖書資料表主鍵的欄位",
                            "right": "外來關鍵碼（Foreign Key）",
                            "explanation": "外來關鍵碼建立兩個數據表之間的關聯，維護參照完整性。"
                    },
                    {
                            "id": "p3",
                            "left": "按「欠款 > 0」篩選並由大至小排列結果的數據庫物件",
                            "right": "查詢（Query）",
                            "explanation": "查詢可按指定準則從一個或多個數據表動態抽取、篩選、計算及排序紀錄。"
                    },
                    {
                            "id": "p4",
                            "left": "把查詢結果排版分組並加上總計，方便列印派發",
                            "right": "報表（Report）",
                            "explanation": "報表專為清晰呈現、分組彙總與列印輸出而設；表單（Form）則方便使用者輸入及編輯資料。"
                    }
            ]
    },
    "chb-2": {
            "type": "sequence-lab",
            "eyebrow": "互動流程動畫遊戲 · B(b)",
            "title": "作業系統與硬件互動流程排序",
            "intro": "當學生在文字處理軟件按下「列印」時，作業系統、驅動程式與硬件如何協作？請排好正確流程並播放動畫。",
            "steps": [
                    {
                            "id": "s1",
                            "label": "應用軟件發出系統呼叫",
                            "detail": "文字處理器向作業系統提交列印文件請求，本身不直接操控硬件。"
                    },
                    {
                            "id": "s2",
                            "label": "作業系統資源管理與多工排程",
                            "detail": "作業系統把列印工作放入緩衝區（Spooling）排隊，同時分配 CPU 與主記憶體讓使用者繼續編輯。"
                    },
                    {
                            "id": "s3",
                            "label": "裝置驅動程式轉換指令",
                            "detail": "印表機驅動程式（Device Driver）把作業系統的標準列印指令翻譯為該型號印表機專屬控制碼。"
                    },
                    {
                            "id": "s4",
                            "label": "硬件執行並回傳狀態",
                            "detail": "印表機完成列印或偵測缺紙時，透過中斷訊號通知作業系統更新畫面提示。"
                    }
            ]
    },
    "chc-2": {
            "type": "sequence-lab",
            "eyebrow": "互動流程動畫遊戲 · C(a)",
            "title": "DNS 解析與 TCP/IP 分組交換動畫",
            "intro": "由輸入網址到瀏覽器收到完整網頁，封包會經過哪些標準協定步驟？排列正確次序並觀看封包動畫。",
            "steps": [
                    {
                            "id": "s1",
                            "label": "DNS 網域名稱解析",
                            "detail": "裝置向域名系統（DNS）查詢網址對應的 IP 位址。"
                    },
                    {
                            "id": "s2",
                            "label": "TCP 分段與加上序號",
                            "detail": "傳輸控制協定（TCP）把較大資料切割成多個封包（Packets），並加上序號與錯誤檢查資訊。"
                    },
                    {
                            "id": "s3",
                            "label": "IP 定址與路由器轉發",
                            "detail": "網際協定（IP）為每個封包加上來源與目的地 IP，各路由器依網絡狀況獨立選擇最佳路徑轉送。"
                    },
                    {
                            "id": "s4",
                            "label": "接收端重組與錯誤重傳",
                            "detail": "目的地 TCP 按序號重新組合封包；若發現遺失或損毀，即要求傳送端重新傳送。"
                    }
            ]
    },
    "chc-3": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · C(b)",
            "title": "互聯網服務、協定與雲端配對",
            "intro": "配對各項日常互聯網應用背後的標準協定或雲端服務概念。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "無須安裝桌面程式，打開瀏覽器即可多人協作編輯文件",
                            "right": "雲端運算（SaaS）",
                            "explanation": "軟件即服務（SaaS）把應用程式託管於雲端伺服器，跨裝置登入瀏覽器即可協作。"
                    },
                    {
                            "id": "p2",
                            "left": "發送電子郵件至郵件伺服器，以及從伺服器同步收信",
                            "right": "SMTP 與 IMAP",
                            "explanation": "SMTP 負責傳送外寄郵件；IMAP 讓多部裝置與伺服器雙向同步收件匣。"
                    },
                    {
                            "id": "p3",
                            "left": "一邊下載一邊播放高清教學短片，並以緩衝減少停頓",
                            "right": "串流（Streaming）",
                            "explanation": "串流技術無須等整段影片下載完畢即可即時播放，緩衝區可平滑網絡波動。"
                    },
                    {
                            "id": "p4",
                            "left": "以加密通道安全地上載整個網站資料夾至主機",
                            "right": "SFTP / FTPS",
                            "explanation": "相比明文 FTP，SFTP/FTPS 在檔案傳輸過程中加密帳號密碼與檔案內容。"
                    }
            ]
    },
    "chc-4": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · C(c)",
            "title": "基礎網頁編寫（HTML / CSS）配對",
            "intro": "釐清 HTML 結構標籤、CSS 樣式表與無障礙設計在網頁編寫中的分工。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "用 <a href=\"...\"> 建立跳往另一頁面的超連結",
                            "right": "HTML 超連結標籤",
                            "explanation": "HTML 負責定義網頁的語意與內容結構，<a> 搭配 href 屬性建立超連結。"
                    },
                    {
                            "id": "p2",
                            "left": "只需修改一個樣式檔即可統一更新全站 30 頁字體與配色",
                            "right": "外部 CSS 樣式表",
                            "explanation": "外部 CSS 把內容結構與外觀表現分離，大幅提升全站一致性與維護效率。"
                    },
                    {
                            "id": "p3",
                            "left": "在 <img> 加入 alt 屬性描述圖片內容",
                            "right": "網頁無障礙（Accessibility）",
                            "explanation": "當圖片未能載入或視障人士使用螢幕閱讀器時，alt 文字能提供同等資訊。"
                    },
                    {
                            "id": "p4",
                            "left": "設定 viewport 與 @media 令網頁在手機與電腦皆易閱讀",
                            "right": "響應式網頁設計（RWD）",
                            "explanation": "響應式設計會依裝置螢幕寬度自動調整欄數、圖片大小與排版。"
                    }
            ]
    },
    "chd-1": {
            "type": "sequence-lab",
            "eyebrow": "互動流程動畫遊戲 · D(a)",
            "title": "計算思維與問題分析四步曲",
            "intro": "依《課程及評估指引》D(a)，在動手寫程式前必須先運用計算思維分析問題。請排出正確順序並觀看動畫。",
            "steps": [
                    {
                            "id": "s1",
                            "label": "問題拆解（Decomposition）",
                            "detail": "把龐大複雜的任務（如校運會計分系統）拆成多個較小且可獨立處理的子問題。"
                    },
                    {
                            "id": "s2",
                            "label": "模式識別（Pattern Recognition）",
                            "detail": "觀察各子問題之間的共通規律與重複步驟（如不同項目的排名與計分規則）。"
                    },
                    {
                            "id": "s3",
                            "label": "抽象化（Abstraction）",
                            "detail": "過濾無關細節，明確界定系統的輸入、處理邏輯、輸出及邊界條件（IPO 分析）。"
                    },
                    {
                            "id": "s4",
                            "label": "演算法設計（Algorithm Design）",
                            "detail": "以流程圖或虛擬碼寫出清晰、有限且無歧義的解題步驟。"
                    }
            ]
    },
    "chd-3": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · D(c)",
            "title": "程式開發核心結構配對挑戰",
            "intro": "配對必修部分 D(c) 的控制結構、資料結構與模組化編程概念。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "依分數是否 >= 50 決定輸出「合格」或「不合格」",
                            "right": "選擇結構（Selection）",
                            "explanation": "if-else / switch 等選擇結構按布爾條件決定程式執行哪一條分支。"
                    },
                    {
                            "id": "p2",
                            "left": "反覆讀取輸入直至使用者輸入 -1 才結束",
                            "right": "條件控制迭代（While Loop）",
                            "explanation": "當重複次數事前未知、須依結束條件（哨兵值）判斷時，應使用 while 或 repeat-until 迴圈。"
                    },
                    {
                            "id": "p3",
                            "left": "以單一名稱與索引值儲存全班 35 位學生的測驗分數",
                            "right": "陣列／串列（Array / List）",
                            "explanation": "陣列以索引（Index）有系統地存取大量同類數據，方便配合迴圈處理。"
                    },
                    {
                            "id": "p4",
                            "left": "把計算平均分的程式碼獨立成可重複呼叫的模組",
                            "right": "副程式／函數（Subprogram）",
                            "explanation": "模組化編程可減少重複程式碼、方便團隊分工開發、測試與日後維護。"
                    }
            ]
    },
    "chd-4": {
            "type": "scenario-quest",
            "eyebrow": "互動除錯闖關 · D(d)",
            "title": "程式測試與除錯實戰室",
            "intro": "完成 4 個除錯與測試數據設計關卡，準確分辨三類程式錯誤與測試策略。",
            "rounds": [
                    {
                            "title": "關卡 1：分辨錯誤類型",
                            "prompt": "計算平均分的程式可順利執行，但寫成 total / count - 1 導致答案永遠少 1，這屬於哪類錯誤？",
                            "options": [
                                    "語法錯誤（Syntax Error）",
                                    "邏輯錯誤（Logic Error）",
                                    "執行期錯誤（Runtime Error）",
                                    "編譯器錯誤"
                            ],
                            "answerIndex": 1,
                            "explanation": "程式沒有違反語法也沒有當機，但輸出結果與預期不符，屬於邏輯錯誤，需靠追蹤表與測試數據找出。"
                    },
                    {
                            "title": "關卡 2：執行期錯誤成因",
                            "prompt": "當輸入紀錄筆數 count 為 0 時，執行 avg = total / count 令程式突然中止，這屬於？",
                            "options": [
                                    "執行期錯誤（Runtime Error，除以零）",
                                    "語法錯誤",
                                    "拼字錯誤",
                                    "數據驗證成功"
                            ],
                            "answerIndex": 0,
                            "explanation": "除以零或陣列索引越界會在程式運行期間觸發執行期錯誤，應先檢查 count > 0。"
                    },
                    {
                            "title": "關卡 3：設計邊界測試數據",
                            "prompt": "系統規定分數有效範圍為 0 至 100（包含 0 與 100）。以下哪組最能測試「邊界情況（Boundary Data）」？",
                            "options": [
                                    "45, 60, 75",
                                    "-1, 0, 100, 101",
                                    "ABC, ###",
                                    "50, 50, 50"
                            ],
                            "answerIndex": 1,
                            "explanation": "邊界測試會刻意選取臨界值及其相鄰值（-1, 0, 100, 101），專抓 < 與 <= 的離一錯誤（Off-by-one）。"
                    },
                    {
                            "title": "關卡 4：有系統的除錯方法",
                            "prompt": "要找出迴圈內變數在第幾次迭代開始出錯，最有效的方法是？",
                            "options": [
                                    "隨機刪減程式碼重試",
                                    "使用追蹤表（Trace Table）或 IDE 中斷點逐行檢視變數值",
                                    "只更換變數名稱",
                                    "重新安裝作業系統"
                            ],
                            "answerIndex": 1,
                            "explanation": "追蹤表與中斷點（Breakpoint）能逐步記錄每個變數的狀態變化，精準定位邏輯出錯行數。"
                    }
            ]
    },
    "che-1": {
            "type": "scenario-quest",
            "eyebrow": "互動情境分析 · E(a)",
            "title": "科技創新與社會影響評核站",
            "intro": "從人工智能、物聯網到數碼鴻溝，完成 4 個貼近香港與全球脈絡的評估任務。",
            "rounds": [
                    {
                            "title": "關卡 1：AI 訓練數據偏差",
                            "prompt": "某招聘 AI 因只用過去十年的歷史錄取紀錄訓練，導致系統偏低評分某特定群體，這反映哪個核心風險？",
                            "options": [
                                    "演算法與數據偏差（Algorithmic Bias）",
                                    "硬件過熱",
                                    "網絡頻寬不足",
                                    "開源授權衝突"
                            ],
                            "answerIndex": 0,
                            "explanation": "若訓練數據本身含歷史偏見或樣本不均，AI 模型會把偏差放大，因此高風險決策須保留人類覆核。"
                    },
                    {
                            "title": "關卡 2：物聯網（IoT）私隱與保安",
                            "prompt": "智能家居鏡頭與感應器 24 小時連網，除了帶來便利外，最直接的社會與保安風險為何？",
                            "options": [
                                    "預設弱密碼與未加密傳輸易致私隱外洩或成為殭屍網絡",
                                    "會自動修正所有程式語法",
                                    "必然消除數碼鴻溝",
                                    "完全不需電力"
                            ],
                            "answerIndex": 0,
                            "explanation": "大量 IoT 裝置若欠缺韌體更新與強密碼設定，既會洩露家庭私隱，也常被駭客入侵發動 DDoS 攻擊。"
                    },
                    {
                            "title": "關卡 3：縮窄數碼鴻溝（Digital Divide）",
                            "prompt": "以下哪項措施最能直接協助基層學生與長者縮窄數碼鴻溝？",
                            "options": [
                                    "全面取消所有紙本表格",
                                    "提供裝置借用／資助、社區免費 Wi-Fi 及數碼技能培訓",
                                    "把網站字體縮小以節省頻寬",
                                    "只支援最新型號手機"
                            ],
                            "answerIndex": 1,
                            "explanation": "數碼鴻溝涵蓋「硬件與連線存取」及「數碼素養技能」兩層面，須同步從設備、連線及培訓著手。"
                    },
                    {
                            "title": "關卡 4：自動化對勞工市場的影響",
                            "prompt": "面對人工智能與自動化取代部分重複性工序，社會與個人最合適的長遠應對策略是？",
                            "options": [
                                    "禁止企業採用電腦",
                                    "推動終身學習與技能再培訓，強化創意、解難與人機協作能力",
                                    "把所有資料改回手寫",
                                    "停止更新軟件"
                            ],
                            "answerIndex": 1,
                            "explanation": "科技會減少重複性職位，同時創造數據分析、系統維護與人機協作等新職能，持續進修至為關鍵。"
                    }
            ]
    },
    "che-2": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · E(b)",
            "title": "健康使用科技與道德議題配對",
            "intro": "把常見的數碼生活情景配對到正確的健康保護或資訊道德原則。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "調整螢幕頂端與視線齊平、保持手腕平直並每 20 分鐘遠眺",
                            "right": "人體工學與預防勞損（RSI）",
                            "explanation": "良好人體工學配置與定時休息可減低重複性勞損（RSI）、肩頸痛及眼睛疲勞。"
                    },
                    {
                            "id": "p2",
                            "left": "轉發網上消息前先查核發佈機構、日期與多方可靠來源",
                            "right": "資訊素養（Information Literacy）",
                            "explanation": "資訊素養要求批判性評估資訊真確性、客觀性與時效性，避免散播假資訊。"
                    },
                    {
                            "id": "p3",
                            "left": "未經同意把同學私密資料公開於討論區（起底）",
                            "right": "侵犯個人資料私隱與網絡道德",
                            "explanation": "未經授權披露他人個人資料既屬嚴重網絡欺凌，亦可能觸犯《個人資料（私隱）條例》。"
                    },
                    {
                            "id": "p4",
                            "left": "在社交平台留言與上載相片前先考慮長遠公開影響",
                            "right": "管理數碼足跡（Digital Footprint）",
                            "explanation": "網上發佈的內容可能被截圖或長期留存，影響個人聲譽與日後升學就業。"
                    }
            ]
    },
    "che-3": {
            "type": "scenario-quest",
            "eyebrow": "互動情境判官 · E(c)",
            "title": "知識產權與軟件授權實戰",
            "intro": "透過 4 個貼近校本評核（SBA）與日常創作的情境，掌握版權、創用 CC 與開源授權。",
            "rounds": [
                    {
                            "title": "關卡 1：SBA 引用網上圖片",
                            "prompt": "製作校本評核網站時，看到一張標示「CC BY-NC」的相片，以下哪項做法符合授權？",
                            "options": [
                                    "不可用於任何學校功課",
                                    "非商業教學用途下使用，並清楚標示原作者姓名與來源連結",
                                    "把相片拿去印成商品出售",
                                    "移除原作者名稱直接當成自己拍攝"
                            ],
                            "answerIndex": 1,
                            "explanation": "CC BY-NC 容許非商業（Non-Commercial）用途使用，但必須遵守姓名標示（Attribution）。"
                    },
                    {
                            "title": "關卡 2：免費軟件 vs 開源軟件",
                            "prompt": "軟件免費供人下載使用，但不公開原始碼亦禁止修改再分發，這屬於哪類軟件？",
                            "options": [
                                    "開源軟件（Open-source Software）",
                                    "免費軟件（Freeware）",
                                    "公有領域（Public Domain）",
                                    "共享軟件（Shareware）試用期已過"
                            ],
                            "answerIndex": 1,
                            "explanation": "免費軟件（Freeware）雖免收費用，但版權人仍保留原始碼與修改權；開源軟件則公開原始碼並容許依條款修改分發。"
                    },
                    {
                            "title": "關卡 3：公平處理（Fair Dealing）誤解",
                            "prompt": "下列哪項關於香港《版權條例》下教育用途「公平處理」的說法最準確？",
                            "options": [
                                    "只要是學校使用，整本教科書全部影印派發都必然合法",
                                    "須考慮使用目的、作品性質、摘錄比例及會否影響原作品市場銷售",
                                    "只要不收費就永遠不構成侵權",
                                    "只適用於音樂，不適用於文字與圖片"
                            ],
                            "answerIndex": 1,
                            "explanation": "教育用途並非無條件豁免；判斷是否屬公平處理須綜合考慮用途、摘錄份量及對版權人經濟利益的影響。"
                    },
                    {
                            "title": "關卡 4：軟件授權與盜版風險",
                            "prompt": "公司購買一套單機版商業軟件，卻安裝於辦公室 15 部電腦使用，會構成什麼問題？",
                            "options": [
                                    "合法的備份行為",
                                    "違反軟件授權協議（軟件盜版），須承擔民事甚至刑事法律責任",
                                    "屬於創用 CC 分享",
                                    "只是技術設定問題"
                            ],
                            "answerIndex": 1,
                            "explanation": "超出授權人數或裝置數目安裝商業軟件屬侵犯版權，企業在業務過程中使用盜版軟件更可負上刑責。"
                    }
            ]
    },
    "ea-1": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · 選修 A(a)",
            "title": "關聯數據庫完整性與鍵配對賽",
            "intro": "配對選修部分 A(a) 的關鍵碼、數據完整性規則與交易控制概念。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "主鍵欄位不允許出現重複值或 NULL 空值",
                            "right": "實體完整性（Entity Integrity）",
                            "explanation": "實體完整性確保數據表中每一筆紀錄都能被主鍵唯一且確定地識別。"
                    },
                    {
                            "id": "p2",
                            "left": "刪除已被訂單表參照的客戶紀錄時被 DBMS 阻止",
                            "right": "參照完整性（Referential Integrity）",
                            "explanation": "參照完整性防止外鍵指向不存在的主鍵紀錄，避免出現孤立紀錄（Orphan Record）。"
                    },
                    {
                            "id": "p3",
                            "left": "同時包含學生編號與課程編號才能唯一決定成績紀錄",
                            "right": "複合主鍵（Composite Primary Key）",
                            "explanation": "當單一屬性不足以唯一識別紀錄時，可組合兩個或以上屬性成為複合主鍵。"
                    },
                    {
                            "id": "p4",
                            "left": "銀行轉帳扣款成功但入帳失敗，系統撤銷整筆交易回到原狀",
                            "right": "回滾（Rollback）",
                            "explanation": "交易具原子性（Atomicity），中途失敗時執行 Rollback 可維持數據庫一致性。"
                    }
            ]
    },
    "ea-3": {
            "type": "sequence-lab",
            "eyebrow": "互動流程動畫遊戲 · 選修 A(c)",
            "title": "ER 建模與正規化（1NF → 3NF）流程",
            "intro": "把雜亂且充滿更新異常的原始表格，逐步設計並正規化至第三正規形式（3NF），排出正確次序並觀看動畫。",
            "steps": [
                    {
                            "id": "s1",
                            "label": "實體關係建模（ERD）",
                            "detail": "從業務情境辨識實體、屬性、主鍵及一對一／一對多／多對多關係（並拆解 M:N 為關聯表）。"
                    },
                    {
                            "id": "s2",
                            "label": "第一正規形式（1NF）",
                            "detail": "消除重複群組與多值欄位，確保每一格只存單一原子值（Atomic Value）並訂立主鍵。"
                    },
                    {
                            "id": "s3",
                            "label": "第二正規形式（2NF）",
                            "detail": "符合 1NF 且消除非主鍵屬性對複合主鍵的「部分函數相依」，拆出獨立數據表。"
                    },
                    {
                            "id": "s4",
                            "label": "第三正規形式（3NF）",
                            "detail": "符合 2NF 且消除非主鍵屬性之間的「遞移相依」，大幅減少數據冗餘與插入／更新／刪除異常。"
                    }
            ]
    },
    "eb-1": {
            "type": "scenario-quest",
            "eyebrow": "互動情境闖關 · 選修 B(a)",
            "title": "網絡服務與 HTTP 架構實戰",
            "intro": "完成 4 個選修部分 B(a) 實戰情境，精準區分 HTTP GET/POST、連接埠、DHCP 與代理伺服器。",
            "rounds": [
                    {
                            "title": "關卡 1：登入表單應選 GET 還是 POST？",
                            "prompt": "網站登入表單需傳送帳號與密碼至伺服器驗證，應選用哪種 HTTP 方法並配合什麼傳輸安全措施？",
                            "options": [
                                    "HTTP GET（參數顯示於網址列）",
                                    "HTTPS POST（資料置於請求主體並加密傳輸）",
                                    "FTP 明文傳送",
                                    "只用瀏覽器書籤保存密碼"
                            ],
                            "answerIndex": 1,
                            "explanation": "POST 把表單資料放在 HTTP 請求主體而非 URL，不會留存於瀏覽紀錄與伺服器 URL 日誌，配合 HTTPS 加密更安全。"
                    },
                    {
                            "title": "關卡 2：常見網絡服務連接埠（Port）",
                            "prompt": "學校防火牆要開放安全加密網頁（HTTPS）與網域名稱解析（DNS），應允許哪組標準連接埠？",
                            "options": [
                                    "Port 80 與 Port 21",
                                    "Port 443 與 Port 53",
                                    "Port 25 與 Port 110",
                                    "Port 22 與 Port 3306"
                            ],
                            "answerIndex": 1,
                            "explanation": "HTTPS 預設使用 Port 443，DNS 預設使用 Port 53（HTTP 為 80，FTP 為 21）。"
                    },
                    {
                            "title": "關卡 3：校園百部電腦自動配發 IP",
                            "prompt": "學校電腦室新增 40 部筆記簿電腦，網管不想逐部手動輸入 IP、子網遮罩與預設閘道，應部署哪項服務？",
                            "options": [
                                    "DHCP 伺服器",
                                    "SMTP 伺服器",
                                    "FTP 伺服器",
                                    "純靜態網頁伺服器"
                            ],
                            "answerIndex": 0,
                            "explanation": "DHCP（動態主機設定協定）會自動為連網裝置動態分配 IP 位址及網絡設定，避免 IP 衝突。"
                    },
                    {
                            "title": "關卡 4：代理伺服器（Proxy Server）功能",
                            "prompt": "學校在校園出口架設網頁代理伺服器，最主要的兩大好處是？",
                            "options": [
                                    "加快常用網頁載入（快取）並執行內容過濾／存取記錄",
                                    "取代所有電腦的 CPU",
                                    "自動把 HTTP 變成 SQL",
                                    "令無線訊號穿牆能力倍增"
                            ],
                            "answerIndex": 0,
                            "explanation": "代理伺服器可快取熱門靜態資源以節省對外頻寬，同時集中實行網站過濾與存取控管。"
                    }
            ]
    },
    "eb-2": {
            "type": "concept-match",
            "eyebrow": "互動配對遊戲 · 選修 B(b)",
            "title": "前後端腳本與網頁應用配對賽",
            "intro": "掌握選修部分 B(b) 中客戶端腳本、伺服器端腳本、表單驗證及狀態保存的正確分工。",
            "pairs": [
                    {
                            "id": "p1",
                            "left": "使用者尚未按提交，輸入框旁即提示「電郵格式不正確」",
                            "right": "客戶端腳本（JavaScript）驗證",
                            "explanation": "客戶端腳本於瀏覽器即時回饋，提升體驗並減少無效請求送往伺服器。"
                    },
                    {
                            "id": "p2",
                            "left": "防止惡意使用者關閉 JS 後直接偽造表單或注入 SQL 攻擊",
                            "right": "伺服器端驗證與參數化查詢",
                            "explanation": "客戶端驗證可被繞過，所有寫入數據庫的資料必須在伺服器端再次嚴格驗證。"
                    },
                    {
                            "id": "p3",
                            "left": "在伺服器端保存已登入使用者身份，避免敏感權限寫在瀏覽器",
                            "right": "會話（Session）",
                            "explanation": "Session 資料存放於伺服器，瀏覽器僅保存 Session ID Cookie，較直接把權限存於 Cookie 安全。"
                    },
                    {
                            "id": "p4",
                            "left": "在瀏覽器本機記住使用者的深淺色主題或語言偏好",
                            "right": "Cookie / Web Storage",
                            "explanation": "非敏感的個人化介面設定適合保存在瀏覽器端的 Cookie 或 localStorage。"
                    }
            ]
    },
    "ec-2": {
            "type": "sequence-lab",
            "eyebrow": "互動流程動畫遊戲 · 選修 C(b)",
            "title": "感應器與事件驅動實體裝置控制迴圈",
            "intro": "在智能溫室自動散熱風扇系統中，感應器、微控制器程式與馬達如何透過事件迴圈運作？請排序並播放動畫。",
            "steps": [
                    {
                            "id": "s1",
                            "label": "感應器量度物理環境",
                            "detail": "溫度與濕度感應器持續偵測溫室內的實際物理變化並輸出電壓訊號。"
                    },
                    {
                            "id": "s2",
                            "label": "數碼化讀取與數據平滑",
                            "detail": "微控制器透過輸入引腳（ADC/數位介面）讀取數值，必要時取多次平均以過濾雜訊。"
                    },
                    {
                            "id": "s3",
                            "label": "事件條件與演算法判斷",
                            "detail": "程式比較讀數與預設門檻（如溫度 > 30°C），決定是否觸發散熱事件及設定轉速（PWM）。"
                    },
                    {
                            "id": "s4",
                            "label": "驅動致動器與回饋顯示",
                            "detail": "透過輸出引腳啟動散熱馬達及點亮警示 LED，並持續監測直至溫度回落至安全區間。"
                    }
            ]
    },
    "cha-4": {
        type: "formula-detective",
        eyebrow: "Spreadsheet formula detective",
        title: "試算表公式偵探",
        intro: "逐關修正公式，系統會檢查函數、範圍、準則及絕對參照。每關最多 2 分。",
        missions: [
            {
                title: "第 1 關：條件計數",
                prompt: "計算 B2:B6 中不少於 50 的分數數目。以下公式錯用了 COUNT，請修正。",
                headers: ["學生", "分數"],
                rows: [["Amy", "72"], ["Ben", "48"], ["Chloe", "65"], ["David", "31"], ["Eva", "50"]],
                faulty: "=COUNT(B2:B6,\">=50\")",
                answer: "=COUNTIF(B2:B6,\">=50\")",
                acceptable: ["=COUNTIF(B2:B6,\">=50\")"],
                hint: "需要使用能同時接收 range 和 criteria 的條件函數。",
                explanation: "COUNT 只計算數值儲存格；COUNTIF 才會按「>=50」準則計數。"
            },
            {
                title: "第 2 關：複製公式",
                prompt: "G2 的公式為 =B2*$F$1。把它向下複製到 G3，應輸入甚麼公式？",
                headers: ["列", "B：數量", "F1：單價", "G：總額"],
                rows: [["2", "3", "12", "=B2*$F$1"], ["3", "5", "12", "？"]],
                faulty: "=B3*F2",
                answer: "=B3*$F$1",
                acceptable: ["=B3*$F$1"],
                hint: "數量要跟隨列號改變；單價所在的列與欄都必須鎖定。",
                explanation: "相對參照 B2 會變成 B3；絕對參照 $F$1 在複製時保持不變。"
            },
            {
                title: "第 3 關：條件平均",
                prompt: "B2:B6 是班別，C2:C6 是分數。計算 5A 班平均分，修正以下公式。",
                headers: ["學生", "班別", "分數"],
                rows: [["Amy", "5A", "72"], ["Ben", "5B", "68"], ["Chloe", "5A", "84"], ["David", "5B", "55"], ["Eva", "5A", "90"]],
                faulty: "=AVERAGE(B2:B6,\"5A\",C2:C6)",
                answer: "=AVERAGEIF(B2:B6,\"5A\",C2:C6)",
                acceptable: ["=AVERAGEIF(B2:B6,\"5A\",C2:C6)"],
                hint: "criteria range 是班別欄；average range 是分數欄。",
                explanation: "AVERAGEIF(range, criteria, average_range) 先在班別欄找 5A，再平均相應分數。"
            }
        ]
    },
    "chc-1": {
        type: "network-builder",
        eyebrow: "Build a school LAN",
        title: "校園網絡建構挑戰",
        intro: "把四件硬件放到正確位置，再按情境選擇傳輸媒介。可拖放，也可先點硬件再點位置。",
        scenario: "學校要把互聯網連線分配到有線電腦室及流動平板。每部桌面電腦亦要有連接網絡的介面。",
        devices: [
            { id: "router", label: "路由器", image: "assets/images/network/wifi-router.jpg", alt: "具有天線和網絡連接埠的路由器", note: "連接不同網絡並把校內 LAN 接到互聯網。" },
            { id: "switch", label: "交換器", image: "assets/images/network/network-switch.jpg", alt: "具有多個 Ethernet 連接埠的網絡交換器", note: "在同一 LAN 內連接多部有線裝置。" },
            { id: "wap", label: "無線接入點", image: "assets/images/network/wireless-access-point.jpg", alt: "安裝在室內的無線接入點", note: "讓無線裝置接入現有 LAN。" },
            { id: "nic", label: "網絡介面卡", image: "assets/images/network/network-interface-card.jpg", alt: "安裝在電腦內的網絡介面卡", note: "為個別電腦提供網絡連接介面。" }
        ],
        slots: [
            { id: "gateway", label: "互聯網與校內網絡之間", answer: "router", hint: "這裏要連接兩個不同網絡。" },
            { id: "lan-core", label: "電腦室有線連接中心", answer: "switch", hint: "這裏要連接同一 LAN 內多部電腦。" },
            { id: "wireless-zone", label: "平板電腦無線覆蓋區", answer: "wap", hint: "這件硬件把無線裝置接到有線 LAN。" },
            { id: "desktop", label: "每部桌面電腦內部", answer: "nic", hint: "電腦本身需要一個網絡介面。" }
        ],
        mediumChallenge: {
            prompt: "交換器與同一電腦室內的桌面電腦應優先使用哪種媒介？",
            options: ["UTP 雙絞線", "衛星", "地面微波"],
            answerIndex: 0,
            explanation: "UTP 適合建築物內短距離 Ethernet 連線，成本較低而且容易鋪設。"
        }
    },
    "chd-2": {
        type: "trace-debugger",
        eyebrow: "Trace before you debug",
        title: "程式追蹤與除錯偵探",
        intro: "先預測每次迭代後的 count，再根據追蹤結果找出算法為何漏計。",
        code: [
            "scores ← [62, 48, 75, 91]",
            "count ← 0",
            "FOR i FROM 0 TO LENGTH(scores) - 2",
            "    IF scores[i] >= 50 THEN",
            "        count ← count + 1",
            "    END IF",
            "END FOR",
            "OUTPUT count"
        ],
        trace: [
            { i: "0", value: "62", expectedCount: 1, note: "62 ≥ 50，所以 count 由 0 增至 1。" },
            { i: "1", value: "48", expectedCount: 1, note: "48 < 50，所以 count 保持 1。" },
            { i: "2", value: "75", expectedCount: 2, note: "75 ≥ 50，所以 count 由 1 增至 2。" }
        ],
        bugPrompt: "輸出為 2，但實際有三個分數不少於 50。錯誤在哪裏？",
        bugOptions: [
            "count 應初始化為 1",
            "迴圈上限 LENGTH(scores) - 2 漏掉最後一項",
            "比較運算子應由 >= 改成 >"
        ],
        bugAnswerIndex: 1,
        fix: "把迴圈上限改為 LENGTH(scores) - 1，讓索引 0、1、2、3 都被處理。",
        explanation: "長度為 4 的列表最後索引是 3。原來上限為 2，索引 3 的 91 從未被檢查。"
    },
    "ea-2": {
        type: "sql-missions",
        eyebrow: "Query missions",
        title: "SQL 任務模式",
        intro: "根據資料表和指定輸出完成查詢。系統逐段檢查 SELECT、FROM、條件、連接及排序。",
        schema: [
            "STUDENT(StudentID, StudentName, Class)",
            "RESULT(StudentID, Subject, Mark)"
        ],
        tables: [
            {
                title: "STUDENT",
                headers: ["StudentID", "StudentName", "Class"],
                rows: [["S01", "Amy", "5A"], ["S02", "Ben", "5B"], ["S03", "Chloe", "5A"]]
            },
            {
                title: "RESULT",
                headers: ["StudentID", "Subject", "Mark"],
                rows: [["S01", "ICT", "76"], ["S01", "Math", "80"], ["S02", "ICT", "65"], ["S03", "ICT", "90"]]
            }
        ],
        missions: [
            {
                title: "第 1 關：篩選與排序",
                prompt: "顯示 5A 班學生的 StudentName，並按姓名升序排列。",
                starter: "SELECT StudentName\nFROM STUDENT\nWHERE \nORDER BY ;",
                canonical: "SELECT StudentName\nFROM STUDENT\nWHERE Class = '5A'\nORDER BY StudentName;",
                requiredTokens: ["SELECT STUDENTNAME", "FROM STUDENT", "WHERE CLASS = '5A'", "ORDER BY STUDENTNAME"],
                hints: ["WHERE 要比較 Class 與文字值 '5A'。", "ORDER BY 應使用輸出的姓名欄。"],
                resultColumns: ["StudentName"],
                resultRows: [["Amy"], ["Chloe"]],
                explanation: "WHERE 先保留 5A 記錄，ORDER BY StudentName 再按姓名升序排列。"
            },
            {
                title: "第 2 關：連接兩個數據表",
                prompt: "顯示 ICT 分數不少於 75 的 StudentName 及 Mark，並按 Mark 由高至低排列。",
                starter: "SELECT STUDENT.StudentName, RESULT.Mark\nFROM STUDENT\nINNER JOIN RESULT ON \nWHERE \nORDER BY ;",
                canonical: "SELECT STUDENT.StudentName, RESULT.Mark\nFROM STUDENT\nINNER JOIN RESULT ON STUDENT.StudentID = RESULT.StudentID\nWHERE RESULT.Subject = 'ICT' AND RESULT.Mark >= 75\nORDER BY RESULT.Mark DESC;",
                requiredTokens: [
                    "SELECT STUDENT.STUDENTNAME, RESULT.MARK",
                    "FROM STUDENT",
                    "INNER JOIN RESULT",
                    "ON STUDENT.STUDENTID = RESULT.STUDENTID",
                    "WHERE RESULT.SUBJECT = 'ICT'",
                    "RESULT.MARK >= 75",
                    "ORDER BY RESULT.MARK DESC"
                ],
                hints: ["JOIN 條件要連接兩表共同的 StudentID。", "WHERE 同時限制 Subject 和 Mark。", "由高至低需要 DESC。"],
                resultColumns: ["StudentName", "Mark"],
                resultRows: [["Chloe", "90"], ["Amy", "76"]],
                explanation: "INNER JOIN 以 StudentID 合併學生與成績；WHERE 篩選科目及分數；DESC 由高至低排列。"
            }
        ],
        simulatorHref: "db_simulator.html"
    },
    "chb-1": {
        type: "cpu-cycle-race",
        eyebrow: "CPU machine-cycle race",
        title: "CPU 機器周期競速場",
        intro: "駕駛資料封包完成提取、解碼及執行。答對才能通過閘門；第一次答對每關 2 XP。",
        route: ["PC", "MAR", "記憶體", "MDR", "CIR", "控制器", "ALU"],
        rounds: [
            {
                title: "閘門 1 · 指令地址",
                prompt: "新周期開始。哪個暫存器保存下一條指令的地址？",
                options: ["Program Counter (PC)", "Memory Data Register (MDR)", "Accumulator (ACC)"],
                answerIndex: 0,
                explanation: "PC 保存下一條要提取的指令地址，地址會送到 MAR，再經地址匯流排到主記憶體。"
            },
            {
                title: "閘門 2 · 讀入指令",
                prompt: "主記憶體送回指令內容時，資料會先進入哪個暫存器？",
                options: ["MAR", "MDR", "PC"],
                answerIndex: 1,
                explanation: "MDR 暫存由記憶體讀入或準備寫回記憶體的資料／指令；其後指令送到 CIR。"
            },
            {
                title: "閘門 3 · 解碼",
                prompt: "CIR 已保存目前指令。哪個部件解釋操作碼並發出控制訊號？",
                options: ["控制器 (CU)", "ALU", "輔助儲存裝置"],
                answerIndex: 0,
                explanation: "控制器解碼指令並協調資料流；ALU 主要執行算術及邏輯運算。"
            },
            {
                title: "Boss 關 · 執行",
                prompt: "指令要求比較兩個分數。最適合由哪個部件完成？",
                options: ["ALU", "ROM", "輸入裝置"],
                answerIndex: 0,
                explanation: "大小比較屬邏輯運算，由 ALU 執行。完成後結果可存入暫存器或寫回記憶體。"
            }
        ]
    },
    "chc-5": {
        type: "cyber-defense",
        eyebrow: "Cyber defence waves",
        title: "校園網絡保衛戰",
        intro: "三波攻擊會逐步逼近。按攻擊方法選擇能直接降低風險的控制，守住系統健康值。",
        waves: [
            {
                name: "第 1 波 · 偽冒登入頁",
                threat: "職員收到仿冒雲端硬碟的電郵，連結要求重新輸入帳戶密碼。",
                options: [
                    "核實寄件者和網址、由書籤進入網站，並啟用多因素認證",
                    "增加電腦的 RAM 容量",
                    "每天把顯示器關閉一次"
                ],
                answerIndex: 0,
                explanation: "這是 phishing／社交工程。核實來源可避免提交密碼；MFA 可降低單一密碼外洩後被登入的風險。",
                impact: "帳戶被接管及資料外洩"
            },
            {
                name: "第 2 波 · 勒索軟件",
                threat: "一部未更新的電腦開啟惡意附件，校內共用檔案開始被加密。",
                options: [
                    "只把備份存於同一個共用磁碟",
                    "隔離感染電腦、修補系統，並由離線／不可改寫備份復原",
                    "把所有使用者提升為系統管理員"
                ],
                answerIndex: 1,
                explanation: "隔離可減少橫向擴散；更新修補漏洞；離線或不可改寫備份不會與共用檔案一起被加密。",
                impact: "檔案不可用及服務中斷"
            },
            {
                name: "Boss 波 · 公共 Wi-Fi",
                threat: "學生在未受信任的公共 Wi-Fi 登入學校平台，瀏覽器顯示證書警告。",
                options: [
                    "忽略警告，因為 HTTPS 一定安全",
                    "繼續登入，但把密碼縮短方便重試",
                    "停止登入、核對證書及網址；需要時改用受信任網絡或 VPN"
                ],
                answerIndex: 2,
                explanation: "證書警告可能表示不能確認伺服器身分或連線被攔截。先停止傳送敏感資料，再核對身分及使用受信任通道。",
                impact: "登入資料被攔截或連到冒充網站"
            }
        ]
    },
    "ec-1": {
        type: "algorithm-arena",
        eyebrow: "Algorithm arena",
        title: "演算法競技場",
        intro: "在搜尋及資料結構擂台逐回合預測結果。連續答對會累積 combo，但答錯後仍可按提示再試。",
        rounds: [
            {
                title: "Round 1 · Binary search",
                prompt: "已排序列表 [4, 9, 15, 21, 28, 34, 40]，以 binary search 尋找 28。第一次比較哪個值？",
                visual: ["4", "9", "15", "21", "28", "34", "40"],
                options: ["4", "21", "28"],
                answerIndex: 1,
                explanation: "7 個項目的中間索引是 3，因此先比較 21；28 較大，下一步只保留右半部。"
            },
            {
                title: "Round 2 · Linear search",
                prompt: "未排序列表 [18, 6, 31, 12, 25]，linear search 尋找 12，需要多少次比較？",
                visual: ["18", "6", "31", "12", "25"],
                options: ["2 次", "3 次", "4 次"],
                answerIndex: 2,
                explanation: "Linear search 由第一項逐一比較：18、6、31、12，所以第 4 次才找到。"
            },
            {
                title: "Round 3 · Stack combo",
                prompt: "空 stack 依次 PUSH A、PUSH B、PUSH C、POP。哪個項目被移除？",
                visual: ["A", "B", "C"],
                options: ["A", "B", "C"],
                answerIndex: 2,
                explanation: "Stack 採用 LIFO；最後加入的 C 位於頂部，因此最先被 POP。"
            },
            {
                title: "Boss Round · Queue",
                prompt: "空 queue 依次 ENQUEUE Amy、Ben、Chloe，再 DEQUEUE 一次。誰會先離開？",
                visual: ["Amy", "Ben", "Chloe"],
                options: ["Amy", "Ben", "Chloe"],
                answerIndex: 0,
                explanation: "Queue 採用 FIFO；Amy 最先加入，所以最先離開。"
            }
        ]
    }
};

Object.entries(lessonVisualAssignments).forEach(([pageId, assignment]) => {
    const page = learningData.pages[pageId];
    const asset = lessonVisualAssets[assignment.asset];
    if (!page || !asset) return;
    page.visual = { ...asset, title: assignment.title, caption: assignment.caption, points: assignment.points };
});

Object.entries(layeredLearningAssignments).forEach(([pageId, assignment]) => {
    const page = learningData.pages[pageId];
    const scenarioAsset = scenarioMediaAssets[assignment.asset];
    const examFocus = dseExamFocusAssignments[pageId];
    if (!page || !scenarioAsset) return;
    const conceptNames = page.concepts.slice(0, 3).map(concept => concept.label).join("、");
    page.layeredLearning = {
        scenario: { ...scenarioAsset, title: assignment.scenarioTitle, caption: assignment.scenario },
        microLesson: {
            title: `90 秒圖像微課：${assignment.scenarioTitle}`,
            steps: page.concepts.slice(0, 4).map((concept, index) => ({
                kicker: `畫面 ${index + 1}`,
                icon: concept.icon,
                title: concept.label,
                body: concept.detail
            }))
        },
        levels: [
            {
                id: "foundation",
                label: "基礎層",
                tag: "先穩固概念",
                duration: "約 10 分鐘",
                goal: `能用自己的文字解釋 ${conceptNames}，並辨認一個生活例子。`,
                task: `觀看圖像微課後，選出三個核心概念，各用一句話解釋，再為其中一個概念寫一個與「${assignment.scenarioTitle}」有關的例子。`,
                output: "60–100 字概念筆記或三張概念卡。",
                criteria: ["至少正確解釋兩個核心概念", "例子與本課題直接相關", "沒有把本頁常見誤解寫成結論"]
            },
            {
                id: "exam",
                label: "應試層",
                tag: "把概念變成分數",
                duration: "約 20 分鐘",
                goal: `使用本課必用字詞，按「${examFocus.answerPattern}」把知識寫成可逐點判讀的答案。`,
                task: `先完成本頁快速檢查及原創題，再核對這三類失分：${examFocus.lossPoints.join("；")}。最後按答題結構重寫一次。`,
                output: "一份標示題目證據、技術機制及情境結果的修訂答案，另圈出本課必用字詞。",
                criteria: [`準確使用至少兩個本課字詞：${examFocus.keyTerms.slice(0, 4).join("、")}`, "首句直接回應指令詞及題目對象", "答案包含技術機制、必要步驟或清楚因果"]
            },
            {
                id: "challenge",
                label: "挑戰層",
                tag: "整合真實情境",
                duration: "約 30 分鐘",
                goal: "把多個本課概念整合到一個設計、分析或評估任務。",
                task: assignment.challengeTask,
                output: assignment.challengeOutput,
                criteria: assignment.criteria
            }
        ]
    };
});

Object.entries(dseExamFocusAssignments).forEach(([pageId, focus]) => {
    const page = learningData.pages[pageId];
    if (page) page.dseFocus = focus;
});

Object.entries(lessonGameAssignments).forEach(([pageId, game]) => {
    const page = learningData.pages[pageId];
    if (page) page.game = game;
});

function freezeLearningData(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.values(value).forEach(freezeLearningData);
    return Object.freeze(value);
}

window.HKDSE_ICT_LEARNING = freezeLearningData(learningData);
