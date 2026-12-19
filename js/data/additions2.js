/* 補齊 GoF 剩下 13 個模式 */
(function () {
  const row = (xs, y, color, labels, w, h) => labels.map((l, i) => S.box(xs[i], y, w, h, Array.isArray(l) ? l : [l], Array.isArray(color) ? color[i] : color)).join('');
  function add(key, zh, plain, life, pro, why, how, result, cat, stages, vt, svg, code, read) {
    GLOSSARY[key] = { zh, plain, life, pro, why, how, result };
    GLOSSARY_META.map[key] = [cat, stages];
    STAGES[3].terms.push(key);
    VIS[key] = { t: vt, body: svg + (code ? H.code(code) : ''), read };
  }
  const C = 'design';

  add('Abstract Factory', 'Abstract Factory（抽象工廠）',
    '一次換掉「一整套」配套的東西，而不是一件一件換。',
    '連鎖店的「裝潢套組」：選了「日式風」，桌子、椅子、燈具全是日式；選「北歐風」就整套換北歐，不會出現日式桌配北歐椅。',
    '提供一個介面，用來建立「一族相關物件」（如 PaymentGateway＋Receipt＋Refunder），具體工廠決定整族的實作。與 Factory Method 的差別：Factory Method 造一種東西，Abstract Factory 造一整族且保證彼此相容。',
    '換付款商時，閘道、收據格式、退款流程要一起換；若各自 new，容易混到不同商家的零件。',
    '定義 PaymentFactory 介面，含 create_gateway()、create_receipt()；LinePayFactory、StripeFactory 各自實作。',
    '換整套實作只改一處組裝；零件之間不會「混搭」出錯。', C, [4],
    'Abstract Factory：選一個工廠，拿到整套相容零件',
    S.open(360, 190) + S.box(110, 8, 140, 36, ['PaymentFactory', '抽象工廠'], 'indigo') +
    S.box(20, 84, 140, 36, ['LinePayFactory'], 'blue') + S.box(200, 84, 140, 36, ['StripeFactory'], 'amber') +
    S.arr(130, 44, 90, 84, '') + S.arr(230, 44, 270, 84, '') +
    S.box(20, 144, 140, 34, ['LinePay 閘道＋收據＋退款'], 'blue') + S.box(200, 144, 140, 34, ['Stripe 閘道＋收據＋退款'], 'amber') +
    S.arr(90, 120, 90, 144, '') + S.arr(270, 120, 270, 144, '') + S.end,
    `factory = LinePayFactory()            # 只在這裡決定「哪一整套」
gateway = factory.create_gateway()
receipt = factory.create_receipt()    # 保證和 gateway 同一家`,
    ['上方是介面，下方兩個是不同廠牌的具體工廠。', '每個工廠生出的整套零件彼此相容。', '只有「建立」這一步知道廠牌，其餘程式碼只認介面。']);

  add('Builder', 'Builder（建造者模式）',
    '一步一步把複雜的東西組起來，最後才「出貨」，不用一次塞十幾個參數。',
    '訂做便當：先選主食、再選主菜、再加配菜、最後說要不要附筷子，每步都是一個選項，最後一起結帳。',
    '把複雜物件的建構過程拆成多個步驟（方法鏈），最後 build() 產出不可變物件，並可在 build() 檢查一致性。解決「伸縮建構子」（參數一長串、很多可選）的問題。',
    '訂單有品項、備註、折扣碼、外送資訊，建構子寫成 Order(a,b,None,None,True,…) 沒人看得懂，也容易傳錯位置。',
    '寫 OrderBuilder：.item()、.note()、.coupon()、.delivery()，最後 .build()，在 build() 統一驗證。',
    '可讀性高、可選參數不再傳 None，且不會產生「半成品」物件。', C, [4],
    'Builder：分步驟組裝，最後 build()',
    S.open(360, 120) + row([8, 98, 188, 278], 20, ['blue', 'blue', 'blue', 'green'], ['.item()', '.note()', '.coupon()', '.build()'], 76, 40) +
    S.arr(84, 40, 98, 40, '') + S.arr(174, 40, 188, 40, '') + S.arr(264, 40, 278, 40, '') +
    S.txt(180, 96, '每一步回傳 builder 自己，所以能一路接下去', 'ts') + S.end,
    `order = (OrderBuilder()
         .item("滷肉飯", 2)
         .note("不要香菜")
         .coupon("NEW10")
         .build())            # 在這裡驗證，通過才產生 Order`,
    ['藍色是可選的步驟，綠色是最後出貨。', '重點不是物件怎麼長，而是「建立過程」被拆開、可讀。', '若參數少於 4 個，直接用建構子就好，別硬套。']);

  add('Singleton', 'Singleton（單例模式）',
    '整個系統裡「只能有一個」的東西，大家共用同一個。',
    '學校的校長室：全校只有一間，誰來找校長都去同一個地方；不會每個班級各蓋一間校長室。',
    '確保一個類別只有一個實例，並提供全域存取點。優點是共用資源（設定、連線池）；缺點很大：等同全域變數、讓測試困難（狀態會殘留）、隱藏依賴。現代做法多用依賴注入，在組裝處只建立一個實例即可。',
    '設定檔、日誌器、連線池若被到處重複建立，浪費資源或互相覆蓋。',
    '用模組層級變數或 DI 容器的「單一實例」範圍；盡量不要寫成到處可呼叫的 getInstance()。',
    '共用資源只有一份；但濫用會讓程式難測，被視為最容易被誤用的模式。', C, [4],
    'Singleton：全部人拿到同一個實例（以及它的代價）',
    S.open(360, 150) + S.box(10, 8, 90, 32, ['呼叫者 A'], 'blue') + S.box(10, 56, 90, 32, ['呼叫者 B'], 'blue') + S.box(10, 104, 90, 32, ['呼叫者 C'], 'blue') +
    S.box(200, 52, 140, 44, ['Config', '唯一實例'], 'amber') + S.arr(100, 24, 200, 66, '') + S.arr(100, 72, 200, 74, '') + S.arr(100, 120, 200, 86, '') +
    S.txt(270, 120, '⚠ 全域狀態：測試會互相污染', 'ts') + S.end,
    `# 比較好：只在組裝處建立一次，再「注入」給需要的人
config = load_config()
app = App(config=config)           # 沒有全域 getInstance()`,
    ['三個呼叫者共用同一個 Config。', '右下警語是重點：Singleton 是最容易被濫用的模式。', '要「只有一個」，用依賴注入通常比 getInstance() 更安全。']);

  add('Prototype', 'Prototype（原型模式）',
    '不從零開始做，而是「複印一份現成的再微調」。',
    '影印履歷範本：先印一份、再改公司名字，比每次從空白文件重打快；而且範本本身不會被改壞。',
    '透過複製（clone／deep copy）既有物件來建立新物件，避免重複昂貴的初始化。要注意淺拷貝與深拷貝：只複製參照會讓兩份共用同一個子物件，改一份另一份跟著變。',
    '建立「套餐範本」需要載入菜單、規則、價格，成本高；每次新增活動套餐都重來太慢。',
    '保留一份範本物件；要新套餐就 copy.deepcopy(範本)，再改名稱與價格。',
    '建立變體更快；但必須確認是深拷貝，不然改到範本。', C, [4],
    'Prototype：複製範本再微調（小心淺拷貝）',
    S.open(360, 140) + S.box(10, 40, 100, 50, ['範本套餐', 'A 餐 100 元'], 'green') + S.box(150, 8, 100, 44, ['複製 1', '改成 B 餐'], 'blue') + S.box(150, 84, 100, 44, ['複製 2', '改成 C 餐'], 'blue') +
    S.arr(110, 58, 150, 30, 'clone') + S.arr(110, 74, 150, 106, 'clone') + S.txt(305, 70, '深拷貝：互不影響', 'ts') + S.end,
    `import copy
base = Combo("A 餐", items=[main, side], price=100)
b = copy.deepcopy(base); b.name = "B 餐"; b.price = 120   # base 不受影響`,
    ['綠色是原型，藍色是複製出的新物件。', '關鍵字是 deep：連內部的 items 也複製一份。', '若是淺拷貝，兩個套餐會共用同一份 items，改一個另一個也變。']);

  add('Facade', 'Facade（外觀／門面模式）',
    '替一堆複雜的內部零件做一個「簡單的櫃台」，使用者只跟櫃台說話。',
    '飯店櫃台：你只要說「我要退房」，櫃台自己去通知清潔、結帳、還押金，你不用分別找三個部門。',
    '為複雜子系統提供一個統一、簡化的高層介面，降低客戶端與子系統的耦合。Facade 不新增功能，只是整合呼叫順序；子系統仍可被直接使用。與 Adapter 差別：Adapter 是「轉成別人要的介面」，Facade 是「把多個介面簡化成一個」。',
    '下單要依序呼叫：驗證菜單、算價、扣庫存、收款、通知廚房；UI 若全部自己呼叫，每個入口都要複製一遍流程。',
    '寫 CheckoutFacade.checkout(cart)，內部依序呼叫各服務；入口只認這個方法。',
    '入口程式簡潔、流程只有一份；改流程只改 Facade。', C, [4],
    'Facade：一個櫃台，後面串起多個服務',
    S.open(360, 170) + S.box(10, 64, 80, 36, ['UI'], 'blue') + S.box(120, 64, 100, 36, ['Checkout', 'Facade'], 'amber') +
    S.arr(90, 82, 120, 82, 'checkout()') + S.box(255, 8, 95, 30, ['菜單驗證'], 'indigo') + S.box(255, 52, 95, 30, ['算價'], 'indigo') + S.box(255, 96, 95, 30, ['庫存'], 'indigo') + S.box(255, 140, 95, 26, ['付款'], 'indigo') +
    S.arr(220, 76, 255, 24, '') + S.arr(220, 80, 255, 67, '') + S.arr(220, 86, 255, 111, '') + S.arr(220, 92, 255, 153, '') + S.end,
    `class CheckoutFacade:
    def checkout(self, cart):
        self.menu.validate(cart); total = self.pricing.calc(cart)
        self.stock.reserve(cart);  return self.pay.charge(total)`,
    ['UI 只認 Facade 一個入口。', '右側四個服務是被整合的子系統，順序寫在 Facade 裡。', 'Facade 沒有新規則，只是把呼叫順序打包。']);

  add('Proxy', 'Proxy（代理模式）',
    '找一個「替身」站在前面，幫你擋掉、延後或記錄對真正物件的存取。',
    '總機小姐：你打電話找經理，總機先確認你是誰、經理有沒有空，才決定要不要轉接；經理本人其實沒被打擾。',
    'Proxy 與真實物件實作同一介面，持有它的參照，在轉呼叫前後加入控制：延遲載入（Virtual）、權限檢查（Protection）、快取、記錄、遠端呼叫（Remote）。與 Decorator 的差別：Decorator 是為了「加功能」，Proxy 是為了「控制存取」。',
    '菜單圖片很大，進首頁就全部載入會很慢；或者某些操作只有店長能做。',
    '建立 ImageProxy 與 RealImage 同一介面，需要顯示時才載入真圖；或用 AdminProxy 先檢查角色。',
    '客戶端程式不用改；效能與權限控制集中在代理。', C, [4],
    'Proxy：同一介面，先過代理再到真物件',
    S.open(360, 110) + S.box(8, 36, 80, 36, ['Client'], 'blue') + S.box(130, 36, 100, 36, ['Proxy', '檢查／快取'], 'amber') + S.box(272, 36, 80, 36, ['Real', '真物件'], 'green') +
    S.arr(88, 54, 130, 54, '同一介面') + S.arr(230, 54, 272, 54, '通過才轉') + S.txt(180, 100, '代理可擋下：沒權限、已有快取、還不需要載入', 'ts') + S.end,
    `class MenuImageProxy(Image):
    def show(self):
        if self._real is None:        # 延遲載入：第一次才真的下載
            self._real = RealImage(self.url)
        self._real.show()`,
    ['Client 以為自己在跟真物件講話。', '中間的 Proxy 決定要不要、何時才轉給真物件。', '常見用途：延遲載入、權限、快取、記錄。']);

  add('Flyweight', 'Flyweight（享元模式）',
    '把「很多物件裡一樣的部分」抽出來共用，只各自保存不一樣的部分。',
    '印刷店的鉛字：整本書有幾萬個「的」，但只刻一顆「的」鉛字重複使用，位置各自記。',
    '把物件狀態分為內在（intrinsic，可共用、不可變）與外在（extrinsic，由使用者每次傳入），用工廠快取共用的享元，節省大量記憶體。適合物件數量龐大且大部分資料重複的情境。',
    '一天十萬筆訂單明細，每一筆都各自存一份品名、圖示、說明，實際上只有 200 種品項，記憶體白白浪費。',
    '建立 MenuItem 享元（品名、圖示、基本價）用工廠依 id 共用；訂單明細只存 item_id 與數量。',
    '記憶體大幅下降；代價是程式稍複雜，必須保證享元不可變。', C, [4],
    'Flyweight：十萬筆明細共用 200 份品項資料',
    S.open(360, 130) + S.box(10, 8, 100, 30, ['明細 #1', 'id=7 ×2'], 'blue') + S.box(10, 48, 100, 30, ['明細 #2', 'id=7 ×1'], 'blue') + S.box(10, 88, 100, 30, ['明細 #3', 'id=9 ×3'], 'blue') +
    S.box(220, 18, 130, 36, ['MenuItem #7', '共用、不可變'], 'green') + S.box(220, 74, 130, 36, ['MenuItem #9', '共用、不可變'], 'green') +
    S.arr(110, 23, 220, 34, '') + S.arr(110, 63, 220, 40, '') + S.arr(110, 103, 220, 92, '') + S.end,
    `class MenuItemFactory:
    _pool = {}
    @classmethod
    def get(cls, item_id):
        return cls._pool.setdefault(item_id, MenuItem.load(item_id))`,
    ['左邊每筆明細只存「哪個品項＋數量」（外在狀態）。', '右邊品項資料只存一份（內在狀態）。', '前提：共用的那份必須是唯讀，否則一人改全部人受影響。']);

  add('Chain of Responsibility', 'Chain of Responsibility（責任鏈模式）',
    '一個請求沿著「處理鏈」傳下去，誰能處理就處理，不能就交給下一個。',
    '公司請款：小額組長簽、中額經理簽、大額總經理簽；你只要把單子丟進去，不用先查要找誰。',
    '多個處理者串成鏈，每個處理者決定「處理」或「轉交下一個」，發送者與具體處理者解耦；可動態調整鏈的順序。也是 Web 框架 middleware（驗證 → 限流 → 記錄 → 業務）的原型。注意：要避免請求掉出鏈尾卻沒人處理。',
    '退款金額不同、核准層級不同；若在一個函式裡寫一大串 if amount < … 就很難調整。',
    '建立 Handler 介面與 next 指標：店員（≤200）→ 店長（≤2000）→ 總部；組裝時決定順序。',
    '新增一層審核只要插入一個節點；規則各自獨立好測。', C, [4],
    'Chain of Responsibility：退款沿鏈往上交',
    S.open(360, 110) + row([8, 128, 248], 24, ['blue', 'amber', 'rose'], [['店員', '≤ 200 元'], ['店長', '≤ 2000 元'], ['總部', '其餘']], 104, 46) +
    S.arr(112, 47, 128, 47, '') + S.arr(232, 47, 248, 47, '') + S.txt(180, 100, '處理不了就交給 next；最後一棒要有「兜底」', 'ts') + S.end,
    `class Staff(Handler):
    def handle(self, req):
        if req.amount <= 200: return self.approve(req)
        return self.next.handle(req)       # 交給下一棒`,
    ['藍→黃→紅是處理權限由小到大。', '每個節點只關心自己能不能處理。', '常見於 middleware：驗證、限流、記錄串成一條鏈。']);

  add('Iterator', 'Iterator（迭代器模式）',
    '用一致的方式「一個一個走訪」集合，不用知道集合內部怎麼存。',
    '自助餐的取餐動線：不管菜是排成一排還是疊成三層，你都是「拿一個、往下一個走」。',
    '提供順序存取集合元素的統一介面（next()／hasNext()），把走訪邏輯與集合結構分開。Python、Java、JS 的 for…in／for…of 都是語言層級的 Iterator。可實作多種走訪方式（正序、倒序、過濾）。',
    '訂單明細可能存在陣列、資料庫游標或樹狀套餐裡；若呼叫端必須知道內部結構，換儲存方式就得改一堆地方。',
    '讓集合實作 __iter__，回傳產生元素的物件；呼叫端一律用 for 迴圈。',
    '呼叫端不依賴集合型別；大量資料還能用「惰性走訪」不用全部載入記憶體。', C, [4],
    'Iterator：統一的「下一個」',
    S.open(360, 100) + row([8, 78, 148, 218], 24, 'blue', ['1', '2', '3', '4'], 56, 36) + S.arr(64, 42, 78, 42, '') + S.arr(134, 42, 148, 42, '') + S.arr(204, 42, 218, 42, '') +
    S.box(284, 20, 68, 44, ['next()', 'hasNext()'], 'amber') + S.txt(180, 92, '呼叫端只會「下一個」，不管後面是陣列、資料庫還是樹', 'ts') + S.end,
    `class OrderItems:
    def __iter__(self):
        for row in self._rows:      # 內部怎麼存，外面不用知道
            yield row

for item in order_items: print(item.name)`,
    ['方塊是集合裡的元素，黃色是走訪的統一介面。', '現代語言多半內建，不需要自己寫 Iterator 類別。', '好處是換底層儲存時，呼叫端的 for 迴圈不用改。']);

  add('Mediator', 'Mediator（中介者模式）',
    '大家不要互相直接講話，都找一位「協調員」，由他轉達與決定。',
    '機場塔台：飛機彼此不直接協調降落順序，全部聽塔台指揮；否則幾十架飛機互相喊話會亂成一團。',
    '用一個中介物件封裝多個同事（colleague）物件之間的互動，使它們不必互相引用，從「網狀依賴」變成「星狀依賴」。代價：中介者可能變成新的上帝類別，需要控管職責。',
    '點餐機、廚房螢幕、收銀機、外送平台彼此都要通知；若兩兩直接呼叫，四個系統就有 12 條連線，新增一個更多。',
    '建立 StoreCoordinator，各系統只與它溝通；規則（誰該收到什麼）集中在它裡面。',
    '耦合下降、規則集中；但要避免中介者變肥。', C, [4],
    'Mediator：從網狀變星狀',
    S.open(360, 150) + S.txt(90, 14, '❌ 兩兩互連', 'tb') + S.box(10, 28, 54, 26, ['點餐'], 'rose') + S.box(120, 28, 54, 26, ['廚房'], 'rose') + S.box(10, 100, 54, 26, ['收銀'], 'rose') + S.box(120, 100, 54, 26, ['外送'], 'rose') +
    S.arr(64, 41, 120, 41, '') + S.arr(64, 54, 64, 100, '') + S.arr(120, 54, 64, 100, '') + S.arr(64, 113, 120, 113, '') + S.arr(147, 54, 147, 100, '') +
    S.txt(270, 14, '✅ 找協調員', 'tb') + S.box(232, 62, 76, 32, ['Mediator'], 'amber') + S.box(200, 20, 54, 24, ['點餐'], 'green') + S.box(290, 20, 54, 24, ['廚房'], 'green') + S.box(200, 112, 54, 24, ['收銀'], 'green') + S.box(290, 112, 54, 24, ['外送'], 'green') +
    S.arr(240, 44, 255, 62, '') + S.arr(300, 44, 285, 62, '') + S.arr(240, 112, 255, 94, '') + S.arr(300, 112, 285, 94, '') + S.end,
    `class StoreCoordinator:
    def notify(self, sender, event):
        if event == "ORDER_PLACED": self.kitchen.show(sender.order); self.pos.reserve()`,
    ['左邊每個系統都要認識其他所有系統。', '右邊每個系統只認識協調員。', '與 Observer 差別：Mediator 有決策邏輯，Observer 只是廣播。']);

  add('Memento', 'Memento（備忘錄模式）',
    '先幫物件「存一個還原點」，之後反悔時可以回到那個狀態。',
    '遊戲存檔：打王前先存檔，打輸就讀檔；存檔內容是封裝好的，你不需要知道遊戲內部變數怎麼放。',
    '在不破壞封裝的前提下擷取物件的內部狀態並保存在外部（Memento），之後可還原。通常搭配 Command 做 Undo。注意記憶體：保存太多快照要設上限，或只存差異（delta）。',
    '購物車要支援「上一步」：使用者誤刪品項想復原；若直接在外面抄內部欄位，一改結構就壞。',
    '購物車提供 save()→ Snapshot 與 restore(snapshot)；歷史堆疊保存最近 20 個。',
    '可實作 Undo／Redo；內部欄位改變時外部不受影響。', C, [4],
    'Memento：存檔點與還原',
    S.open(360, 110) + S.box(8, 30, 90, 40, ['購物車', '目前狀態'], 'blue') + S.box(135, 8, 90, 36, ['快照 1', '2 個品項'], 'green') + S.box(135, 62, 90, 36, ['快照 2', '3 個品項'], 'green') + S.box(262, 30, 90, 40, ['購物車', '還原後'], 'amber') +
    S.arr(98, 42, 135, 26, 'save()') + S.arr(98, 58, 135, 80, 'save()') + S.arr(225, 80, 262, 58, 'restore()') + S.end,
    `snap = cart.save()          # 存檔點（外界看不到內部欄位）
cart.remove("滷肉飯")
cart.restore(snap)         # 反悔：回到存檔點`,
    ['綠色快照是外部保管的「存檔」。', '還原時整份狀態回來，而不是逐欄位修補。', '快照要設數量上限，否則記憶體會被吃光。']);

  add('Visitor', 'Visitor（訪問者模式）',
    '想對一堆不同類型的東西「新增一種操作」，又不想去改它們每一個。',
    '稽查員巡店：每家店（飲料店、早餐店、便當店）規則不同，稽查員帶著各店專用的檢查表走進去，店本身不用知道稽查細節。',
    '把「對元素的操作」抽出成 Visitor，元素提供 accept(visitor)，利用雙重分派（double dispatch）呼叫對應 visit_X()。適合元素種類穩定、操作常新增的情境；反過來若常新增元素種類，則每個 Visitor 都要改，不適合。',
    '菜單有單品、套餐、加購三種節點，要新增「算熱量」「匯出報表」「稅額計算」；每新增一種就去改三個類別，違反 OCP。',
    '各節點加 accept(v)；新增 CalorieVisitor、ReportVisitor 實作 visit_single、visit_combo…。',
    '新增操作＝新增一個類別，原本節點類別不用動；代價是新增節點種類時要改全部 Visitor。', C, [4],
    'Visitor：新操作＝新訪客，節點不用改',
    S.open(360, 150) + S.box(10, 8, 96, 30, ['單品'], 'blue') + S.box(10, 54, 96, 30, ['套餐'], 'blue') + S.box(10, 100, 96, 30, ['加購'], 'blue') +
    S.box(224, 14, 126, 34, ['CalorieVisitor', '算熱量'], 'amber') + S.box(224, 90, 126, 34, ['ReportVisitor', '匯出報表'], 'rose') +
    S.arr(224, 31, 106, 23, 'visit') + S.arr(224, 31, 106, 66, '') + S.arr(224, 107, 106, 70, '') + S.arr(224, 107, 106, 115, '') + S.end,
    `class Combo:
    def accept(self, v): return v.visit_combo(self)    # 雙重分派

class CalorieVisitor:
    def visit_single(self, s): return s.kcal
    def visit_combo(self, c):  return sum(i.accept(self) for i in c.items)`,
    ['左邊是穩定的節點類型，右邊是會越來越多的操作。', '新增「稅額計算」只要新增一個 Visitor。', '取捨：節點種類常變動時不要用它。']);

  add('Interpreter', 'Interpreter（直譯器模式）',
    '替一小套「規則語言」寫文法，讓程式能讀懂並執行它。',
    '樂譜：音符與記號是一套小語言，演奏者（直譯器）照著規則把它變成聲音。',
    '為一種簡單語言定義文法表示（通常是抽象語法樹 AST），並提供 interpret(context) 計算結果。適合小而穩定的規則語言（折扣規則、篩選條件、簡易公式）；複雜語言應改用現成解析器或規則引擎。',
    '行銷想自己設定折扣：「滿 500 且是會員 → 打 9 折」，若每次都改程式發版，太慢。',
    '定義 And、Gte、IsMember 等運算式節點，組成樹後對訂單 evaluate。',
    '規則可用資料設定；代價是文法一複雜就難維護，要有限制。', C, [4],
    'Interpreter：規則變成一棵可計算的樹',
    S.open(360, 150) + S.box(125, 8, 110, 32, ['And'], 'amber') + S.box(40, 80, 110, 32, ['總額 ≥ 500'], 'blue') + S.box(210, 80, 110, 32, ['是會員'], 'blue') +
    S.arr(160, 40, 110, 80, '') + S.arr(200, 40, 250, 80, '') + S.txt(180, 140, '規則：滿 500 且是會員 → 9 折', 'ts') + S.end,
    `rule = And(Gte("total", 500), IsMember())
if rule.interpret(order):
    order.apply_discount(0.9)`,
    ['樹的每個節點是一條小規則。', '根節點 And 要求左右都成立。', '規則要複雜到需要迴圈、變數時，應改用規則引擎。']);

})();
