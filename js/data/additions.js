/* 補充：GoF 23 個模式地圖、依賴（相依／依賴反轉／依賴注入）圖解 */
Object.assign(GLOSSARY, {
  'GoF': {
    zh: 'GoF（四人幫設計模式）',
    plain: '1994 年四位作者把「前輩們反覆用過、很好用的設計解法」整理成 23 個有名字的模式，之後大家只要說名字就知道是哪一招。',
    life: '像武術的「招式名稱」：教練只要喊「馬步」，所有人都知道要做什麼動作，不用從頭描述一次。',
    pro: '《Design Patterns》（Gamma、Helm、Johnson、Vlissides，俗稱 Gang of Four）收錄 23 個物件導向設計模式，分成建立型（怎麼產生物件）、結構型（怎麼組合物件）、行為型（物件怎麼分工與溝通）三類。注意：GRASP、Repository、六角架構都不是 GoF 的 23 個，它們來自別的書與作者。',
    why: '沒有共通名詞時，團隊每次都要重新描述同一種結構，溝通成本高，而且各自發明的解法品質不一。',
    how: '不要背 23 個。先遇到「痛點」（if 鏈、外部 API 形狀不一、需要復原），再回來找對應的那一招；本站挑了最常用的 7 個詳細講。',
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
  t: 'GoF 23 個模式地圖（本站詳細講了其中 7 個）',
  body: H.note('✅＝本站有名詞解釋與圖解，點名稱可看。其餘 16 個先認得名字與用途即可，遇到痛點再深入。') + H.tbl(['類別', '模式', '一句白話', '好食連鎖的情境', '本站'], [
    { c: ['建立型<br><small>怎麼產生物件</small>', 'Factory Method／Abstract Factory', '把「建立哪一種」的決定交給工廠', '依名稱取得付款 Adapter', '✅ {{Factory}}'], cls: 'good' },
    ['', 'Builder', '一步一步組裝複雜物件', '逐項組出一張訂單', ''],
    ['', 'Singleton', '全系統只有一個實例', '全域設定檔（小心濫用）', ''],
    ['', 'Prototype', '複製現有物件來建立新的', '複製一份套餐範本', ''],
    { c: ['結構型<br><small>怎麼組合物件</small>', 'Adapter', '轉接頭：翻譯不同介面', 'LINE Pay SDK → PaymentGateway', '✅ {{Adapter}}'], cls: 'good' },
    { c: ['', 'Bridge', '抽象與實作各自獨立變化', '助理流程 × LLM 供應商', '✅ {{Bridge}}'], cls: 'good' },
    { c: ['', 'Composite', '單個與群組用同一介面', '套餐裡還有套餐', '✅ {{Composite}}'], cls: 'good' },
    ['', 'Decorator', '一層層動態加功能', '訂單加「外送費」「手續費」', ''],
    ['', 'Facade', '給複雜子系統一個簡單門面', '一個 checkout() 包住下單流程', ''],
    ['', 'Proxy', '替身代理，控制存取', '延遲載入菜單圖片', ''],
    ['', 'Flyweight', '共用相同資料省記憶體', '共用菜單品項資料', ''],
    { c: ['行為型<br><small>怎麼分工溝通</small>', 'Strategy', '可抽換的演算法／規則', '各種折扣活動', '✅ {{Strategy}}'], cls: 'good' },
    { c: ['', 'Command', '把動作包成物件', '待核准的下單、可復原', '✅ {{Command}}'], cls: 'good' },
    { c: ['', 'Template Method', '父類別定骨架、子類別填空', 'AI 助理的固定流程', '✅ {{Template Method}}'], cls: 'good' },
    ['', 'Observer', '狀態改變時通知訂閱者', '訂單成立 → 通知店員、廚房', ''],
    ['', 'State', '依狀態改變行為', '訂單：待核准 → 製作中 → 完成', ''],
    ['', 'Chain of Responsibility', '請求沿著處理鏈傳遞', '退款：店員 → 店長 → 總部', ''],
    ['', 'Iterator', '統一的逐項走訪方式', '走訪訂單明細', ''],
    ['', 'Mediator', '由中介者協調多個物件', '點餐機、廚房螢幕、收銀機的協調', ''],
    ['', 'Memento', '保存與還原狀態', '購物車暫存與還原', ''],
    ['', 'Visitor', '不改類別就能新增操作', '對不同品項產生報表', ''],
    ['', 'Interpreter', '定義簡單語言並解譯', '折扣規則描述語言', '']
  ]) + H.tbl(['常被誤認是 GoF，其實不是', '它是什麼', '出處'], [
    ['GRASP', '分配責任的 9 條原則（Controller、Expert、Creator…）', 'Larman'],
    ['Repository', '把資料存取集中封裝', '企業應用架構模式（PoEAA）'],
    ['Hexagonal 六角架構', '以 Port 與 Adapter 保護核心', 'Cockburn'],
    ['BCE', '介面／控制／實體的分類', 'Jacobson']
  ]),
  read: ['23 個不用背：先看「類別」知道它在解決哪一種問題（建立、組合、分工）。', '綠色列是本站詳講的 7 個，剛好涵蓋最常遇到的幾種痛點。', '最後一張小表提醒：GRASP、Repository、六角架構不屬於這 23 個，別混在一起考。']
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
