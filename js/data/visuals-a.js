/* 圖解（上）：流程、需求、設計。每個 VIS[key] 的 key 對應名詞辭典的名詞。 */

VIS['V-Model'] = {
  t: 'V 模型：左邊每份規格，都決定右邊怎麼驗收',
  body: H.tbl(['左翼（做）', '右翼（驗）', '右翼在問什麼？'], [
    ['① 規劃與目標', '⑨ 驗收測試', '我們做的是「對的東西」嗎？（成功指標達成了沒）'],
    ['② 需求塑模', '⑧ 系統測試／Eval', '整個系統符合需求嗎？夠快、夠安全嗎？'],
    ['③ 架構設計', '⑦ 整合測試', '模組接在一起、與外部系統的介面對嗎？'],
    ['④ 細部設計', '⑥ 單元測試', '每個類別、每個方法的邏輯對嗎？'],
    { c: ['⑤ 實作（V 的底部）', '—', '把設計變成程式；每一步都要通過上面的驗證'], cls: 'hl' }
  ]),
  read: ['由上往下是「越來越細」：目標 → 需求 → 架構 → 設計 → 程式。', '由下往上是「越來越大」：單元 → 整合 → 系統 → 驗收。', '同一列是一對：寫左邊的規格時，就要同時想好右邊怎麼測它。']
};

VIS['Waterfall'] = {
  t: '瀑布式 vs V 模型：測試什麼時候開始想？',
  body: H.cmp('瀑布式：測試放最後', H.flow([['需求', '寫完才下一關'], ['設計', ''], ['實作', ''], ['測試', '⚠ 這時才發現需求錯了', 'bad'], ['上線', '']]),
    'V 模型：每階段同步準備驗證', H.flow([['需求 ＋ 驗收條件', '當下就寫'], ['設計 ＋ 整合測試計畫', '當下就寫'], ['實作 ＋ 單元測試', '一起做'], ['逐層往上驗證', '錯誤早被抓到', 'good']])),
  read: ['左邊：錯誤要到最後一關才會被發現，這時要改的東西已經堆了一整座山。', '右邊：驗證方式在「設計當下」就決定好，所以每一關都有明確的過關標準。']
};

VIS['Verification vs Validation'] = {
  t: '做對了 vs 做對的東西：一杯飲料的例子',
  body: H.tbl(['情境', 'Verification（對規格）', 'Validation（對真實需求）'], [
    ['客人點「無糖綠茶」，你做出無糖綠茶', '✓ 通過', '？還要看客人是否真的想要'],
    ['客人其實想要「不會胖的飲料」，喝完覺得太苦', '✓ 仍然通過（規格就是無糖綠茶）', '✗ 失敗：這不是他要的'],
    ['系統所有測試全綠，上線後沒人用', '✓ 全綠', '✗ 失敗：做了沒人要的功能']
  ]),
  read: ['Verification 的標準是「規格」，Validation 的標準是「真實使用者與目標」。', '第 6、7、8 階段偏 Verification；第 9 階段（驗收與線上監控）才真正做 Validation。']
};

VIS['Stakeholder'] = {
  t: '利害關係人地圖：好食連鎖的例子',
  body: H.tbl(['角色', '想要什麼', '擔心什麼', '影響力'], [
    ['顧客', '點餐快、不出錯', '被亂收費、過敏原資訊錯', '高（決定生意）'],
    ['店員', '少一點重複工作', '被 AI 取代、要處理 AI 的錯', '中（天天使用）'],
    ['店長', '尖峰不爆單、看得到報表', '系統當機影響營業額', '高'],
    ['總部資訊部', '好維護、可擴充', '供應商綁死、技術債', '高'],
    ['法務／資安', '個資合規、可稽核', 'Prompt Injection、個資外洩', '高（可否決上線）'],
    ['付款商', '正確串接', '被亂呼叫、金額單位錯', '低']
  ]),
  read: ['只訪問老闆，會漏掉「店員」與「法務」這兩列的需求。', '「擔心什麼」那一欄，往往就是日後的風險清單與非功能需求。']
};

VIS['Actor'] = {
  t: 'Actor 不一定是人：三種角色',
  body: H.tbl(['類型', '好食連鎖的例子', '特色'], [
    ['主要 Actor（想達成目標的人）', '顧客、店員、店長', '他們的「目標」就是 Use Case'],
    ['次要 Actor（協助完成的人）', '外送員、客服', '系統為他們提供資訊'],
    ['外部系統 Actor', 'LINE Pay、外送平台、LLM 服務', '也是「Actor」，需要介面契約']
  ]),
  read: ['Actor 是「角色」不是「某個人」：店長有時也會當顧客點餐。', '外部系統一旦被畫成 Actor，就知道它是一條「介面邊界」，需要整合測試。']
};

VIS['Use Case'] = {
  t: '一份完整的 Use Case 長什麼樣子？',
  body: H.tbl(['欄位', 'UC1：顧客下單'], [
    ['Actor', '顧客（主要）；LINE Pay（外部系統）'],
    ['目標', '用最少步驟買到想要的餐點'],
    ['前置條件', '菜單已載入；顧客已進入點餐畫面'],
    ['主要流程', '1. 顧客選擇品項與數量<br>2. 系統確認品項存在且有庫存<br>3. 系統計算金額（含折扣）並顯示明細<br>4. 顧客確認<br>5. 系統建立訂單並通知店員'],
    ['例外流程', '2a 品項不存在 → 提示並推薦<br>2b 缺貨 → 改選<br>4a 顧客取消 → 清空<br>4b 3 分鐘未確認 → 保留購物車'],
    ['後置條件', '訂單成立、狀態為「待核准」；庫存暫扣'],
    ['對應測試', '系統測試 ST-1.1 ～ ST-1.6（每個流程各一）']
  ]),
  read: ['只寫「主要流程」是最大的陷阱；真正的 Bug 在「例外流程」那一格。', '最後一列是 V 模型的精髓：每個流程在寫的同時，就決定了它的系統測試案例編號。']
};

VIS['User Story'] = {
  t: '一張 User Story 卡片',
  body: H.card('US-12：預點午餐', `<p><b>身為</b>上班族，<br><b>我想要</b>在手機預點午餐並指定取餐時間，<br><b>好讓</b>我中午不用排隊 15 分鐘。</p>`, 'story') +
    H.card('驗收條件（Acceptance Criteria）', H.list(['Given 現在 11:00，When 我預約 12:10 取餐，Then 系統顯示「預計 12:10 可取餐」', 'Given 12:10 已滿單，When 我預約，Then 系統建議最近的可取餐時段', 'Given 我已付款，When 超過取餐時間 30 分鐘，Then 餐點保留並通知我'])),
  read: ['上半部說「誰、要什麼、為什麼」；下半部說「做到什麼程度才算完成」。', '每一條驗收條件都能直接變成一個自動化測試。']
};

VIS['Acceptance Criteria'] = {
  t: 'Given-When-Then：同一份文字 = 需求 = 測試',
  body: H.tbl(['Given（前提）', 'When（動作）', 'Then（結果）'], [
    ['購物車 999 元', '結帳', '應付 999 元'],
    ['購物車 1000 元', '結帳', '應付 900 元（滿千送百）'],
    ['購物車 1000 元 ＋ 會員日 9 折', '結帳', '依規則：先滿千送百再 9 折 = 810 元'],
    ['購物車為空', '結帳', '顯示「請先選擇餐點」，不建立訂單']
  ]) + H.code(`def test_threshold_discount():
    cart = Cart(total=1000)            # Given
    price = checkout(cart)             # When
    assert price == 900                # Then`, '↑ 表格的第 2 列，幾乎原封不動變成測試程式。'),
  read: ['表格每一列就是一個測試案例，沒有歧義。', '第 3 列暴露了一個規格問題：兩個折扣的順序要先講清楚，這就是寫驗收條件的價值。']
};

VIS['Functional vs NFR'] = {
  t: '功能需求 vs 非功能需求：把「形容詞」變成「數字」',
  body: H.tbl(['類型', '含糊的說法', '可驗收的說法'], [
    ['功能', '要能點餐', '顧客可選品項、數量，並看到含折扣的明細後確認下單'],
    ['效能', '要很快', '95% 的下單請求在 2 秒內回應（100 人同時使用）'],
    ['可用性', '不要常當機', '每月可用率 ≥ 99.5%（約每月停機 ≤ 3.6 小時）'],
    ['安全', '要安全', '所有付款資料不落地；Prompt Injection 攻擊題 100% 被擋'],
    ['可維護', '要好改', '新增一種折扣只需新增 1 個檔案、不改既有程式'],
    ['易用', '要好用', '首次使用者 90% 能在 60 秒內完成一次點餐']
  ]),
  read: ['右欄全部都有數字或條件，所以能在第 8 階段被「驗收」。', '非功能需求常常決定架構（例如 99.5% 可用率就需要備援與退路）。']
};

VIS['Domain Model'] = {
  t: 'Domain Model：點餐領域的概念地圖',
  body: S.open(360, 250) +
    S.box(10, 10, 100, 40, ['Customer', '顧客'], 'amber') + S.box(130, 10, 100, 40, ['Order', '訂單'], 'blue') + S.box(250, 10, 100, 40, ['Payment', '付款'], 'green') +
    S.arr(110, 30, 130, 30, '') + S.txt(120, 22, '下', 'lb') + S.arr(230, 30, 250, 30, '') +
    S.box(130, 100, 100, 40, ['OrderLine', '訂單明細'], 'blue') + S.arr(180, 50, 180, 100, '1 對多', { lx: 205, ly: 80, anchor: 'start' }) +
    S.box(130, 180, 100, 40, ['MenuItem', '菜單品項'], 'indigo') + S.arr(180, 140, 180, 180, '指向', { lx: 188, ly: 164, anchor: 'start' }) +
    S.box(10, 180, 90, 40, ['Single', '單品'], 'indigo') + S.box(260, 180, 90, 40, ['Combo', '套餐'], 'indigo') +
    S.arr(100, 200, 130, 200, '', { dash: true }) + S.arr(260, 200, 230, 200, '', { dash: true }) +
    `<path d="M305 180 C305 150 235 150 235 195" class="ln dash" fill="none" marker-end="url(#ah)"/>` + S.txt(318, 160, '套餐內可再含套餐', 'lb', 'middle') + S.end,
  read: ['每個方塊是一個「業務名詞」，連線是它們的關係；這裡沒有資料庫欄位、也沒有 Controller。', '「Combo 套餐」指回 MenuItem（弧線）：套餐裡面可以再有套餐，這是第 4 階段 Composite 模式的來源。', '每個名詞都要登記進詞彙表，全隊與 AI 用同一個字。']
};

VIS['Iteration'] = {
  t: 'Use Case–Iteration 矩陣：先做什麼、後做什麼',
  body: H.tbl(['Use Case', '價值', '風險', '迭代 1', '迭代 2', '迭代 3'], [
    ['UC1 顧客下單', '高', '中', '● 主流程', '● 例外流程', ''],
    ['UC5 付款', '高', '高（外部串接）', '● Fake 付款', '● 真實 LINE Pay', ''],
    ['UC3 折扣活動', '中', '低', '', '● 滿千送百', '● 會員日'],
    ['UC2 核准／取消', '中', '中', '', '● 核准', '● 取消回補'],
    ['UC4 套餐', '低', '中', '', '', '● 巢狀套餐'],
    ['AI 助理', '高', '高（機率性）', '○ 先做 Eval 題庫', '● 接上護欄', '● 上線與監控']
  ]),
  read: ['先做「價值高」且「風險高」的，風險越早暴露越便宜（付款與 AI 都排在最前面）。', '每個迭代結束都能交出一個可驗收的版本，而不是最後才一次驗收。']
};

VIS['Traceability'] = {
  t: '需求追溯矩陣：從目標一路追到測試',
  body: H.tbl(['商業目標', 'Use Case', '設計元件', '測試案例'], [
    ['G1 等待 < 5 分鐘', 'UC1 下單', 'OrderController、AIAssistant', 'ST-1.1、PERF-1、AT-1'],
    ['G2 錯誤率 < 1%', 'UC1 下單、UC2 核准', 'MenuValidator、Order', 'UT-3.x、EVAL-正常題'],
    ['G3 放棄率 < 3%', 'UC1、UC5', 'Fallback、PaymentAdapter', 'IT-5.1、ST-5.2、AT-3'],
    ['R1 過敏原不誤答', 'UC6 詢問', 'RiskClassifier、HITL', 'EVAL-高風險題（100%）']
  ]),
  read: ['由左往右：這個目標靠哪個 Use Case、哪個元件、哪些測試來驗證。', '由右往左：這個測試在保護哪個目標？如果一個測試找不到對應目標，它可能是多餘的。', '需求變更時，沿著這一列就知道要連帶更新什麼。']
};

VIS['Shift-Left'] = {
  t: '左移：把驗證活動往前移',
  body: H.tbl(['活動', '規劃', '需求', '設計', '實作', '測試', '上線'], [
    ['傳統：寫驗收條件', '', '', '', '', '●', ''],
    ['傳統：寫測試', '', '', '', '', '●', ''],
    ['傳統：找出錯誤', '', '', '', '', '●', '●'],
    { c: ['左移：寫驗收條件', '●', '●', '', '', '', ''], cls: 'hl' },
    { c: ['左移：寫測試（TDD）', '', '', '●', '●', '', ''], cls: 'hl' },
    { c: ['左移：自動化檢查（CI）', '', '', '', '●', '●', ''], cls: 'hl' }
  ], { cls: 'center' }),
  read: ['傳統做法的「●」都擠在右邊，錯誤很晚才被看到。', '左移後，驗收條件在規劃／需求時就寫、測試在設計與實作時就寫，錯誤在幾分鐘內被抓。']
};

VIS['Shift-Right'] = {
  t: '右移：上線不是結束，是下一輪的開始',
  body: H.loop([['上線（Canary 5%）', '只給少數人用'], ['監控 SLO', '成功率、延遲、確認率', 'blue'], ['抽查線上對話', '每週抽 50 筆', 'blue'], ['發現壞案例', '例：方言被誤判', 'bad'], ['加入 Eval 題庫', '去識別化後', 'good'], ['修正並回歸測試', '下次上線前就擋下', 'good']]),
  read: ['每一次線上出錯，都會變成題庫裡永久的一題。', '這個迴圈就是 CMMI 第 4→5 級：量化管理＋持續最佳化。']
};

VIS['CMMI'] = {
  t: 'CMMI 五級：從救火到持續進化',
  body: H.tbl(['級別', '像什麼', '特徵', 'AI 時代的做法'], [
    ['L1 混亂', '路邊攤', '靠老闆手感與英雄救火', 'AI 讓一人像軍隊，但沒有流程'],
    ['L2 可重複', '固定班底', '同樣的專案能做出類似結果', 'AI 協助產計畫；人承諾與驗收'],
    ['L3 已定義', '連鎖 SOP', '全公司有統一流程文件', '規則寫進 AGENTS.md 與 CI'],
    ['L4 量化管理', 'POS 數據管理', '用指標管理品質', 'Git／CI 自動收指標；人解讀異常'],
    ['L5 持續最佳化', '數據驅動進化', '犯錯就修流程', '錯誤直接轉成新規則']
  ]),
  read: ['級別越高不是文件越多，而是「行為真的被流程與數據約束」。', '小心「成熟度劇場」：文件寫到 L4，實際行為還在 L1。']
};

VIS['Practitioner'] = {
  t: '技能階梯：什麼才算「真的會」？',
  body: H.tbl(['等級', '定義', '證據長什麼樣'], [
    ['Learner 學習者', '看過、聽過、能照步驟做', '看 AI 示範、跟著教學做出一次'],
    { c: ['Practitioner 實踐者', '<b>不靠別人，親手獨立做對一次</b>', '自己部署含測試與 CI 的系統，並通過驗收'], cls: 'hl' },
    ['Coach 教練', '能教別人、能判斷別人做得對不對', '能審查他人（與 AI）的設計並說出理由']
  ]),
  read: ['AI 直接給你答案，看起來像 Practitioner，其實還停在 Learner。', '跳過 Practitioner 的人，審查 AI 時會「看起來都對」，因為他不知道哪裡可能錯。']
};

VIS['ADR'] = {
  t: '一份真實的 ADR（架構決策紀錄）',
  body: `<div class="doc"><h6>ADR-001：付款與 AI 供應商一律透過 Port 接入</h6>
    <p><b>狀態：</b>已採用（2026-03-02）</p>
    <p><b>背景（Context）：</b>預計一年內會更換付款商與 LLM 供應商；法務要求付款資料不得進入 AI 流程。</p>
    <p><b>決策（Decision）：</b>採用六角架構。核心定義 PaymentPort、LLMPort；外部服務各自實作 Adapter。</p>
    <p><b>替代方案：</b>① 三層＋Repository（較簡單，但換供應商要改 Service）② 直接呼叫 SDK（最快，但被綁死）。</p>
    <p><b>後果（Consequences）：</b>＋換供應商只需新增 Adapter　＋核心可用 Fake 測試　－初期類別數增加約 8 個　－需要團隊理解 Port/Adapter。</p></div>`,
  read: ['看「替代方案」那一行：它記錄了「當初為什麼沒選別的」，這是程式碼本身看不出來的資訊。', '要改變決策時，不改這份文件，而是新增 ADR-014「取代 ADR-001」，保留歷史。']
};

VIS['Hexagonal'] = {
  t: '六角架構：核心在中間，外面全是可抽換的插頭',
  body: S.open(360, 330) +
    `<polygon points="180,70 262,115 262,205 180,250 98,205 98,115" class="n n-indigo"/>` + S.txt(180, 150, '核心 Core', 'tb') + S.txt(180, 170, '訂單規則・折扣・驗證', 'ts') + S.txt(180, 188, '不 import 任何框架', 'ts') +
    S.box(120, 8, 120, 34, ['REST API', '（入口）'], 'amber') + S.arr(180, 42, 180, 70, 'Input Port', { lx: 190, ly: 60, anchor: 'start' }) +
    S.box(8, 94, 76, 34, ['AI 助理', '（入口）'], 'amber') + S.arr(84, 111, 98, 130, '') +
    S.box(276, 94, 76, 34, ['手機 App', '（入口）'], 'amber') + S.arr(276, 111, 262, 130, '') +
    S.box(8, 190, 80, 40, ['MySQL', 'Adapter'], 'green') + S.arr(98, 205, 88, 210, '', { noHead: false }) +
    S.box(272, 190, 80, 40, ['LINE Pay', 'Adapter'], 'green') + S.arr(262, 205, 272, 210, '') +
    S.box(120, 280, 120, 38, ['LLM Adapter', 'OpenAI／Fake'], 'green') + S.arr(180, 250, 180, 280, 'Output Port', { lx: 190, ly: 270, anchor: 'start' }) + S.end,
  read: ['橘色是「誰來呼叫核心」（入口），綠色是「核心需要外部做什麼」（出口）。', '所有箭頭都指向核心：核心不知道外面是誰，只知道「插座」的規格（Port）。', '換成 PostgreSQL 或另一家付款商，只要新增一個綠色方塊，核心一行都不用改。']
};

VIS['Layered Architecture'] = {
  t: '分層架構：上層只能呼叫下一層',
  body: H.flow([['畫面層 Presentation', '按鈕、表單、API Controller', 'blue'], ['業務層 Service', '訂單規則、折扣、驗證', 'indigo'], ['資料層 Repository', 'SQL、ORM、檔案', 'good'], ['資料庫', 'MySQL', '']]) +
    H.note('❌ 違規：畫面層直接寫 SQL（跳過兩層）→ 換資料庫時，每個畫面都要改。'),
  read: ['箭頭只往下：越下層越穩定、越不該知道上層的事。', '單純分層仍有缺點：業務層會「依賴」資料層的具體實作，所以六角架構再把它反轉成介面。']
};

VIS['Coupling & Cohesion'] = {
  t: '高內聚低耦合：同樣功能，兩種切法',
  body: H.cmp('低內聚（什麼都管）', H.code(`class OrderManager:
    def render_page(self): ...
    def calc_price(self): ...
    def save_to_mysql(self): ...
    def send_line_pay(self): ...
    def send_email(self): ...`), '高內聚（各司其職）', H.code(`class OrderView:      render()
class PriceCalc:      calc()
class OrderRepo:      save()
class PayAdapter:     pay()
class Notifier:       send()`)) + H.tbl(['', '低耦合', '高耦合'], [['換付款商', '只改 PayAdapter', '要翻遍 OrderManager'], ['單獨測試算價', '直接測 PriceCalc', '要先準備資料庫與信箱']]),
  read: ['內聚看「一個類別內部」是不是只做一件事；耦合看「類別之間」是不是互相牽扯。', '判斷口訣：想改某個東西時，需要打開幾個檔案？越少越好。']
};

VIS['SOLID'] = {
  t: 'SOLID 五原則：各用一句話＋一個例子',
  body: H.tbl(['原則', '一句話', '壞例子 → 好例子'], [
    ['S 單一職責', '一個類別只有一個被改的理由', 'Order 又算錢又寄信 → 拆出 Notifier'],
    ['O 開放封閉', '加功能靠新增，不靠修改', 'if-else 折扣 → Strategy 類別'],
    ['L 里氏替換', '子類別要能完全取代父類別', 'FakeGateway 行為要與真的一致'],
    ['I 介面隔離', '別強迫別人實作用不到的方法', '一個巨大的 IService → 拆成小介面'],
    ['D 依賴反轉', '高層與低層都依賴「介面」', 'Service 依賴 PaymentPort，而非 LinePaySDK']
  ]),
  read: ['最常用到的是 O 與 D：它們直接導出 Strategy、Adapter、六角架構。', '不用背，遇到「改一處壞十處」時，回來找對應的那一條。']
};

VIS['API'] = {
  t: '一次真實的 API 往返',
  body: H.code(`POST /api/orders          ← 請求（Request）
Content-Type: application/json

{ "items": [ { "code": "TM001", "qty": 2 } ] }

──────────────────────────────

200 OK                      ← 回應（Response）
{ "order_id": "A1024",
  "total": 120,
  "status": "PENDING_APPROVAL" }

400 Bad Request             ← 錯誤也是契約的一部分
{ "error": "ITEM_NOT_FOUND", "code": "XX999" }`),
  read: ['API 就是「雙方約定的格式」：路徑、欄位、型別、錯誤碼。', '整合測試與契約測試，驗證的就是這份約定有沒有被遵守。']
};

VIS['UML'] = {
  t: '常用 UML 圖：什麼時候畫哪一張？',
  body: H.tbl(['圖', '回答的問題', '用在哪個階段'], [
    ['使用案例圖 Use Case Diagram', '誰會用系統做什麼？', '② 需求'],
    ['類別圖（概念）', '有哪些名詞？彼此什麼關係？', '② 需求（Domain Model）'],
    ['循序圖 Sequence', '一次操作中，誰依序呼叫誰？', '④ 設計（OIM）'],
    ['類別圖（設計 DCD）', '每個類別有哪些欄位與方法？', '④ 設計'],
    ['狀態圖 State', '訂單有哪些狀態？怎麼轉換？', '② ～ ④'],
    ['活動圖 Activity', '流程與分支長怎樣？', '② 需求']
  ]),
  read: ['不用每張都畫；只畫「最能溝通關鍵決策」的那幾張。', 'AI 時代：請 AI 重構後「反畫循序圖」，你看圖就能審查責任分配。']
};

VIS['OIM'] = {
  t: 'OIM／循序圖：UC1「顧客下單」',
  body: S.seq(['顧客', 'Controller', 'Order', 'Repository'], [[0, 1, '下單'], [1, 2, '加入明細'], [2, 2 + 0, ''], [1, 2, '算總額'], [2, 1, '總額', true], [1, 3, '儲存訂單'], [1, 0, '訂單成立', true]].filter(m => m[2] !== '')),
  read: ['時間由上往下；實線是呼叫，虛線是回傳。', '第 3、4 步：「算總額」由 Order 自己負責（資料最齊的人算，這就是 Expert 原則）。', '如果 Controller 的箭頭多到爆，代表它知道太多——這就是 God Class 的警訊。']
};
VIS['Sequence Diagram'] = VIS['OIM'];

VIS['DCD'] = {
  t: 'DCD 設計類別圖：從循序圖推導出來的施工圖',
  body: S.open(360, 312) +
    S.cls(10, 10, 160, 'OrderController', [], ['+placeOrder(cart): Order'], 'amber') +
    S.cls(200, 10, 150, 'Order', ['-lines: List', '-status: Status'], ['+subtotal(): int', '+addLine(item,qty)'], 'blue') +
    S.cls(200, 140, 150, 'OrderLine', ['-qty: int', '-item: MenuItem'], ['+lineTotal(): int'], 'blue') +
    S.cls(200, 235, 150, 'MenuItem', ['-code: str', '-price: int'], [], 'indigo').replace(/<\/?$/, '') +
    S.cls(10, 120, 160, 'OrderRepository', [], ['+save(order)', '+find(id): Order'], 'green') +
    S.arr(170, 30, 200, 30, '建立') + S.arr(90, 56, 90, 120, '儲存', { lx: 96, ly: 92, anchor: 'start' }) + S.arr(275, 80, 275, 140, '1..*', { lx: 283, ly: 115, anchor: 'start' }) + S.end,
  read: ['比 Domain Model 多了：Controller、Repository，以及每個欄位的型別、每個方法的簽章。', '只畫「循序圖裡出現過」的類別，不是把所有名詞都畫進來。', '這張圖可以直接交給 AI：「請照這張圖實作，不要新增圖上沒有的類別。」']
};

VIS['BCE'] = {
  t: 'BCE：三種角色，三個房間',
  body: H.tbl(['', 'Boundary 邊界', 'Control 控制', 'Entity 實體'], [
    ['像什麼', '點餐機畫面', '店長協調出餐', '菜單本、訂單本'],
    ['負責', '顯示、收輸入', '一個 Use Case 的流程', '資料與自己的規則'],
    ['範例', 'OrderPage、AppScreen', 'PlaceOrderControl', 'Order、MenuItem'],
    ['不該做', '算錢、寫 SQL', '畫畫面、算細節', '知道有哪些畫面']
  ]) + H.note('新增「手機 App」入口：只要新增一個 Boundary，接上同一個 PlaceOrderControl，流程不用複製。'),
  read: ['BCE 解決的是「畫面、流程、資料全混在一個檔案」的問題。', '一個 Use Case 一個 Control，是它的重要習慣。']
};

VIS['GRASP'] = {
  t: 'GRASP：這件事該叫誰做？',
  body: H.tbl(['問題', '原則', '好食連鎖的答案'], [
    ['誰來算訂單小計？', 'Information Expert（資訊專家）', 'Order——它手上有所有明細'],
    ['誰來接收「下單」這個請求？', 'Controller（控制器）', 'PlaceOrderControl（不是畫面）'],
    ['誰來建立 OrderLine？', 'Creator（建立者）', 'Order——它包含並使用 OrderLine']
  ]),
  read: ['口訣：資料在誰手上，就讓誰負責相關的計算。', '用它來檢查循序圖：如果有人在「算別人的資料」，責任可能分錯了。']
};

VIS['Repository'] = {
  t: 'Repository：把 SQL 收進一個地方',
  body: H.cmp('重構前：SQL 散落各處', H.diff(`- def place_order(cart):
-     db.execute("INSERT INTO orders ...")
- def cancel_order(id):
-     db.execute("UPDATE orders SET ...")
- def report():
-     db.execute("SELECT ... FROM orders")`), '重構後：集中在 Repository', H.diff(`+ class OrderRepository:
+     def save(self, order): ...
+     def find(self, id): ...
+     def find_today(self): ...
+
+ def place_order(cart, repo):
+     repo.save(Order(cart))`)),
  read: ['左邊換資料庫要改 3 個地方（而且你可能漏掉第 4 個）；右邊只改 OrderRepository 一個檔案。', '測試時，把 repo 換成 FakeRepository（存在記憶體），根本不用連資料庫。']
};

VIS['Strategy'] = {
  t: 'Strategy：一個介面，多個可抽換的規則',
  body: S.open(360, 210) +
    S.box(110, 8, 140, 40, ['«interface»', 'Discount.apply()'], 'indigo') +
    S.box(8, 120, 100, 40, ['NoDiscount', '預設：不折'], 'blue') + S.box(130, 120, 100, 40, ['ThousandOff', '滿千送百'], 'blue') + S.box(252, 120, 100, 40, ['MemberDay', '會員日 9 折（新）'], 'green') +
    S.arr(58, 120, 150, 48, '', { dash: true }) + S.arr(180, 120, 180, 48, '', { dash: true }) + S.arr(302, 120, 210, 48, '', { dash: true }) +
    S.box(110, 170, 140, 32, ['Order（只認介面）'], 'amber') + S.arr(180, 170, 180, 160, '', { noHead: true }) + S.end +
    H.code(`class Discount(Protocol):
    def apply(self, total, order): ...

DISCOUNTS = {"none": NoDiscount(), "k100": ThousandOff(),
             "member": MemberDay()}     # ← 新增這一行
total = DISCOUNTS[order.promo].apply(total, order)`),
  read: ['Order 只認「Discount 介面」，不知道有幾種折扣。', '新增會員日＝新增綠色方塊＋註冊一行，其他方塊與 Order 一行都不用改（OCP）。', 'NoDiscount 是「什麼都不做的折扣」，取代到處的 if promo is None。']
};

VIS['Adapter'] = {
  t: 'Adapter：把五花八門的外部格式，翻譯成內部統一格式',
  body: H.tbl(['', '你的系統（統一介面）', 'LINE Pay 要的', '信用卡商要的'], [
    ['方法名', 'pay(amount, order_id)', 'POST /request', 'charge()'],
    ['金額欄位', 'amount（元）', 'amount（<b>分</b>）', 'total_cents（分）'],
    ['訂單編號', 'order_id', 'orderId', 'ref_no'],
    ['回傳', '成功／失敗（bool）', '{returnCode:"0000"}', '{status:"approved"}']
  ]) + H.code(`class LinePayAdapter:
    def pay(self, amount, order_id):          # 內部統一介面
        r = sdk.request(amount=amount * 100,  # 元 → 分
                        orderId=order_id)
        return r["returnCode"] == "0000"      # 轉成 bool`, 'Adapter 內做「翻譯」：單位、欄位名、回傳格式。'),
  read: ['第 2 列就是第 7 階段整合測試會抓到的陷阱：單位不同。', '核心永遠只呼叫 pay(amount, order_id)，不知道對方是誰；測試時換成 FakeGateway。']
};

VIS['Factory'] = {
  t: 'Factory＋註冊表：用名字取得物件，不再寫 if 鏈',
  body: H.cmp('if 鏈工廠（每次都要改）', H.diff(`- def gateway_for(name):
-     if name == "linepay": return LinePay()
-     elif name == "card":  return Card()
-     elif name == "jkopay": ...   # ← 又要改`), '註冊表工廠（只要註冊）', H.diff(`+ GATEWAYS = {}
+ def register(name, maker): GATEWAYS[name] = maker
+ def gateway_for(name): return GATEWAYS[name]()
+
+ register("linepay", LinePay)
+ register("card", Card)
+ register("jkopay", JkoPay)   # ← 新增只多一行`)),
  read: ['左邊每新增一家付款商都要打開工廠函式修改；右邊工廠本身永遠不用動。', '呼叫端只需 gateway_for("linepay")，完全不知道背後是哪個類別。']
};

VIS['Command'] = {
  t: 'Command：把「動作」變成可排隊、可核准、可復原的物件',
  body: H.flow([['建立 Command', 'PlaceOrder(cart)'], ['submit() → 放進佇列', '狀態：待核准', 'blue'], ['人類 approve()', 'HITL：店長／顧客確認', 'good'], ['execute()', '真正扣款、下單', 'good'], ['（需要時）undo()', '取消並回補庫存', 'bad']]) +
    H.code(`class PlaceOrder:
    def execute(self): self.order = repo.save(...)
    def undo(self):    repo.cancel(self.order); stock.restore(...)

queue.submit(PlaceOrder(cart))   # AI 只能到這一步
queue.approve(cmd_id)            # 人點頭後才 execute()`),
  read: ['AI 助理只能「提交」命令，不能直接執行——這就是把 HITL 做進架構。', '因為每個動作都是物件，所以天然支援稽核紀錄、重試與復原。']
};

VIS['Composite'] = {
  t: 'Composite：套餐裡可以再有套餐，卻只需要一行 price()',
  body: H.tree(`超值組合 (Combo)            price() = 子項合計 − 20
├── 雞腿便當 (Single)        110
├── 飲料套餐 (Combo)         price() = 子項合計 − 10
│   ├── 珍奶 (Single)         60
│   └── 紅茶 (Single)         35
└── 小點 (Single)             50

price(超值組合) = 110 + (60+35−10) + 50 − 20 = 225`) + H.code(`class Single:  price() -> self.p
class Combo:   price() -> sum(c.price() for c in self.children) - self.off`),
  read: ['單品與套餐都有 price()，呼叫端不必分辨它是哪一種。', '不管套餐包幾層，計算都是遞迴自動完成；沒有巢狀 if 與多層 for。']
};

VIS['Bridge'] = {
  t: 'Bridge：兩個會獨立變化的維度，不要用繼承硬乘',
  body: H.cmp('用繼承：2×3 = 6 個類別', H.list(['OrderAssistantOpenAI', 'OrderAssistantGemini', 'OrderAssistantFake', 'CourseAssistantOpenAI', 'CourseAssistantGemini', 'CourseAssistantFake', '<b>再加一家供應商 → 多 2 個</b>']),
    'Bridge：2＋3 = 5 個類別', H.list(['Assistant（抽象）：OrderAssistant、CourseAssistant', 'LLMProvider（實作）：OpenAI、Gemini、Fake', 'Assistant 持有一個 provider', '<b>再加一家供應商 → 只多 1 個</b>'])),
  read: ['有兩個「會各自變」的方向時，才需要 Bridge。', '測試時把 provider 換成 Fake，所有助理流程都能不連網測試。']
};

VIS['Template Method'] = {
  t: 'Template Method：父類別寫好固定骨架，子類別只填空格',
  body: H.code(`class Assistant:
    MAX_STEPS = 5                       # 共用規則：寫死在父類別
    def handle(self, user_msg):         # ← 骨架，不允許覆寫
        ctx = self.build_context(user_msg)      # 空格 ①
        for _ in range(self.MAX_STEPS):
            action = self.act(ctx)              # 空格 ②
            if self.is_done(action): break
        return self.finish(action)

class OrderAssistant(Assistant):
    def build_context(self, msg): ...   # 只填空格
    def act(self, ctx): ...`),
  read: ['步數上限、安全檢查這類「不能漏」的邏輯放在骨架裡，每個子類別自動擁有。', '子類別只能改 build_context 與 act，無法偷偷拿掉步數上限。']
};

VIS['OCP'] = {
  t: 'OCP：新增功能時，改了幾個既有檔案？',
  body: H.tbl(['做法', '新增「會員日 9 折」要…', '風險'], [
    ['if-else 版', '修改 pricing.py（既有）', '可能改壞「滿千送百」'],
    ['Strategy 版', '新增 member_day.py ＋註冊 1 行', '舊折扣一行不動，舊測試仍綠']
  ]),
  read: ['OCP 的衡量方式很簡單：新增功能時，數一數「被修改的既有檔案」有幾個，越接近 0 越好。']
};

VIS['Rule of Three'] = {
  t: '三次法則：什麼時候才該抽象？',
  body: H.flow([['第 1 次遇到：折扣活動', '直接寫在 if 裡。簡單版就夠。'], ['第 2 次遇到：又一個活動', '複製貼上，但心裡記下：「有點味道了」', 'blue'], ['第 3 次遇到：會員日', '痛點真實了 → 現在才重構成 Strategy', 'good']]),
  read: ['第 1、2 次就抽象，常常抽錯方向（因為你還不知道會怎麼變）。', '第 3 次時你已經看過三個真實樣本，抽象的形狀才會對。']
};

VIS['Refactoring'] = {
  t: '重構：行為不變，結構變好',
  body: H.diff(`  # 重構前：Replace Conditional with Polymorphism
- def final(total, promo):
-     if promo == "k100" and total >= 1000: return total - 100
-     elif promo == "member": return total * 0.9
-     return total

  # 重構後
+ def final(total, order):
+     return DISCOUNTS[order.promo].apply(total, order)`) + H.note('✅ 判斷是否「真的是重構」：重構前後，所有既有測試的結果必須完全一樣（全綠）。'),
  read: ['紅色是被移除的舊結構、綠色是新結構；兩者對外行為相同。', '一次只做一個手法（例如 Extract Class），跑完測試再下一個。']
};

VIS['Characterization Test'] = {
  t: '特徵測試：先拍下「現在是怎麼跑的」',
  body: H.code(`# 不確定規則對不對，先把「目前實際行為」釘住
def test_current_behavior():
    assert final_price(  999, "k100") ==  999
    assert final_price( 1000, "k100") ==  900
    assert final_price( 1000, "member") == 900.0
    assert final_price(    0, "none") ==    0
# 先全綠 → 才開始重構；重構後仍全綠 → 行為沒被改壞`, '重點：這些預期值來自「舊程式實際輸出」，目的是保護，而不是證明它正確。'),
  read: ['它與一般單元測試的差別：預期值取自現況，而非規格。', '一旦重構完成，應再用規格補上真正的 Test Oracle。']
};

VIS['God Class'] = {
  t: '上帝類別 → 拆成小而專一的類別',
  body: H.cmp('OrderController（1200 行）', H.list(['接收畫面輸入', '驗證品項', '算小計與折扣', '寫 SQL', '呼叫付款', '寄通知信', '產生報表']),
    '拆分後', H.tbl(['類別', '職責'], [['OrderPage', '畫面'], ['MenuValidator', '驗證'], ['Order', '小計'], ['Discount', '折扣'], ['OrderRepository', 'SQL'], ['PaymentGateway', '付款'], ['Notifier', '通知']], { cls: 'compact' })),
  read: ['左邊任何一項要改，都得打開同一個 1200 行的檔案，風險全擠在一起。', '右邊每個類別一個改動理由，可以單獨測試、單獨交給不同的人（或 AI）。']
};

VIS['Dependency Injection'] = {
  t: '依賴注入：把「幫手」從外面遞進來',
  body: H.cmp('自己 new（沒辦法測）', H.code(`class OrderService:
    def __init__(self):
        self.repo = MySQLRepo()      # 寫死
        self.pay  = LinePay()        # 寫死`), '從外面注入（可換 Fake）', H.code(`class OrderService:
    def __init__(self, repo, pay):
        self.repo, self.pay = repo, pay

# 正式
OrderService(MySQLRepo(), LinePay())
# 測試
OrderService(FakeRepo(), FakePay())`)),
  read: ['左邊的測試一跑就會真的連 MySQL、真的刷卡；右邊測試傳入 Fake，毫秒完成。']
};

VIS['Technical Debt'] = {
  t: '技術債：借了什麼、利息多少、怎麼還',
  body: H.tbl(['當初的捷徑', '短期好處', '每次付的利息', '還款方式'], [
    ['折扣全寫在 if 鏈', '半天就上線', '每次活動都要小心改壞舊的', '重構成 Strategy'],
    ['SQL 散在各處', '不用先設計', '換資料庫要找遍全部', '抽出 Repository'],
    ['沒寫測試', '少花 2 天', '每次修改都提心吊膽', '補特徵測試']
  ]),
  read: ['債不是壞事，壞的是「不知道自己借了」且「從不還」。', '把債寫下來（TODO、ADR、待辦），固定撥出時間還，利息才不會滾大。']
};

VIS['Trade-off'] = {
  t: '取捨矩陣：沒有最好，只有最適合',
  body: H.tbl(['方案', '開發速度', '日後好改', '效能', '複雜度', '適合'], [
    ['A 單純三層', '★★★', '★★', '★★★', '低', '一年內不會換供應商'],
    ['B 六角架構', '★★', '★★★', '★★★', '中', '會換付款商／LLM'],
    ['C 微服務', '★', '★★★', '★★', '高', '多團隊、需獨立擴縮']
  ]),
  read: ['沒有任何一列是全勝；這就是「取捨」。', '把你的選擇與理由寫成 ADR，之後才不會有人（或 AI）以為你沒想過。']
};
