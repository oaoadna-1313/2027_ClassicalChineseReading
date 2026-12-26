// 挑戰百篇《樂府詩》文言文閱讀測驗 - 全站卷軸設定與學習錦囊資料
window.YUEFU_VOLUMES = [
  {
    vol: 1,
    code: "卷一",
    title: "漢魏民歌・田園風物與勸學篇",
    subtitle: "江南採蓮、長歌惜時、敕勒草原與子夜四季清歌",
    era: "兩漢至南北朝",
    difficultyLabel: "入門啟蒙",
    color: "#6b21a8",
    badgeBg: "#f3e8ff",
    icon: "music",
    rangeText: "第 01–10 篇"
  },
  {
    vol: 2,
    code: "卷二",
    title: "漢代樂府・民生疾苦與寫實篇",
    subtitle: "十五從軍、戰城南哀歌、二桃殺三士與上邪深誓",
    era: "兩漢民歌",
    difficultyLabel: "入門進階",
    color: "#991b1b",
    badgeBg: "#fee2e2",
    icon: "flame",
    rangeText: "第 11–20 篇"
  },
  {
    vol: 3,
    code: "卷三",
    title: "漢代樂府・敘事經典與人物篇",
    subtitle: "羅敷採桑、羽林郎、孔雀東南飛與雙鯉寄情",
    era: "兩漢敘事詩",
    difficultyLabel: "進階實戰",
    color: "#0f766e",
    badgeBg: "#ccfbf1",
    icon: "book-open",
    rangeText: "第 21–30 篇"
  },
  {
    vol: 4,
    code: "卷四",
    title: "漢代樂府・生命哲思與行旅篇",
    subtitle: "薤露悲歌、瓜田李下、猛虎守節與遊子懷鄉",
    era: "兩漢雜曲",
    difficultyLabel: "進階實戰",
    color: "#4338ca",
    badgeBg: "#e0e7ff",
    icon: "compass",
    rangeText: "第 31–40 篇"
  },
  {
    vol: 5,
    code: "卷五",
    title: "建安樂府・三曹雄渾與風骨篇",
    subtitle: "短歌行、觀滄海、龜雖壽、燕歌行與白馬俠氣",
    era: "東漢末至曹魏",
    difficultyLabel: "進階精研",
    color: "#7c2d12",
    badgeBg: "#ffedd5",
    icon: "swords",
    rangeText: "第 41–50 篇"
  },
  {
    vol: 6,
    code: "卷六",
    title: "南北朝歌・木蘭豪氣與清商篇",
    subtitle: "木蘭代父從軍、企喻尚武、隴頭悲笛與江南雙關",
    era: "南北朝民歌",
    difficultyLabel: "會考精熟",
    color: "#9f1239",
    badgeBg: "#ffe4e6",
    icon: "shield",
    rangeText: "第 51–60 篇"
  },
  {
    vol: 7,
    code: "卷七",
    title: "六朝清商・文人擬古樂府篇",
    subtitle: "鮑照行路難、謝朓玉階怨、梅花傲霜與關山明月",
    era: "六朝至盛唐承傳",
    difficultyLabel: "會考精熟",
    color: "#1e40af",
    badgeBg: "#dbeafe",
    icon: "feather",
    rangeText: "第 61–70 篇"
  },
  {
    vol: 8,
    code: "卷八",
    title: "盛唐樂府・李白豪邁與邊塞篇",
    subtitle: "將進酒、行路難、青梅竹馬、出塞與涼州雄風",
    era: "盛唐氣象",
    difficultyLabel: "會考高頻",
    color: "#b45309",
    badgeBg: "#fef3c7",
    icon: "crown",
    rangeText: "第 71–80 篇"
  },
  {
    vol: 9,
    code: "卷九",
    title: "中唐新樂府・民生關懷與諷諭篇",
    subtitle: "遊子吟、賣炭翁、觀刈麥、節婦吟與憫農仁心",
    era: "中唐新樂府運動",
    difficultyLabel: "會考高頻",
    color: "#047857",
    badgeBg: "#d1fae5",
    icon: "heart-handshake",
    rangeText: "第 81–90 篇"
  },
  {
    vol: 10,
    code: "卷十",
    title: "唐代遺韻・邊塞悲壯與詠史篇",
    subtitle: "高適燕歌行、岑參詠雪、杜甫石壕吏與金縷惜時",
    era: "盛唐至中晚唐",
    difficultyLabel: "會考挑戰",
    color: "#6d28d9",
    badgeBg: "#ede9fe",
    icon: "award",
    rangeText: "第 91–100 篇"
  }
];

// 闖關詩樂稱號晉升體系（依過關篇數晉升）
window.YUEFU_RANKS = [
  { minCleared: 0, title: "採風歌童", badge: "初聞清商", desc: "翻開百篇《樂府詩》第一頁，傾聽漢魏唐宋的千年歌聲！" },
  { minCleared: 5, title: "協律學徒", badge: "初諳聲韻", desc: "已掌握樂府民歌節奏與基本字義，閱讀古詩越來越得心應手。" },
  { minCleared: 15, title: "清商雅客", badge: "遍覽古辭", desc: "通曉漢樂府寫實與江南雙關，開始展現細膩的詩意鑑賞力。" },
  { minCleared: 30, title: "樂府典簿", badge: "熟稔漢魏", desc: "跨過三成大關！敘事長詩與人物烘托手法已難不倒你。" },
  { minCleared: 50, title: "太常樂正", badge: "半百達人", desc: "完成半百挑戰！三曹建安風骨與樂府閱讀功力達會考精熟水準。" },
  { minCleared: 70, title: "建安才士", badge: "風骨凜然", desc: "南北朝民歌與六朝文人擬古盡收眼底，具備高階推論實力。" },
  { minCleared: 90, title: "采詩宗匠", badge: "詞韻兼通", desc: "逼近百篇巔峰！兼具文心與史識，會考古典詩歌穩操勝券。" },
  { minCleared: 100, title: "樂府大宗師", badge: "百篇稱霸", desc: "百篇《樂府詩》全數通關！感於哀樂、緣事而發，榮登最高詩樂殿堂！" }
];

// 學思軒《樂府詩》會考五大破題錦囊
window.YUEFU_STRATEGY_GUIDE = [
  {
    num: "訣竅一",
    title: "辨明樂府體裁，先看詩題與時代背景",
    color: "purple",
    summary: "樂府詩原為配樂歌唱的詩歌，題目常帶有「歌、行、曲、辭、吟、引、謠」等標誌。",
    steps: [
      "漢樂府多「感於哀樂，緣事而發」，善寫平民生活與反戰寫實；建安三曹多抒壯志悲慨；中唐新樂府（白居易、杜甫等）則「文章合為時而著，歌詩合為事而作」，重在針砭時弊。",
      "閱讀前先看「出處與作者」，就能迅速預判這首詩的核心主旨偏向勸學惜時、征戰思鄉，還是反映民生疾苦！"
    ]
  },
  {
    num: "訣竅二",
    title: "抓住「起興、雙關、頂真」三大民歌修辭",
    color: "amber",
    summary: "樂府民歌口語活潑、音韻動聽，會考最常針對民歌特有的修辭手法命題。",
    steps: [
      "「起興」：先言他物以引起所詠之詞，如〈孔雀東南飛〉以孔雀徘徊引出夫妻離散、〈飲馬長城窟行〉以青草綿綿引出綿長思念。",
      "「諧音雙關」：南朝民歌與〈竹枝詞〉最愛運用諧音，如「蓮子」諧音「憐子」、「無晴」諧音「無情」、「絲」諧音「思」，答題時務必同時看懂字面與雙關義！"
    ]
  },
  {
    num: "訣竅三",
    title: "辨析敘事視角、對話轉換與側面烘托",
    color: "emerald",
    summary: "樂府敘事詩（如〈陌上桑〉〈木蘭詩〉〈十五從軍征〉〈賣炭翁〉）常透過對話與動作展現人物性格。",
    steps: [
      "詩中常省略「某人曰」，遇問答句須依語氣與稱謂判斷說話者（例如〈陌上桑〉使君與羅敷對話、〈十五從軍征〉老兵與鄉鄰對話）。",
      "留意「側面烘托」：不直接說主角多美或多強，而是描寫旁人反應（如行者見羅敷「下擔捋髭鬚」），這是會考修辭與寫作手法高頻考點！"
    ]
  },
  {
    num: "訣竅四",
    title: "掌握古典意象密碼，一秒看穿詩人情感",
    color: "indigo",
    summary: "樂府詩中的自然景物絕非單純寫景，往往承載特定的文化象徵與情感寄託。",
    steps: [
      "楊柳／折柳＝離別思鄉；明月／擣衣＝思念遠人；松柏／梅花＝堅貞不屈；鴻雁／雙鯉魚＝書信傳情；朝露／流水＝光陰易逝。",
      "遇「以樂景寫哀情」或「對比反襯」（如〈賣炭翁〉「心憂炭賤願天寒」、〈燕歌行〉「戰士軍前半死生，美人帳下猶歌舞」），對比越強烈，諷諭與悲憤越深！"
    ]
  },
  {
    num: "訣竅五",
    title: "破解古今異義、互文與通假字陷阱",
    color: "rose",
    summary: "樂府詩保留許多漢唐口語與精鍊文法，會考字詞辨義題最常從此處設下誘答選項。",
    steps: [
      "「互文見義」：如〈木蘭詩〉「東市買駿馬，西市買鞍韉」「將軍百戰死，壯士十年歸」、〈出塞〉「秦時明月漢時關」，切忌逐字死板拆解，必須上下句合併理解！",
      "「古今異義與通假」：如「見牛羊」的「見」通「現」（顯現）、「可憐」多指「可愛／值得憐惜」、「走」指「奔跑」、「但」指「只／僅」，務必帶回詩句語境驗證。"
    ]
  }
];

// 全域百篇資料陣列初始化（由 vol01.js ~ vol10.js 依序註冊）
window.YUEFU_PASSAGES = window.YUEFU_PASSAGES || [];
