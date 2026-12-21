// 挑戰百篇《史記》文言文閱讀測驗 - 全站卷軸設定與學習錦囊資料
window.SHIJI_VOLUMES = [
  {
    vol: 1,
    code: "卷一",
    title: "先秦哲思・治道啟蒙篇",
    subtitle: "商湯仁德、管鮑之交、孔子勤學與商鞅立信",
    era: "上古至春秋戰國",
    difficultyLabel: "入門啟蒙",
    color: "#b45309",
    badgeBg: "#fef3c7",
    icon: "scroll-text",
    rangeText: "第 01–10 篇"
  },
  {
    vol: 2,
    code: "卷二",
    title: "春秋吳越・臥薪復國篇",
    subtitle: "季子掛劍、伍子胥忍辱、勾踐復國與董狐直筆",
    era: "春秋風雲",
    difficultyLabel: "入門進階",
    color: "#991b1b",
    badgeBg: "#fee2e2",
    icon: "flame",
    rangeText: "第 11–20 篇"
  },
  {
    vol: 3,
    code: "卷三",
    title: "戰國四君・毛遂廉藺篇",
    subtitle: "完璧歸趙、負荊請罪、毛遂自薦與四君禮賢",
    era: "戰國中後期",
    difficultyLabel: "進階實戰",
    color: "#0f766e",
    badgeBg: "#ccfbf1",
    icon: "shield",
    rangeText: "第 21–30 篇"
  },
  {
    vol: 4,
    code: "卷四",
    title: "合縱連橫・奇謀策士篇",
    subtitle: "蘇秦張儀、孫臏減灶、田單火牛與屈原漁父",
    era: "戰國爭雄",
    difficultyLabel: "進階實戰",
    color: "#4338ca",
    badgeBg: "#e0e7ff",
    icon: "compass",
    rangeText: "第 31–40 篇"
  },
  {
    vol: 5,
    code: "卷五",
    title: "刺客游俠・義薄雲天篇",
    subtitle: "豫讓漆身、荊軻易水、季布一諾與扁鵲良醫",
    era: "春秋至漢初",
    difficultyLabel: "進階精研",
    color: "#9f1239",
    badgeBg: "#ffe4e6",
    icon: "swords",
    rangeText: "第 41–50 篇"
  },
  {
    vol: 6,
    code: "卷六",
    title: "秦皇一統・揭竿風雲篇",
    subtitle: "諫逐客書、指鹿為馬、鴻鵠之志與約法三章",
    era: "秦帝國興亡",
    difficultyLabel: "會考精熟",
    color: "#7c2d12",
    badgeBg: "#ffedd5",
    icon: "crown",
    rangeText: "第 51–60 篇"
  },
  {
    vol: 7,
    code: "卷七",
    title: "楚漢爭霸・霸王悲歌篇",
    subtitle: "破釜沉舟、鴻門宴、四面楚歌與烏江自刎",
    era: "楚漢相爭",
    difficultyLabel: "會考精熟",
    color: "#881337",
    badgeBg: "#fce7f3",
    icon: "flag",
    rangeText: "第 61–70 篇"
  },
  {
    vol: 8,
    code: "卷八",
    title: "漢初名臣・運籌帷幄篇",
    subtitle: "圯上納履、背水一戰、蕭規曹隨與細柳治軍",
    era: "西漢開國",
    difficultyLabel: "會考精熟",
    color: "#1e40af",
    badgeBg: "#dbeafe",
    icon: "feather",
    rangeText: "第 71–80 篇"
  },
  {
    vol: 9,
    code: "卷九",
    title: "法紀直臣・清官循吏篇",
    subtitle: "張釋之執法、汲黯直諫、拔園葵與西門豹治鄴",
    era: "文景至漢武",
    difficultyLabel: "會考高頻",
    color: "#047857",
    badgeBg: "#d1fae5",
    icon: "scale",
    rangeText: "第 81–90 篇"
  },
  {
    vol: 10,
    code: "卷十",
    title: "邊塞飛將・太史風骨篇",
    subtitle: "李廣射石、霍去病抗匈、伯夷採薇與太史自序",
    era: "漢武盛世與史家精神",
    difficultyLabel: "會考挑戰",
    color: "#6d28d9",
    badgeBg: "#ede9fe",
    icon: "award",
    rangeText: "第 91–100 篇"
  }
];

// 闖關官職稱號晉升體系（依過關篇數晉升）
window.SHIJI_RANKS = [
  { minCleared: 0, title: "史館書僮", badge: "初入竹簡", desc: "翻開《史記》第一頁，展開百篇文言文探險！" },
  { minCleared: 5, title: "太史學徒", badge: "漸入佳境", desc: "已熟悉文言文基本語感，能從容解讀先秦故事。" },
  { minCleared: 15, title: "蘭臺校書", badge: "博覽群篇", desc: "通曉多篇典故，解題開始展現細膩的文意推敲力。" },
  { minCleared: 30, title: "史館典簿", badge: "縱橫戰國", desc: "跨過三成大關！戰國策士與列傳語境已難不倒你。" },
  { minCleared: 50, title: "太史令史", badge: "半百達人", desc: "完成半百挑戰！文言閱讀功力已達會考精熟水準。" },
  { minCleared: 70, title: "漢廷博士", badge: "通古博今", desc: "楚漢爭霸與漢初名臣盡收眼底，具備高階推論實力。" },
  { minCleared: 90, title: "龍門直筆", badge: "史家風骨", desc: "逼近百篇巔峰！兼具史識與文心，會考文言文穩操勝券。" },
  { minCleared: 100, title: "太史公傳人", badge: "百篇稱霸", desc: "百篇《史記》全數通關！究天人之際，通古今之變，無上榮耀！" }
];

// 太史公文言文會考五大破題錦囊
window.SHIJI_STRATEGY_GUIDE = [
  {
    num: "訣竅一",
    title: "先看標題與出處，鎖定主角與時代",
    color: "red",
    summary: "《史記》以人物為核心（本紀寫帝王、世家寫諸侯與巨擘、列傳寫名臣與百業）。",
    steps: [
      "讀文前先瞄一眼「篇名」與「出處」，立刻在腦中定位歷史背景（春秋、戰國、秦漢）。",
      "用筆（或心中）圈出所有「人名、官職、稱謂」（如：沛公、項王、廷尉、上、君），切忌張冠李戴。"
    ]
  },
  {
    num: "訣竅二",
    title: "補回省略的主語，句意瞬間清晰",
    color: "amber",
    summary: "文言文最常省略主語或受詞，尤其在對話與連續動作之間，容易看錯是誰說的話。",
    steps: [
      "遇到動詞前面沒有主詞時，往前找最近出現的人物，或依據動作邏輯（誰問、誰答、誰賞罰）補回主語。",
      "遇到「之、其、彼、予、吾、汝」等代詞，務必回推前文指代的是哪個人或哪件事。"
    ]
  },
  {
    num: "訣竅三",
    title: "善用「組詞法」與「語境法」解字義",
    color: "emerald",
    summary: "國中會考常考一詞多義與古今異義，單字往往可以組成現代雙音節詞來推敲。",
    steps: [
      "單字變雙字：如「走」→奔跑、「去」→離開、「亡」→逃亡、「顧」→回頭看／拜訪。",
      "若組詞不通，觀察前後對稱句（排比或對偶）的對應位置字義，以及上下文的褒貶情緒。"
    ]
  },
  {
    num: "訣竅四",
    title: "緊抓關鍵虛詞，看懂因果與轉折",
    color: "indigo",
    summary: "「乃、遂、故、然、雖、而、以、為」等虛詞決定整段話的邏輯走向。",
    steps: [
      "轉折詞（然、而、雖、顧、獨）之後往往藏著作者真正想強調的重點與考題答案！",
      "疑問與反詰詞（豈、寧、安、庸、何……哉）通常帶有強烈語氣，常考人物態度與心境。"
    ]
  },
  {
    num: "訣竅五",
    title: "抓「太史公曰」與對話金句，直擊主旨",
    color: "rose",
    summary: "司馬遷善用人物對話與精煉評論展現人物風骨與文章主旨。",
    steps: [
      "人物說出的名言（如「燕雀安知鴻鵠之志」「廷尉，天下之平也」）幾乎必考文意與性格分析。",
      "選選項時注意「過度推論」與「無中生有」陷阱，回原文找到明確證據再下筆！"
    ]
  }
];

// 全域百篇資料陣列初始化（由 vol01.js ~ vol10.js 依序註冊）
window.SHIJI_PASSAGES = window.SHIJI_PASSAGES || [];
