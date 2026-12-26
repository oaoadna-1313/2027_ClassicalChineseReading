// 挑戰百篇近體詩文言文閱讀測驗 - 全站卷軸設定與學習錦囊資料
window.JINTISHI_VOLUMES = [
  {
    vol: 1,
    code: "卷一",
    title: "五絕・山水田園與禪意篇",
    subtitle: "登鸛雀樓、春曉、鹿柴、鳥鳴澗、江雪與獨坐敬亭山",
    era: "盛唐至中唐五絕",
    difficultyLabel: "入門啟蒙",
    color: "#312e81",
    badgeBg: "#e0e7ff",
    icon: "mountain",
    rangeText: "第 01–10 篇"
  },
  {
    vol: 2,
    code: "卷二",
    title: "五絕・邊塞懷古與人間百味",
    subtitle: "問劉十九、塞下曲、新嫁娘詞、八陣圖與登樂遊原",
    era: "盛唐至晚唐五絕",
    difficultyLabel: "入門進階",
    color: "#be123c",
    badgeBg: "#ffe4e6",
    icon: "flame",
    rangeText: "第 11–20 篇"
  },
  {
    vol: 3,
    code: "卷三",
    title: "七絕・送別友情與旅思愁情",
    subtitle: "黃鶴樓送孟浩然、渭城曲、早發白帝城、楓橋夜泊與夜雨寄北",
    era: "盛唐至晚唐七絕",
    difficultyLabel: "入門進階",
    color: "#0f766e",
    badgeBg: "#ccfbf1",
    icon: "compass",
    rangeText: "第 21–30 篇"
  },
  {
    vol: 4,
    code: "卷四",
    title: "七絕・盛唐邊塞與懷古詠史",
    subtitle: "涼州詞、出塞、從軍行、烏衣巷、赤壁、泊秦淮與賈生",
    era: "唐代邊塞與詠史",
    difficultyLabel: "進階實戰",
    color: "#9a3412",
    badgeBg: "#ffedd5",
    icon: "shield",
    rangeText: "第 31–40 篇"
  },
  {
    vol: 5,
    code: "卷五",
    title: "七絕・宋詩理趣與四季詠物",
    subtitle: "山行、絕句、題西林壁、飲湖上、泊船瓜洲與觀書有感",
    era: "唐宋寫景與說理",
    difficultyLabel: "進階實戰",
    color: "#047857",
    badgeBg: "#d1fae5",
    icon: "leaf",
    rangeText: "第 41–50 篇"
  },
  {
    vol: 6,
    code: "卷六",
    title: "五律・山水田園與自然意境",
    subtitle: "過故人莊、山居秋暝、終南別業、使至塞上與春夜喜雨",
    era: "唐代山水五律",
    difficultyLabel: "進階精研",
    color: "#1d4ed8",
    badgeBg: "#dbeafe",
    icon: "trees",
    rangeText: "第 51–60 篇"
  },
  {
    vol: 7,
    code: "卷七",
    title: "五律・送別羈旅與漂泊抒懷",
    subtitle: "送杜少府、送友人、旅夜書懷、春望與登岳陽樓",
    era: "初唐至盛唐五律",
    difficultyLabel: "會考精熟",
    color: "#6d28d9",
    badgeBg: "#ede9fe",
    icon: "feather",
    rangeText: "第 61–70 篇"
  },
  {
    vol: 8,
    code: "卷八",
    title: "五律・詠物托志與酬贈雅集",
    subtitle: "在獄詠蟬、孤雁、酬張少府、蜀先主廟與漢江臨眺",
    era: "初唐至中唐五律",
    difficultyLabel: "會考精熟",
    color: "#b45309",
    badgeBg: "#fef3c7",
    icon: "scroll-text",
    rangeText: "第 71–80 篇"
  },
  {
    vol: 9,
    code: "卷九",
    title: "七律・盛唐氣象與杜甫史詩",
    subtitle: "黃鶴樓、登金陵鳳凰臺、客至、聞官軍、登高與蜀相",
    era: "盛唐七律巔峰",
    difficultyLabel: "會考高頻",
    color: "#9f1239",
    badgeBg: "#fce7f3",
    icon: "crown",
    rangeText: "第 81–90 篇"
  },
  {
    vol: 10,
    code: "卷十",
    title: "七律・中晚唐深情與兩宋名律",
    subtitle: "錢塘湖春行、酬樂天、無題、錦瑟、遊山西村與過零丁洋",
    era: "中晚唐至南宋七律",
    difficultyLabel: "會考挑戰",
    color: "#4338ca",
    badgeBg: "#e0e7ff",
    icon: "award",
    rangeText: "第 91–100 篇"
  }
];

// 闖關詩壇稱號晉升體系（依過關篇數晉升）
window.JINTISHI_RANKS = [
  { minCleared: 0, title: "吟詩書僮", badge: "初識平仄", desc: "翻開近體詩卷軸第一頁，展開百首絕律詩韻探險！" },
  { minCleared: 5, title: "尋句學徒", badge: "絕句入門", desc: "已能掌握五言絕句的畫面留白與凝練情感。" },
  { minCleared: 15, title: "清韻詩客", badge: "聲律漸熟", desc: "熟悉送別、邊塞與懷古意象，開始讀出弦外之音。" },
  { minCleared: 30, title: "聯句才子", badge: "對仗精工", desc: "跨過三成大關！唐宋絕句與理趣名句已難不倒你。" },
  { minCleared: 50, title: "盛唐吟士", badge: "半百達人", desc: "完成半百挑戰！五言律詩與寫景抒情已達會考精熟水準。" },
  { minCleared: 70, title: "詩壇名宿", badge: "律絕兼通", desc: "五律七律盡收眼底，具備高階意象賞析與格律辨識實力。" },
  { minCleared: 90, title: "翰林詩宗", badge: "格律大師", desc: "逼近百篇巔峰！兼具詩心與史識，會考詩詞題穩操勝券。" },
  { minCleared: 100, title: "當代詩仙", badge: "百篇稱霸", desc: "百首唐宋近體詩全數通關！腹有詩書氣自華，無上榮耀！" }
];

// 近體詩會考五大破題錦囊
window.JINTISHI_STRATEGY_GUIDE = [
  {
    num: "訣竅一",
    title: "先辨體裁與格律：絕句四句，律詩八句必對仗",
    color: "indigo",
    summary: "近體詩（格律詩）講求字數、句數、押韻與平仄，國中會考最常考「對仗」與「押韻」基本常識。",
    steps: [
      "絕句共 4 句（20 字或 28 字），對仗可自由；律詩共 8 句（40 字或 56 字），分為首、頷、頸、尾四聯，其中「頷聯（3、4 句）」與「頸聯（5、6 句）」必須嚴格對仗。",
      "偶數句（2、4、6、8 句）必押韻，第一句可押可不押，且通常一韻到底、不換韻；遇到詩句順序重組題，先抓「押韻字」與「對仗聯」即可秒殺！"
    ]
  },
  {
    num: "訣竅二",
    title: "拆解「題目＋作者＋時節」，秒定詩歌基調",
    color: "rose",
    summary: "近體詩篇幅極短，詩題與詩人生平往往藏著整首詩一半以上的背景線索。",
    steps: [
      "看詩題抓關鍵字：「送／別」多寫離情、「懷古／詠史」多借古諷今、「夜泊／秋／除夜」多含羈旅鄉愁、「塞／軍」多寫邊塞豪情或征戍之苦。",
      "看作者辨詩風：王維、孟浩然多山水閒適；李白豪放飄逸；杜甫沉鬱頓挫、憂國憂民；王昌齡善寫邊塞；蘇軾、王安石、朱熹常於寫景中寓含哲理。"
    ]
  },
  {
    num: "訣竅三",
    title: "掌握「起承轉合」與「前寫景、後抒情」結構",
    color: "emerald",
    summary: "絕句講究第三句「轉」出新意、第四句「合」出主旨；律詩常採「前半寫景敘事、後半抒情議論」。",
    steps: [
      "讀絕句時特別留意後兩句的轉折與收束，詩人真正的心聲與哲理（如「只緣身在此山中」、「一片冰心在玉壺」）幾乎全在末兩句點題。",
      "讀律詩時注意尾聯的情感落點，並分辨是「借景抒情（哀景寫哀情）」還是「反襯手法（以樂景寫哀情，如〈春望〉感時花濺淚）」。"
    ]
  },
  {
    num: "訣竅四",
    title: "鎖定「古典意象密碼」與「煉字詩眼」",
    color: "amber",
    summary: "古人寫詩愛用特定物象寄託情感，且喜歡用一個精準的動詞或形容詞（詩眼）讓全句活起來。",
    steps: [
      "會考高頻意象速記：折柳＝送別留戀、孤鴻／大雁＝思鄉傳書、明月＝思親懷遠、浮雲＝遊子漂泊或奸邪蔽主、流水落花＝時光易逝與盛衰無常。",
      "留意煉字奇招：如「春風又『綠』江南岸」（形容詞轉動詞）、「氣『蒸』雲夢澤，波『撼』岳陽城」（動態壯闊）、「鳥鳴山更幽」（以動襯靜）。"
    ]
  },
  {
    num: "訣竅五",
    title: "還原倒裝與省略，避開「過度推論」誘答",
    color: "red",
    summary: "近體詩為了符合平仄與押韻，常使用「倒裝句」、「互文見義」與「主語省略」，切忌望文生義。",
    steps: [
      "常見倒裝還原：如「竹喧歸浣女，蓮動下漁舟」原序為「竹喧浣女歸，蓮動漁舟下」；「秦時明月漢時關」屬互文，意指秦漢以來的明月與邊關。",
      "作答閱讀理解題時，務必回扣詩句原意，刪去「無中生有」、「語氣過度絕對（必定、完全）」或「與詩人境遇相反」的干擾選項。"
    ]
  }
];

// 全域百篇資料陣列初始化（由 vol01.js ~ vol10.js 依序註冊）
window.JINTISHI_PASSAGES = window.JINTISHI_PASSAGES || [];
