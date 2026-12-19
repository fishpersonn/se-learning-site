/* 補充：GoF 23 個模式地圖、依賴（相依／依賴反轉／依賴注入）圖解 */
Object.assign(GLOSSARY, {
  'GoF': {
    zh: 'GoF（四人幫設計模式）',
    plain: '1994 年四位作者把「前輩們反覆用過、很好用的設計解法」整理成 23 個有名字的模式，之後大家只要說名字就知道是哪一招。',
    life: '像武術的「招式名稱」：教練只要喊「馬步」，所有人都知道要做什麼動作，不用從頭描述一次。',
    pro: '《Design Patterns》（Gamma、Helm、Johnson、Vlissides，俗稱 Gang of Four）收錄 23 個物件導向設計模式，分成建立型（怎麼產生物件）、結構型（怎麼組合物件）、行為型（物件怎麼分工與溝通）三類。注意：GRASP、Repository、六角架構都不是 GoF 的 23 個，它們來自別的書與作者。',
    why: '沒有共通名詞時，團隊每次都要重新描述同一種結構，溝通成本高，而且各自發明的解法品質不一。',
    how: '不要背 23 個。先遇到「痛點」（if 鏈、外部 API 形狀不一、需要復原），再回來找對應的那一招；本站 23 個全部有圖解，最常用的是 Strategy、Observer、Factory、Adapter。',
    result: '設計討論可以用名字溝通：「這裡用 Strategy」，一句話代替十分鐘解釋；也比較不會硬套不需要的模式。'
  },
  'Dependency': {
    zh: 'Dependency（依賴／相依）與依賴反轉',
    plain: 'A 用到 B，就說 A「依賴」B：B 一改，A 可能跟著壞。好設計是讓「穩定的核心」不要依賴「容易變的細節」。',
    life: '你的手機依賴某個充電孔規格。如果手機把某廠牌的充電器焊死在機身（依賴細節），換充電器就得換手機；改成 Type-C 插座（依賴介面），誰家的充電器都能插。',
    pro: '三個常被混用的詞：<b>相依</b>是事實（A 用到 B）；<b>依賴反轉（DIP）</b>是原則（高層與低層都依賴介面，且介面由高層定義，低層反過來去實作它）；<b>依賴注入（DI）</b>是手法（B 的實例由外部傳進 A，而不是 A 自己 new）。',
    why: '核心業務邏輯若直接依賴資料庫、框架或 LLM SDK，換技術與寫單元測試都會變成大工程。',
    how: '① 畫出依賴箭頭，看核心是否指向細節；② 在核心側定義介面（Port）；③ 讓細節實作該介面；④ 用依賴注入在組裝處把實例傳進去。',
    result: '箭頭全部指向核心：換資料庫、換付款商、用 Fake 測試，核心都不用改。'
  }
});
GLOSSARY_META.map['GoF'] = ['design', [4]];
GLOSSARY_META.map['Dependency'] = ['design', [3, 4]];
STAGES[3].terms.unshift('GoF', 'Dependency');
STAGES[2].terms.push('Dependency');

VIS['GoF'] = {
  t: 'GoF 23 個模式地圖（23 個全部有圖解）',
  body: H.note('✅＝本站有名詞解釋與圖解，點名稱可看（23 個都有）。不用全背，先認得名字與用途，遇到痛點再回來查。') + H.tbl(['類別', '模式', '一句白話', '好食連鎖的情境', '本站'], [
    { c: ['建立型<br><small>怎麼產生物件</small>', 'Factory Method／Abstract Factory', '把「建立哪一種」的決定交給工廠', '依名稱取得付款 Adapter', '✅ {{Factory}}／{{Abstract Factory}}'], cls: 'good' },
    { c: ['', 'Builder', '一步一步組裝複雜物件', '逐項組出一張訂單', '✅ {{Builder}}'], cls: 'good' },
    { c: ['', 'Singleton', '全系統只有一個實例', '全域設定檔（小心濫用）', '✅ {{Singleton}}'], cls: 'good' },
    { c: ['', 'Prototype', '複製現有物件來建立新的', '複製一份套餐範本', '✅ {{Prototype}}'], cls: 'good' },
    { c: ['結構型<br><small>怎麼組合物件</small>', 'Adapter', '轉接頭：翻譯不同介面', 'LINE Pay SDK → PaymentGateway', '✅ {{Adapter}}'], cls: 'good' },
    { c: ['', 'Bridge', '抽象與實作各自獨立變化', '助理流程 × LLM 供應商', '✅ {{Bridge}}'], cls: 'good' },
    { c: ['', 'Composite', '單個與群組用同一介面', '套餐裡還有套餐', '✅ {{Composite}}'], cls: 'good' },
    { c: ['', 'Decorator', '一層層動態加功能', '訂單加「外送費」「手續費」', '✅ {{Decorator}}'], cls: 'good' },
    { c: ['', 'Facade', '給複雜子系統一個簡單門面', '一個 checkout() 包住下單流程', '✅ {{Facade}}'], cls: 'good' },
    { c: ['', 'Proxy', '替身代理，控制存取', '延遲載入菜單圖片', '✅ {{Proxy}}'], cls: 'good' },
    { c: ['', 'Flyweight', '共用相同資料省記憶體', '共用菜單品項資料', '✅ {{Flyweight}}'], cls: 'good' },
    { c: ['行為型<br><small>怎麼分工溝通</small>', 'Strategy', '可抽換的演算法／規則', '各種折扣活動', '✅ {{Strategy}}'], cls: 'good' },
    { c: ['', 'Command', '把動作包成物件', '待核准的下單、可復原', '✅ {{Command}}'], cls: 'good' },
    { c: ['', 'Template Method', '父類別定骨架、子類別填空', 'AI 助理的固定流程', '✅ {{Template Method}}'], cls: 'good' },
    { c: ['', 'Observer', '狀態改變時通知訂閱者', '訂單成立 → 通知店員、廚房', '✅ {{Observer}}'], cls: 'good' },
    { c: ['', 'State', '依狀態改變行為', '訂單：待核准 → 製作中 → 完成', '✅ {{State}}'], cls: 'good' },
    { c: ['', 'Chain of Responsibility', '請求沿著處理鏈傳遞', '退款：店員 → 店長 → 總部', '✅ {{Chain of Responsibility}}'], cls: 'good' },
    { c: ['', 'Iterator', '統一的逐項走訪方式', '走訪訂單明細', '✅ {{Iterator}}'], cls: 'good' },
    { c: ['', 'Mediator', '由中介者協調多個物件', '點餐機、廚房螢幕、收銀機的協調', '✅ {{Mediator}}'], cls: 'good' },
    { c: ['', 'Memento', '保存與還原狀態', '購物車暫存與還原', '✅ {{Memento}}'], cls: 'good' },
    { c: ['', 'Visitor', '不改類別就能新增操作', '對不同品項產生報表', '✅ {{Visitor}}'], cls: 'good' },
    { c: ['', 'Interpreter', '定義簡單語言並解譯', '折扣規則描述語言', '✅ {{Interpreter}}'], cls: 'good' }
  ]) + H.tbl(['常被誤認是 GoF，其實不是', '它是什麼', '出處'], [
    ['GRASP', '分配責任的 9 條原則（Controller、Expert、Creator…）', 'Larman'],
    ['Repository', '把資料存取集中封裝', '企業應用架構模式（PoEAA）'],
    ['Hexagonal 六角架構', '以 Port 與 Adapter 保護核心', 'Cockburn'],
    ['BCE', '介面／控制／實體的分類', 'Jacobson']
  ]),
  read: ['23 個不用背：先看「類別」知道它在解決哪一種問題（建立、組合、分工）。', '綠色列是全部 23 個本站都有圖解。', '最後一張小表提醒：GRASP、Repository、六角架構不屬於這 23 個，別混在一起考。']
};

VIS['Dependency'] = {
  t: '依賴方向：反轉前 vs 反轉後',
  body: S.open(360, 390) +
    S.txt(180, 16, '❌ 反轉前：核心依賴細節', 'tb') +
    S.box(110, 28, 140, 36, ['OrderService', '核心業務'], 'indigo') + S.box(110, 108, 140, 36, ['MySQLRepo', '具體細節'], 'rose') + S.arr(180, 64, 180, 108, '直接 new', { lx: 190, ly: 92, anchor: 'start' }) +
    S.txt(180, 166, '換資料庫 → OrderService 也要改；測試必須連真 DB', 'ts') +
    `<line x1="10" y1="180" x2="350" y2="180" class="ln dash"/>` +
    S.txt(180, 200, '✅ 反轉後：兩邊都依賴「核心定義的介面」', 'tb') +
    S.box(110, 214, 140, 36, ['OrderService', '核心業務'], 'indigo') + S.box(70, 280, 220, 32, ['«interface» Repository'], 'green') + S.box(70, 346, 220, 34, ['MySQLRepo／FakeRepo'], 'blue') +
    S.arr(180, 250, 180, 280, '依賴介面', { lx: 190, ly: 270, anchor: 'start' }) + S.arr(180, 346, 180, 312, '實作介面', { lx: 190, ly: 334, anchor: 'start' }) + S.end +
    H.tbl(['詞', '是什麼', '性質', '一句話'], [
      ['相依（Dependency）', 'A 用到 B', '事實', 'B 改了，A 可能壞'],
      ['依賴反轉（DIP）', '高層與低層都依賴介面，介面由高層定義', '設計原則', '讓箭頭指向核心'],
      ['依賴注入（DI）', 'B 的實例由外部傳給 A', '實作手法', '把幫手從外面遞進來']
    ]) + H.code(`# 依賴反轉：介面由「核心」定義
class Repository(Protocol):
    def save(self, order): ...

# 依賴注入：在組裝處把實例傳進去
service = OrderService(repo=MySQLRepo())     # 正式
service = OrderService(repo=FakeRepo())      # 測試`),
  read: ['上半：箭頭從核心指向具體資料庫，核心被細節綁住。', '下半：核心自己定義介面，資料庫反過來去實作它，所以箭頭的方向「反轉」了。', '口訣：相依是現象，依賴反轉是原則，依賴注入是手法。']
};

/* ── 補充三個 GoF 模式：Observer、State、Decorator ── */
Object.assign(GLOSSARY, {
  'Observer': {
    zh: 'Observer（觀察者模式）',
    plain: '像訂閱頻道：事情一發生，所有訂閱的人自動收到通知，而發生事情的人不需要認識他們。',
    life: '餐廳叫號系統：餐點好了，叫號螢幕、手機通知、廚房看板都同時更新，出餐的人只要按一個「完成」。',
    pro: 'Subject（被觀察者）維護一份觀察者清單，狀態改變時呼叫每個 Observer 的 update()。Observer 之間彼此不認識，Subject 也只依賴 Observer 介面，是事件驅動與發布／訂閱（Pub/Sub）的基礎。注意：通知順序不保證、某個觀察者出錯不應拖垮其他人、記得取消訂閱避免記憶體洩漏。',
    why: '訂單成立後要通知店員、廚房、庫存、會計。若 Order 直接逐一呼叫，Order 會越來越肥，每新增一個通知對象就要修改 Order。',
    how: 'Order 提供 subscribe(listener) 與 publish(OrderPlaced)；店員通知、廚房看板、庫存各自實作 Listener 並訂閱。',
    result: '新增通知對象＝新增一個訂閱者，Order 一行不用改（符合 OCP）。'
  },
  'State': {
    zh: 'State（狀態模式）',
    plain: '把「現在處於什麼狀態」做成物件，不同狀態自己知道該怎麼反應，不用滿天飛的 if status == ...。',
    life: '自動販賣機：沒投幣時按按鈕沒反應、投幣後按按鈕會出貨、售完時投幣會退錢。同一個按鈕，行為由「目前狀態」決定。',
    pro: 'Context（如 Order）持有目前的 State 物件，把行為委派給它；每個具體 State 決定「這個動作在此狀態能不能做、做完要轉到哪個狀態」。與 Strategy 結構相似，差別在：Strategy 由外部選擇、彼此不相干；State 由自己依規則轉換、彼此有轉移關係。',
    why: '訂單有待核准、製作中、待取餐、已完成、已取消；每個動作（取消、核准）都要檢查一堆 status，規則散落各處，漏掉一個就出現「已完成的訂單被取消」這種錯誤。',
    how: '先畫狀態圖與「狀態 × 動作」表，再為每個狀態建立類別，把合法轉換集中在那個類別裡。',
    result: '非法轉換在一個地方統一被擋，新增狀態只需新增一個類別。'
  },
  'Decorator': {
    zh: 'Decorator（裝飾者模式）',
    plain: '像洋蔥一層層包上去：每一層替原本的東西多加一點功能，而不用改原本的東西。',
    life: '手搖飲加料：珍珠奶茶加珍珠、再加布丁，每加一樣就多一層、價格多一筆，店家不用為「珍奶加珍珠加布丁」另外發明一個品項。',
    pro: 'Decorator 與被包裝的物件實作同一個介面，內部持有被包裝物件，在轉呼叫前後加入額外行為，可動態疊加、順序可調。與繼承相比可避免「功能排列組合」造成的類別爆炸；結構與 Composite 類似，但意圖是「加功能」而非「表示整體與部分」。',
    why: '若用繼承，珍奶、珍奶加珍珠、珍奶加布丁、珍奶加珍珠加布丁……類別數量隨選項爆炸。',
    how: '定義統一介面（如 Priced.price()），每種加料寫成一個 Decorator，price() = 內層價格 + 自己的加價。',
    result: '新增一種加料或費用（外送費、手續費）只需新增一個類別，任意組合自然成立。'
  }
});
Object.assign(GLOSSARY_META.map, { 'Observer': ['design', [4]], 'State': ['design', [4]], 'Decorator': ['design', [4]] });
STAGES[3].terms.push('Observer', 'State', 'Decorator');

VIS['Observer'] = {
  t: 'Observer：一次發布，多方自動收到',
  body: S.open(360, 230) +
    S.box(110, 8, 140, 44, ['Order（Subject）', '訂單成立時發布'], 'amber') +
    S.box(8, 150, 104, 44, ['店員提醒', 'update()'], 'blue') + S.box(128, 150, 104, 44, ['廚房看板', 'update()'], 'blue') + S.box(248, 150, 104, 44, ['庫存扣減', 'update()'], 'blue') +
    S.arr(150, 52, 60, 150, '通知') + S.arr(180, 52, 180, 150, '通知') + S.arr(210, 52, 300, 150, '通知') +
    S.txt(180, 218, '新增訂閱者（例如會計）＝多一個方塊，Order 不用改', 'lb') + S.end +
    H.code(`class Order:
    def __init__(self): self._listeners = []
    def subscribe(self, fn): self._listeners.append(fn)
    def place(self):
        ...                                  # 建立訂單
        for fn in self._listeners:           # 通知所有訂閱者
            fn(OrderPlaced(self.id))

order.subscribe(notify_staff)
order.subscribe(update_kitchen_board)
order.subscribe(deduct_stock)                # ← 新增訂閱只多一行`),
  read: ['箭頭是「通知」：Order 只管發布，不知道誰在聽。', '下方程式碼的三行 subscribe 就是上圖三個藍色方塊；要新增會計，只要再 subscribe 一行。', '代價：通知順序不保證，也要注意其中一個訂閱者出錯時，不能拖垮其他人。']
};

VIS['State'] = {
  t: 'State：訂單狀態圖與「狀態 × 動作」表',
  body: S.open(360, 262) +
    S.box(20, 10, 120, 44, ['待核准'], 'amber') + S.box(200, 10, 120, 44, ['製作中'], 'blue') +
    S.box(20, 120, 120, 44, ['已取消'], 'rose') + S.box(200, 120, 120, 44, ['待取餐'], 'blue') + S.box(200, 206, 120, 44, ['已完成'], 'green') +
    S.arr(140, 32, 200, 32, '核准', { ly: 24 }) + S.arr(260, 54, 260, 120, '出餐完成', { lx: 268, ly: 92, anchor: 'start' }) + S.arr(260, 164, 260, 206, '客人取餐', { lx: 268, ly: 190, anchor: 'start' }) +
    S.arr(80, 54, 80, 120, '取消', { lx: 88, ly: 92, anchor: 'start' }) + S.arr(205, 54, 130, 122, '取消（回補庫存）', { lx: 158, ly: 76 }) + S.end +
    H.tbl(['目前狀態', '核准', '取消', '取餐'], [
      ['待核准', '✅ → 製作中', '✅ → 已取消', '❌ 拒絕'],
      ['製作中', '❌ 已核准過', '✅ 並回補庫存', '❌ 還沒做好'],
      ['待取餐', '❌', '❌ 已做好，需人工處理', '✅ → 已完成'],
      ['已完成／已取消', '❌', '❌', '❌']
    ], { cls: 'center' }) +
    H.code(`class Pending:
    def cancel(self, order):   order.state = Cancelled()      # 合法
    def pickup(self, order):   raise IllegalAction("尚未完成")  # 擋下

class Done:
    def cancel(self, order):   raise IllegalAction("已完成不可取消")`),
  read: ['上圖：箭頭是「合法的狀態轉換」，沒有箭頭的路就是不允許的。', '中間表格是同一份規則的另一種寫法：每一格都會變成一個測試案例，紅色 ❌ 正是最容易漏掉的邊界。', '程式碼：每個狀態自己決定動作能不能做，不再有一大串 if order.status == …。']
};

VIS['Decorator'] = {
  t: 'Decorator：一層一層加料，價格自動累加',
  body: S.open(360, 250) +
    `<rect x="8" y="8" width="344" height="196" rx="12" class="n n-rose"/>` + S.txt(180, 28, '外送費 ＋15（Decorator）', 'tb') +
    `<rect x="26" y="38" width="308" height="154" rx="12" class="n n-amber"/>` + S.txt(180, 58, '加布丁 ＋15（Decorator）', 'tb') +
    `<rect x="44" y="68" width="272" height="112" rx="12" class="n n-blue"/>` + S.txt(180, 88, '加珍珠 ＋10（Decorator）', 'tb') +
    S.box(66, 104, 228, 56, ['珍珠奶茶 60', '（被包裝的原物件）'], 'green') +
    S.txt(180, 228, '總價 = 60 + 10 + 15 + 15 = 100', 'lb') + S.end +
    H.code(`class Drink:           price() -> 60
class Pearl:           # Decorator：與 Drink 同一介面
    def __init__(self, inner): self.inner = inner
    def price(self): return self.inner.price() + 10
class Pudding: ...     # +15
class Delivery: ...    # +15

order = Delivery(Pudding(Pearl(Drink())))
order.price()          # 100，任意組合、任意順序`),
  read: ['由內往外讀：原物件在中心，每一層外框都是一個 Decorator。', '每一層都和原物件有同一個介面（price()），所以外面的人分不出自己拿到的是原物還是包過幾層的。', '若改用繼承，「珍奶＋珍珠＋布丁＋外送」每種組合都要一個類別；Decorator 只需要 4 個。']
};
