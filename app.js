const COMMON_FIELDS = [
  '餐厅大类', '菜单分区', '菜名原文', '中文名', '类别', '菜品说明', '主要食材', '熟度参考', '价格信息', '需确认信息'
];

const CATEGORIES = [
  {
    id: 'washoku',
    nameZh: '和食 / 日本料理',
    nameJa: '和食・日本料理',
    tabelogHint: '和食 / 日本料理',
    summary: '适用于传统和食、割烹、会席、小料理等，需要强调季节感、做法与食材产地。',
    keywords: ['和食', '日本料理', '割烹', '会席', '懐石', '小料理', '煮物', '焼物', '八寸', 'お椀'],
    needIdentify: ['菜单分区（前菜/刺身/烧物/煮物/主食/甘味）', '季节食材', '具体烹调法', '单点/套餐/コース', '是否按时令变化'],
    needExplain: ['菜品属于哪一类和食工艺', '核心食材与季节性', '是否为套餐中一道', '是否有生食或酒渍风险'],
    riskSignals: ['造り', '昆布締め', '酢締め', '酒蒸し', '低温', '半生'],
    priceSignals: ['コース', 'おまかせ', '時価', '一品', '先付'],
    outputFields: [...COMMON_FIELDS, '时令信息', '套餐归属'],
    examples: ['会席套餐', '割烹单点', '季节八寸', '炊合せ'],
    promptNotes: ['优先识别套餐结构', '不要把套餐中的菜强行当单独价格菜']
  },
  {
    id: 'sushi',
    nameZh: '寿司 / 海鲜丼',
    nameJa: '寿司',
    tabelogHint: '寿司',
    summary: '重点识别握寿司、军舰、卷物、刺身、丼物、炙烤与腌渍等细分形式。',
    keywords: ['寿司', '鮨', '握り', 'にぎり', '軍艦', '巻物', 'ちらし', '丼', '刺身', '炙り', '漬け'],
    needIdentify: ['鱼种/贝类/甲壳类名称', '形式（握/军舰/卷/丼/刺身）', '数量（贯/切）', '炙烤/腌渍/熟成', '套餐与单点'],
    needExplain: ['原料是什么', '是生食还是炙烤', '适合第一次点单的组合', '是否为时价'],
    riskSignals: ['生', '炙り', '漬け', '白子', '雲丹', 'なめろう', '時価'],
    priceSignals: ['一貫', '二貫', '時価', 'おまかせ', '盛り合わせ'],
    outputFields: [...COMMON_FIELDS, '寿司形式', '鱼种/海鲜种类', '数量'],
    examples: ['握寿司', '海鲜丼', '刺身拼盘'],
    promptNotes: ['优先区分寿司形式和食材本体']
  },
  {
    id: 'seafood',
    nameZh: '海鲜 / 鱼介',
    nameJa: '海鮮・魚介',
    tabelogHint: '海鮮・魚介',
    summary: '识别鱼种、贝类、甲壳类、刺身/烧/煮/蒸等做法，以及时价和产地信息。',
    keywords: ['海鮮', '魚介', '刺身', '造り', '牡蠣', '貝', '蟹', '海老', '焼魚', '煮魚'],
    needIdentify: ['食材种类', '做法（刺身/炭烤/蒸/煮）', '产地或当日入荷', '时价/拼盘'],
    needExplain: ['是什么海鲜', '是生食还是熟食', '适合分享还是单点'],
    riskSignals: ['生', '造り', '酢締め', '時価', '白子'],
    priceSignals: ['時価', '盛り', '本日入荷'],
    outputFields: [...COMMON_FIELDS, '海鲜种类', '产地/入荷信息'],
    examples: ['刺身拼盘', '烤鱼头', '时令贝类'],
    promptNotes: ['海鲜类若出现時価，价格信息必须写成需确认']
  },
  {
    id: 'yakitori',
    nameZh: '烧鸟 / 鸡料理',
    nameJa: '焼き鳥',
    tabelogHint: '焼き鳥',
    summary: '重点识别鸡部位、串烧/小菜、盐烤/酱烤、低熟度与内脏风险。',
    keywords: ['焼き鳥', '焼鳥', 'ささみ', 'むね肉', 'もも肉', '白肝', 'レバー', 'ハツ', 'つくね', 'ねぎま'],
    needIdentify: ['部位', '串烧还是前菜', '盐/酱/芥末等调味', '是否可能低熟度', '套餐/おまかせ'],
    needExplain: ['是什么部位', '是否为内脏', '熟度风险', '第一次吃是否容易接受'],
    riskSignals: ['白肝', 'レバー', 'ハツ', '昆布締め', 'タルタル', '低温煮', 'たたき'],
    priceSignals: ['おまかせ', '本日串', '一串', '盛り合わせ'],
    outputFields: [...COMMON_FIELDS, '部位信息', '调味方式', '风险标签'],
    examples: ['串烧', '鸡白汤拉面', '鸡里脊前菜'],
    promptNotes: ['昆布締め/タルタル/和え不能直接断定熟度']
  },
  {
    id: 'yakiniku',
    nameZh: '烧肉 / ホルモン',
    nameJa: '焼肉・ホルモン',
    tabelogHint: '焼肉 / ホルモン',
    summary: '重点识别肉类部位、牛/猪/鸡、内脏、厚切/薄切、需要自行烤制的提示。',
    keywords: ['焼肉', 'ホルモン', 'カルビ', 'ロース', 'タン', 'ハラミ', 'ミノ', 'レバー', '盛り合わせ'],
    needIdentify: ['肉种（牛/猪/鸡）', '部位', '内脏与否', '腌味/盐味/酱味', '拼盘/套餐', '是否生肉上桌自行烤'],
    needExplain: ['是什么部位', '需不需要自行烤熟', '是否适合第一次点单', '拼盘组成'],
    riskSignals: ['ホルモン', '生', 'ユッケ', 'レバー', '刺し', '厚切り'],
    priceSignals: ['一皿', '盛り合わせ', '食べ放題', 'コース'],
    outputFields: [...COMMON_FIELDS, '肉种', '部位', '是否需自行烤'],
    examples: ['单点肉盘', '烧肉拼盘', '放题套餐'],
    promptNotes: ['区分可直接食用与需自行加热的项目']
  },
  {
    id: 'izakaya',
    nameZh: '居酒屋',
    nameJa: '居酒屋',
    tabelogHint: '居酒屋',
    summary: '菜单跨度大，重点在分区结构、下酒菜、小份分享菜、酒类与套餐。',
    keywords: ['居酒屋', '酒肴', '一品', 'お通し', '揚げ物', '焼き物', '〆', '酒'],
    needIdentify: ['菜单分区', '小菜/主菜/收尾', '下酒菜', '分享型菜品', '是否含酒精调味', '放题/套餐'],
    needExplain: ['这道菜大概是什么', '适合一个人还是分享', '是否为典型下酒菜', '是否有隐藏收费如お通し'],
    riskSignals: ['お通し', '酒盗', '珍味', '刺し', '炙り'],
    priceSignals: ['お通し', '飲み放題', 'コース', '本日のおすすめ'],
    outputFields: [...COMMON_FIELDS, '适合人数', '是否下酒菜'],
    examples: ['土豆沙拉', '炸鸡', '刺身', '收尾饭面'],
    promptNotes: ['优先理解分区结构，不要过度拟合单一料理类型']
  },
  {
    id: 'ramen',
    nameZh: '拉面 / 沾面 / 拌面',
    nameJa: 'ラーメン',
    tabelogHint: 'ラーメン',
    summary: '重点识别汤底、面型、加料、硬度、替玉与套餐。',
    keywords: ['ラーメン', 'つけ麺', 'まぜそば', '油そば', '豚骨', '醤油', '塩', '味噌', '替え玉'],
    needIdentify: ['汤底类型', '面类（拉面/沾面/拌面）', '加料', '面量/硬度', '套餐'],
    needExplain: ['风味是清爽还是浓厚', '适合谁', '是否可能含猪肉/蒜'],
    riskSignals: ['白子', 'にんにく', '脂多め', '替え玉'],
    priceSignals: ['大盛', '替え玉', 'セット', 'トッピング'],
    outputFields: [...COMMON_FIELDS, '汤底类型', '面类', '加料信息'],
    examples: ['味玉拉面', '叉烧拉面', '饺子套餐'],
    promptNotes: ['不要只翻译菜名，要解释汤底与加料']
  },
  {
    id: 'soba_udon',
    nameZh: '荞麦面 / 乌冬',
    nameJa: 'そば・うどん',
    tabelogHint: 'そば / うどん',
    summary: '重点识别冷热、汤/蘸汁、天妇罗搭配、面种与主打招牌。',
    keywords: ['そば', '蕎麦', 'うどん', 'ざる', 'かけ', 'ぶっかけ', '天ぷら', 'きつね'],
    needIdentify: ['荞麦/乌冬', '冷/热', '浇汤还是蘸汁', '搭配物（天妇罗/油豆腐/山药）'],
    needExplain: ['吃法', '冷热属性', '是否适合第一次点'],
    riskSignals: ['アレルギー', '山かけ', '生卵'],
    priceSignals: ['大盛', '並', '天ぷらセット'],
    outputFields: [...COMMON_FIELDS, '冷热属性', '面种', '配菜'],
    examples: ['ざるそば', '天妇罗乌冬'],
    promptNotes: ['冷热属性非常关键']
  },
  {
    id: 'unagi',
    nameZh: '鳗鱼 / 穴子',
    nameJa: 'うなぎ・穴子',
    tabelogHint: 'うなぎ',
    summary: '重点识别鳗鱼种类、重箱/丼、份量等级、白烧/蒲烧。',
    keywords: ['うなぎ', '鰻', '穴子', '蒲焼', '白焼', 'うな重', 'うな丼'],
    needIdentify: ['鳗鱼或穴子', '蒲烧/白烧', '重箱/丼', '份量等级（松竹梅/上特）'],
    needExplain: ['是什么形式', '酱味还是原味', '饭量与份量层级'],
    riskSignals: ['肝', '肝吸い', '時価'],
    priceSignals: ['松', '竹', '梅', '上', '特上'],
    outputFields: [...COMMON_FIELDS, '鳗鱼做法', '份量等级'],
    examples: ['蒲烧鳗鱼饭', '白烧鳗鱼'],
    promptNotes: ['份量等级需要解释，不要只直译']
  },
  {
    id: 'fried',
    nameZh: '天妇罗 / 炸物 / とんかつ / 串揚げ',
    nameJa: '天ぷら・とんかつ・串揚げ',
    tabelogHint: '天ぷら / とんかつ / 串揚げ',
    summary: '重点识别炸物类型、主料、蘸料、套餐结构与是否按件计价。',
    keywords: ['天ぷら', '天丼', 'とんかつ', '串揚げ', 'フライ', '海老フライ', 'ロースかつ'],
    needIdentify: ['炸物类型', '主料（猪/海鲜/蔬菜）', '套餐/定食', '件数或拼盘'],
    needExplain: ['是什么炸物', '是否偏油重', '搭配酱汁或盐'],
    riskSignals: ['半熟卵', '生パン粉', '揚げ出し'],
    priceSignals: ['定食', '盛り合わせ', '一本', '一枚'],
    outputFields: [...COMMON_FIELDS, '炸物类型', '主料', '套餐信息'],
    examples: ['炸猪排定食', '天妇罗拼盘'],
    promptNotes: ['区分单点、定食、丼物']
  },
  {
    id: 'nabe',
    nameZh: '锅物 / しゃぶしゃぶ / すき焼き / おでん',
    nameJa: '鍋・しゃぶしゃぶ',
    tabelogHint: '鍋 / しゃぶしゃぶ / もつ鍋',
    summary: '重点识别锅底、主料、人数、追加配菜和收尾主食。',
    keywords: ['鍋', 'しゃぶしゃぶ', 'すき焼き', 'もつ鍋', '水炊き', 'おでん', '〆', '追加'],
    needIdentify: ['锅型', '主料', '适用人数', '追加菜', '收尾饭面'],
    needExplain: ['是自己煮还是上桌即食', '适合几人', '收尾怎么点'],
    riskSignals: ['生卵', '半生', 'もつ', '内脏'],
    priceSignals: ['一人前', '二人前', '追加', 'コース'],
    outputFields: [...COMMON_FIELDS, '锅型', '适用人数', '追加选项'],
    examples: ['水炊き', '寿喜烧', '关东煮'],
    promptNotes: ['人数和追加选项必须单独识别']
  },
  {
    id: 'okonomiyaki',
    nameZh: '大阪烧 / 文字烧',
    nameJa: 'お好み焼き・もんじゃ焼き',
    tabelogHint: 'お好み焼き / もんじゃ焼き',
    summary: '重点识别基础口味、加料、自行煎制与店员代烤说明。',
    keywords: ['お好み焼き', 'もんじゃ', '豚玉', 'ミックス', '焼きそば', 'ねぎ焼き'],
    needIdentify: ['大阪烧/文字烧/炒面', '主料', '是否混合口味', '是否自行制作'],
    needExplain: ['菜的基础结构', '适合分享', '酱料/蛋黄酱/青海苔等配料'],
    riskSignals: ['生地', '半熟卵', 'もち', 'チーズ'],
    priceSignals: ['トッピング', 'ミックス', '大盛'],
    outputFields: [...COMMON_FIELDS, '面糊/炒面类型', '主要加料', '是否适合分享'],
    examples: ['豚玉', '海鲜文字烧'],
    promptNotes: ['用户通常不知道豚玉是什么，要解释为猪肉大阪烧']
  },
  {
    id: 'italian',
    nameZh: '意大利料理 / 披萨 / 意面',
    nameJa: 'イタリアン・パスタ・ピザ',
    tabelogHint: 'イタリアン / パスタ / ピザ',
    summary: '重点识别前菜、意面、披萨、主菜、套餐和食材风格。',
    keywords: ['イタリアン', 'パスタ', 'ピザ', 'カルパッチョ', 'リゾット', '前菜', 'メイン'],
    needIdentify: ['前菜/意面/披萨/主菜/甜品', '酱底', '肉类/海鲜/奶酪', '套餐结构'],
    needExplain: ['是哪种意式菜', '风味偏奶香/番茄/清淡', '适合分享还是单人'],
    riskSignals: ['カルパッチョ', '生ハム', '半熟卵'],
    priceSignals: ['ランチセット', 'コース', '前菜盛り'],
    outputFields: [...COMMON_FIELDS, '意式菜型', '酱底', '是否适合分享'],
    examples: ['玛格丽特披萨', '番茄意面'],
    promptNotes: ['遇到外来语时尽量给中文常见叫法']
  },
  {
    id: 'western',
    nameZh: '洋食 / 法餐 / Bistro / Steak',
    nameJa: '洋食・フレンチ・ビストロ',
    tabelogHint: '洋食 / フレンチ / ビストロ / ステーキ / ハンバーグ',
    summary: '重点识别西式主菜、汉堡排、牛排、欧风酱汁与套餐。',
    keywords: ['洋食', 'フレンチ', 'ビストロ', 'ステーキ', 'ハンバーグ', 'オムライス', 'グラタン'],
    needIdentify: ['主菜类型', '酱汁/配菜', '套餐结构', '熟度（牛排）'],
    needExplain: ['是什么经典洋食', '是偏日式还是偏法式', '熟度/份量'],
    riskSignals: ['レア', 'ミディアム', 'タルタル', '半熟'],
    priceSignals: ['ランチ', 'セット', 'コース', 'g'],
    outputFields: [...COMMON_FIELDS, '西式菜型', '熟度/酱汁'],
    examples: ['汉堡排', '欧姆蛋包饭', '牛排'],
    promptNotes: ['牛排熟度必须单独说明']
  },
  {
    id: 'chinese',
    nameZh: '中华料理 / 饺子',
    nameJa: '中華料理・餃子',
    tabelogHint: '中華料理 / 餃子',
    summary: '重点识别川/粤/台式风格、饺子/点心/炒菜/面饭等结构。',
    keywords: ['中華', '餃子', '麻婆', '炒飯', '点心', '担々麺', '小籠包', '回鍋肉'],
    needIdentify: ['菜系风格', '点心/主菜/主食', '辣度', '是否适合分享'],
    needExplain: ['是什么类型中餐', '辣度如何', '是单人饭面还是合菜'],
    riskSignals: ['激辛', '麻辣', '酒蒸し', '紹興酒'],
    priceSignals: ['定食', 'ランチ', 'セット', 'コース'],
    outputFields: [...COMMON_FIELDS, '菜系风格', '辣度', '适合人数'],
    examples: ['麻婆豆腐', '煎饺', '炒饭'],
    promptNotes: ['日本中華常有定食和小份单人化菜单']
  },
  {
    id: 'korean',
    nameZh: '韩国料理',
    nameJa: '韓国料理',
    tabelogHint: '韓国料理',
    summary: '重点识别烤肉/汤锅/石锅拌饭/韩式小菜，及辣度与发酵风味。',
    keywords: ['韓国料理', 'チゲ', 'ビビンバ', 'サムギョプサル', 'キムチ', '冷麺', 'スンドゥブ'],
    needIdentify: ['主菜类型', '辣度', '发酵类配菜', '套餐/拼盘'],
    needExplain: ['是什么韩餐', '是重口还是清爽', '是否适合分享'],
    riskSignals: ['激辛', '生', 'ユッケ'],
    priceSignals: ['セット', '食べ放題', '一人前'],
    outputFields: [...COMMON_FIELDS, '韩餐类型', '辣度', '发酵/配菜信息'],
    examples: ['参鸡汤', '泡菜锅', '石锅拌饭'],
    promptNotes: ['辣度说明优先级高']
  },
  {
    id: 'asian_ethnic_curry',
    nameZh: '亚洲 / 民族料理 / 咖喱',
    nameJa: 'タイ料理・カレー・アジアエスニック',
    tabelogHint: 'タイ料理 / カレー / アジア・エスニック',
    summary: '重点识别国家风格、香料、主食搭配和辣度。',
    keywords: ['タイ料理', 'カレー', 'ナン', 'ビリヤニ', 'ガパオ', 'フォー', 'エスニック'],
    needIdentify: ['国家风格', '主食（饭/饼/面）', '咖喱/汤/炒菜', '辣度与香料'],
    needExplain: ['是什么国家风味', '辣不辣', '搭配什么主食'],
    riskSignals: ['激辛', 'パクチー', 'ココナッツ', 'ナッツ'],
    priceSignals: ['セット', 'ランチ', 'コンボ'],
    outputFields: [...COMMON_FIELDS, '国家风格', '辣度', '主食搭配'],
    examples: ['印度咖喱', '泰式炒河', '越南河粉'],
    promptNotes: ['国家风格要优先给出中文常用叫法']
  },
  {
    id: 'cafe',
    nameZh: '咖啡 / 喫茶店',
    nameJa: 'カフェ・喫茶店',
    tabelogHint: 'カフェ / 喫茶店',
    summary: '重点识别咖啡饮品、早餐/轻食、甜点、套餐时段和加料选项。',
    keywords: ['カフェ', '喫茶店', 'コーヒー', 'ラテ', 'モーニング', 'サンド', 'トースト', 'プリン'],
    needIdentify: ['饮品/甜点/轻食/早餐', '冷热', '加奶/糖/豆乳', '时段限定'],
    needExplain: ['是什么饮品或轻食', '适合早餐/下午茶', '是否含咖啡因'],
    riskSignals: ['アルコール', 'エスプレッソ', '生クリーム'],
    priceSignals: ['モーニング', 'セット', '追加'],
    outputFields: [...COMMON_FIELDS, '饮品类型', '冷热属性', '时段限定'],
    examples: ['手冲咖啡', '早餐吐司套餐'],
    promptNotes: ['区分饮品与食物']
  },
  {
    id: 'sweets_bakery',
    nameZh: '甜品 / 面包 / 蛋糕',
    nameJa: 'スイーツ・パン・ケーキ',
    tabelogHint: 'スイーツ / パン / ケーキ',
    summary: '重点识别蛋糕、烘焙、季节限定、尺寸与口味。',
    keywords: ['スイーツ', 'ケーキ', 'パン', 'クロワッサン', 'タルト', 'シュー', 'ショコラ', '季節'],
    needIdentify: ['甜品/面包类型', '口味', '尺寸/整块/单片', '季节限定'],
    needExplain: ['这是什么甜品', '风味重点', '适合堂食还是外带'],
    riskSignals: ['酒', 'ラム', 'ナッツ', '生クリーム'],
    priceSignals: ['テイクアウト', 'ホール', 'ピース'],
    outputFields: [...COMMON_FIELDS, '甜品/面包类型', '尺寸', '是否季节限定'],
    examples: ['草莓蛋糕', '可颂', '水果塔'],
    promptNotes: ['尺寸与外带信息很重要']
  },
  {
    id: 'bar',
    nameZh: '酒吧 / 清酒 / 葡萄酒',
    nameJa: 'バー・お酒',
    tabelogHint: 'バー・お酒',
    summary: '重点识别酒类清单、杯/瓶/套餐、下酒小食和 charge 类收费。',
    keywords: ['バー', 'ウイスキー', 'ワイン', '日本酒', '焼酎', 'カクテル', 'チャージ', 'おつまみ'],
    needIdentify: ['酒种', '杯/瓶/shot', '年份/产地', '小食', 'charge/couvert'],
    needExplain: ['是什么酒', '是杯卖还是瓶卖', '有没有额外座位费'],
    riskSignals: ['チャージ', 'サービス料', 'アルコール度数'],
    priceSignals: ['glass', 'bottle', 'shot', 'チャージ'],
    outputFields: [...COMMON_FIELDS, '酒种', '售卖单位', '是否有额外收费'],
    examples: ['威士忌单杯', '清酒利酒套餐'],
    promptNotes: ['价格单位必须写清楚']
  }
];

const DEMO_TEXT = `前菜・一品料理
白肝のパテ（トリュフがけもできます）
限定 白肝の低温煮
むね肉の昆布締め
もも肉のわさび焼き
ささみとアボカドのタルタル
ささみの辛味おろし和え
野生クレソンのグリーンサラダ
三種の芋のポテトサラダ
350円〜
〆
鶏白湯ラーメン
親子丼
土鍋ご飯（四十分程かかります）
鶏と筍の土鍋ご飯
甘味
自家製 季節のシャーベット`;

const categorySearch = document.getElementById('categorySearch');
const categoryCount = document.getElementById('categoryCount');
const categoryList = document.getElementById('categoryList');
const modeSelect = document.getElementById('modeSelect');
const imageInput = document.getElementById('imageInput');
const ocrBtn = document.getElementById('ocrBtn');
const demoBtn = document.getElementById('demoBtn');
const menuText = document.getElementById('menuText');
const analyzeBtn = document.getElementById('analyzeBtn');
const clearBtn = document.getElementById('clearBtn');
const ocrStatus = document.getElementById('ocrStatus');
const selectedCategoryBadge = document.getElementById('selectedCategoryBadge');
const rankingList = document.getElementById('rankingList');
const schemaPreview = document.getElementById('schemaPreview');
const categoryDetail = document.getElementById('categoryDetail');
const candidateLines = document.getElementById('candidateLines');
const resultJson = document.getElementById('resultJson');
const copySchemaBtn = document.getElementById('copySchemaBtn');
const copyJsonBtn = document.getElementById('copyJsonBtn');

let selectedCategoryId = CATEGORIES[0].id;
let filteredCategories = [...CATEGORIES];

init();

function init() {
  populateModeSelect();
  renderCategoryList();
  setSelectedCategory(selectedCategoryId);

  categorySearch.addEventListener('input', renderCategoryList);
  analyzeBtn.addEventListener('click', analyzeMenuText);
  demoBtn.addEventListener('click', () => {
    menuText.value = DEMO_TEXT;
    analyzeMenuText();
  });
  clearBtn.addEventListener('click', clearAll);
  ocrBtn.addEventListener('click', handleOCR);
  copySchemaBtn.addEventListener('click', copySchema);
  copyJsonBtn.addEventListener('click', copyJson);
}

function populateModeSelect() {
  CATEGORIES.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat.id;
    option.textContent = `手动指定：${cat.nameZh}`;
    modeSelect.appendChild(option);
  });
}

function renderCategoryList() {
  const keyword = categorySearch.value.trim().toLowerCase();
  filteredCategories = CATEGORIES.filter(cat => {
    const haystack = [
      cat.nameZh,
      cat.nameJa,
      cat.tabelogHint,
      cat.summary,
      ...cat.keywords,
      ...cat.examples
    ].join(' ').toLowerCase();
    return haystack.includes(keyword);
  });

  categoryCount.textContent = `共 ${filteredCategories.length} 个分类`;
  categoryList.innerHTML = '';

  filteredCategories.forEach(cat => {
    const el = document.createElement('div');
    el.className = `category-item ${cat.id === selectedCategoryId ? 'active' : ''}`;
    el.innerHTML = `
      <div class="title">${escapeHtml(cat.nameZh)}</div>
      <div class="meta">${escapeHtml(cat.nameJa)} · ${escapeHtml(cat.tabelogHint)}</div>
    `;
    el.addEventListener('click', () => setSelectedCategory(cat.id));
    categoryList.appendChild(el);
  });
}

function setSelectedCategory(id) {
  const cat = CATEGORIES.find(c => c.id === id) || CATEGORIES[0];
  selectedCategoryId = cat.id;
  selectedCategoryBadge.textContent = cat.nameZh;
  schemaPreview.textContent = JSON.stringify(cat.outputFields, null, 2);
  categoryDetail.innerHTML = buildCategoryDetailHTML(cat);
  renderCategoryList();
}

function buildCategoryDetailHTML(cat) {
  return `
    <div class="detail-grid">
      <div class="detail-block subtle-box">
        <h3>分类说明</h3>
        <p>${escapeHtml(cat.summary)}</p>
        <div class="label">关键词</div>
        <div class="keyword-list">
          ${cat.keywords.map(k => `<span class="keyword-tag">${escapeHtml(k)}</span>`).join('')}
        </div>
      </div>
      <div class="detail-block subtle-box">
        <h3>所需识别</h3>
        <ul>${cat.needIdentify.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
      <div class="detail-block subtle-box">
        <h3>所需介绍</h3>
        <ul>${cat.needExplain.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
      <div class="detail-block subtle-box">
        <h3>风险信号</h3>
        <ul>${cat.riskSignals.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
      <div class="detail-block subtle-box">
        <h3>价格 / 点单信号</h3>
        <ul>${cat.priceSignals.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
      <div class="detail-block subtle-box">
        <h3>推荐输出字段</h3>
        <ul>${cat.outputFields.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
    </div>
  `;
}

function analyzeMenuText() {
  const text = menuText.value.trim();
  if (!text) {
    ocrStatus.textContent = '请先输入菜单文本或先做 OCR。';
    return;
  }

  const manual = modeSelect.value !== 'auto';
  const ranking = manual ? rankCategories(text, selectedCategoryId) : rankCategories(text);
  const top = manual ? CATEGORIES.find(c => c.id === modeSelect.value) : (ranking[0]?.category || CATEGORIES[0]);

  setSelectedCategory(top.id);
  renderRanking(ranking, top.id);

  const candidates = extractCandidateLines(text, top);
  renderCandidateLines(candidates);

  const output = buildStructuredPreview(text, top, candidates, ranking);
  resultJson.textContent = JSON.stringify(output, null, 2);
  ocrStatus.textContent = `已完成分析：${top.nameZh}`;
}

function rankCategories(text, forceId = null) {
  const normalized = normalizeText(text);

  let ranking = CATEGORIES.map(cat => {
    let score = 0;
    const hits = [];
    cat.keywords.forEach(keyword => {
      if (normalized.includes(normalizeText(keyword))) {
        score += keyword.length >= 3 ? 4 : 2;
        hits.push(keyword);
      }
    });

    if (forceId && cat.id === forceId) score += 1000;

    return { category: cat, score, hits };
  });

  ranking = ranking
    .filter(item => forceId ? item.category.id === forceId || item.score > 0 : item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!ranking.length && forceId) {
    const cat = CATEGORIES.find(c => c.id === forceId);
    return [{ category: cat, score: 1000, hits: [] }];
  }

  if (!ranking.length) {
    return [{ category: CATEGORIES[0], score: 0, hits: [] }];
  }

  return ranking.slice(0, 5);
}

function renderRanking(ranking, activeId) {
  rankingList.innerHTML = '';
  ranking.forEach(item => {
    const el = document.createElement('div');
    el.className = 'ranking-item';
    el.innerHTML = `
      <div>
        <div><strong>${escapeHtml(item.category.nameZh)}</strong></div>
        <div class="small muted">命中关键词：${escapeHtml(item.hits.join('、') || '无明显关键词')}</div>
      </div>
      <div class="score">Score ${item.score}</div>
    `;
    if (item.category.id === activeId) el.style.borderColor = '#b5c2ff';
    el.addEventListener('click', () => setSelectedCategory(item.category.id));
    rankingList.appendChild(el);
  });
}

function extractCandidateLines(text, category) {
  const lines = text
    .split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean)
    .filter(line => /[\u3040-\u30ff\u3400-\u9fffA-Za-z]/.test(line));

  const seen = new Set();
  const candidates = [];

  lines.forEach(line => {
    if (line.length < 2 || line.length > 80) return;

    const priceMatch = line.match(/(?:¥|￥)?\s?(\d{2,5})\s*円?/);
    const looksLikeSection = category.keywords.some(k => line.includes(k)) && line.length < 16;
    const normalizedLine = line.replace(/\s+/g, ' ');
    if (seen.has(normalizedLine)) return;

    const shouldKeep = priceMatch || /[ぁ-んァ-ン一-龥]/.test(line);
    if (!shouldKeep) return;

    seen.add(normalizedLine);

    candidates.push({
      raw: line,
      price: priceMatch ? `${priceMatch[1]}円` : '',
      looksLikeSection,
      inferredType: inferLineType(line, category)
    });
  });

  return candidates.slice(0, 40);
}

function inferLineType(line, category) {
  const l = line;
  if (/サラダ|salad/i.test(l)) return '沙拉';
  if (/甘味|シャーベット|ケーキ|スイーツ|プリン/.test(l)) return '甜品';
  if (/ラーメン|丼|カレー|ご飯|うどん|そば/.test(l)) return '主食';
  if (/焼|炭焼|グリル|ロースト|蒲焼/.test(l)) return '烤物';
  if (/揚|フライ|天ぷら|とんかつ|唐揚げ/.test(l)) return '炸物';
  if (/刺|造り|タルタル|昆布締め|たたき/.test(l)) return '低熟度料理可能';
  if (/前菜|一品|パテ|和え|冷/.test(l)) return '前菜';
  return category.outputFields.includes('锅型') ? '其他' : '前菜';
}

function renderCandidateLines(lines) {
  candidateLines.innerHTML = '';
  if (!lines.length) {
    candidateLines.innerHTML = '<div class="muted small">没有提取到明显的候选菜单行。</div>';
    return;
  }

  lines.forEach(item => {
    const el = document.createElement('div');
    el.className = 'candidate-line';
    el.innerHTML = `
      <div class="line-main">${escapeHtml(item.raw)}</div>
      <div class="line-sub">推测类别：${escapeHtml(item.inferredType)}${item.price ? ` · 价格：${escapeHtml(item.price)}` : ''}${item.looksLikeSection ? ' · 可能是分区标题' : ''}</div>
    `;
    candidateLines.appendChild(el);
  });
}

function buildStructuredPreview(text, category, candidates, ranking) {
  return {
    selectedCategory: {
      id: category.id,
      nameZh: category.nameZh,
      nameJa: category.nameJa,
      tabelogHint: category.tabelogHint
    },
    categoryRanking: ranking.map(item => ({
      id: item.category.id,
      nameZh: item.category.nameZh,
      score: item.score,
      hits: item.hits
    })),
    extractionGuide: {
      needIdentify: category.needIdentify,
      needExplain: category.needExplain,
      riskSignals: category.riskSignals,
      priceSignals: category.priceSignals,
      outputFields: category.outputFields,
      promptNotes: category.promptNotes
    },
    candidateLines: candidates,
    originalTextSample: text.slice(0, 4000)
  };
}

async function handleOCR() {
  const file = imageInput.files[0];
  if (!file) {
    ocrStatus.textContent = '请先选择图片。';
    return;
  }

  ocrStatus.textContent = 'OCR 处理中，请稍候…（本地浏览器运行，首次会稍慢）';
  ocrBtn.disabled = true;

  try {
    const { data: { text } } = await Tesseract.recognize(file, 'jpn+eng', {
      logger: m => {
        if (m.status === 'recognizing text') {
          ocrStatus.textContent = `OCR 处理中… ${Math.round((m.progress || 0) * 100)}%`;
        }
      }
    });

    menuText.value = text.trim();
    ocrStatus.textContent = 'OCR 完成，已填入菜单文本框。现在可以点击“分析菜单文本”。';
  } catch (err) {
    console.error(err);
    ocrStatus.textContent = 'OCR 失败，请换一张更清晰、正向、对比度更高的菜单图。';
  } finally {
    ocrBtn.disabled = false;
  }
}

function copySchema() {
  navigator.clipboard.writeText(schemaPreview.textContent || '').then(() => {
    ocrStatus.textContent = '字段清单已复制。';
  });
}

function copyJson() {
  navigator.clipboard.writeText(resultJson.textContent || '').then(() => {
    ocrStatus.textContent = '结构化 JSON 已复制。';
  });
}

function clearAll() {
  imageInput.value = '';
  menuText.value = '';
  rankingList.innerHTML = '';
  candidateLines.innerHTML = '';
  resultJson.textContent = '';
  ocrStatus.textContent = '已清空。';
}

function normalizeText(text) {
  return String(text).toLowerCase().replace(/\s+/g, '');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
