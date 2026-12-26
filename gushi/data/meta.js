// 挑戰百篇古體詩文言文閱讀測驗 - 全站卷軸設定與學習錦囊資料
window.GUSHI_VOLUMES = [
  {
    vol: 1,
    code: "卷一",
    title: "古詩十九首（上）・離別相思篇",
    subtitle: "行行重行行、涉江采芙蓉、庭中有奇樹與迢迢牽牛星",
    era: "東漢文人五言古詩",
    difficultyLabel: "入門啟蒙",
    color: "#1d4e89",
    badgeBg: "#dbeafe",
    icon: "scroll-text",
    rangeText: "第 01–10 篇"
  },
  {
    vol: 2,
    code: "卷二",
    title: "古詩十九首（下）・歲月人生篇",
    subtitle: "生年不滿百、驅車上東門、明月何皎皎與上山采蘼蕪",
    era: "東漢五言古詩",
    difficultyLabel: "入門進階",
    color: "#3b5998",
    badgeBg: "#e0e7ff",
    icon: "moon",
    rangeText: "第 11–20 篇"
  },
  {
    vol: 3,
    code: "卷三",
    title: "漢代樂府・民歌敘事篇",
    subtitle: "長歌行、飲馬長城窟行、陌上桑、十五從軍征與孔雀東南飛",
    era: "兩漢民間樂府",
    difficultyLabel: "進階實戰",
    color: "#b45309",
    badgeBg: "#fef3c7",
    icon: "music",
    rangeText: "第 21–30 篇"
  },
  {
    vol: 4,
    code: "卷四",
    title: "建安風骨・慷慨悲歌篇",
    subtitle: "秋風辭、曹操四言名篇、曹丕燕歌行、曹植七步與白馬篇",
    era: "漢末魏晉建安",
    difficultyLabel: "進階實戰",
    color: "#9a3412",
    badgeBg: "#ffedd5",
    icon: "swords",
    rangeText: "第 31–40 篇"
  },
  {
    vol: 5,
    code: "卷五",
    title: "田園歸隱・南北朝民歌篇",
    subtitle: "陶淵明飲酒與歸園田居、鮑照擬行路難、敕勒歌與木蘭詩",
    era: "魏晉南北朝",
    difficultyLabel: "進階精研",
    color: "#0f766e",
    badgeBg: "#ccfbf1",
    icon: "trees",
    rangeText: "第 41–50 篇"
  },
  {
    vol: 6,
    code: "卷六",
    title: "初盛唐氣象・山水古風篇",
    subtitle: "登幽州臺歌、春江花月夜、張九齡感遇與王孟田園古詩",
    era: "初唐至盛唐",
    difficultyLabel: "會考精熟",
    color: "#047857",
    badgeBg: "#d1fae5",
    icon: "mountain",
    rangeText: "第 51–60 篇"
  },
  {
    vol: 7,
    code: "卷七",
    title: "詩仙李白・豪情歌行篇",
    subtitle: "月下獨酌、長干行、將進酒、行路難與宣州謝朓樓餞別",
    era: "盛唐浪漫詩風",
    difficultyLabel: "會考精熟",
    color: "#4338ca",
    badgeBg: "#e0e7ff",
    icon: "sparkles",
    rangeText: "第 61–70 篇"
  },
  {
    vol: 8,
    code: "卷八",
    title: "詩聖杜甫・邊塞豪情篇",
    subtitle: "石壕吏、茅屋歌、兵車行、望嶽、前出塞與岑高邊塞歌行",
    era: "盛唐寫實與邊塞",
    difficultyLabel: "會考精熟",
    color: "#991b1b",
    badgeBg: "#fee2e2",
    icon: "flag",
    rangeText: "第 71–80 篇"
  },
  {
    vol: 9,
    code: "卷九",
    title: "中晚唐新樂府・親情寄託篇",
    subtitle: "遊子吟、慈烏夜啼、賣炭翁、觀刈麥、琵琶行與節婦吟",
    era: "中晚唐古體新聲",
    difficultyLabel: "會考高頻",
    color: "#6d28d9",
    badgeBg: "#ede9fe",
    icon: "feather",
    rangeText: "第 81–90 篇"
  },
  {
    vol: 10,
    code: "卷十",
    title: "宋元古風・浩氣哲思篇",
    subtitle: "傷田家、王安石明妃曲、蘇軾百步洪與綠筠軒、文天祥正氣歌",
    era: "晚唐至宋元古詩",
    difficultyLabel: "會考挑戰",
    color: "#1e3a8a",
    badgeBg: "#dbeafe",
    icon: "award",
    rangeText: "第 91–100 篇"
  }
];

// 闖關詩壇稱號晉升體系（依過關篇數晉升）
window.GUSHI_RANKS = [
  { minCleared: 0, title: "詩壇初學", badge: "初識古風", desc: "翻開《古詩十九首》第一頁，展開百篇古體詩吟詠之旅！" },
  { minCleared: 5, title: "樂府採風", badge: "漸入詩境", desc: "已熟悉漢魏古詩語感，能從容體會民間歌謠的真摯情感。" },
  { minCleared: 15, title: "建安吟客", badge: "慷慨詠懷", desc: "通曉十九首與漢樂府，解題開始展現細膩的意象賞析力。" },
  { minCleared: 30, title: "田園雅士", badge: "自然淡遠", desc: "跨過三成大關！建安風骨與陶潛田園已難不倒你。" },
  { minCleared: 50, title: "翰林詩史", badge: "半百達人", desc: "完成半百挑戰！古體詩閱讀功力已達國中會考精熟水準。" },
  { minCleared: 70, title: "盛唐詞客", badge: "氣韻生動", desc: "李白歌行與杜甫詩史盡收眼底，具備高階文意推論實力。" },
  { minCleared: 90, title: "古風宗匠", badge: "詩心獨運", desc: "逼近百篇巔峰！兼具詩韻涵養與會考破題力，穩操勝券。" },
  { minCleared: 100, title: "詩林巨擘", badge: "百篇稱霸", desc: "百篇古體詩全數通關！吟詠漢魏唐宋，胸懷千古詩心！" }
];

// 學思軒古體詩會考五大破題錦囊
window.GUSHI_STRATEGY_GUIDE = [
  {
    num: "訣竅一",
    title: "辨明體製與時代，秒分古體與近體",
    color: "red",
    summary: "古體詩不限句數、不拘平仄與對仗、押韻自由且可換韻，是國中會考韻文常識必考重點。",
    steps: [
      "讀詩前先看「篇名」與「出處」：凡見「歌、行、吟、曲、辭、謠、詠、引」等字眼，多為樂府或古體歌行體。",
      "依時代抓詩風：《古詩十九首》多抒離別與人生無常、漢樂府重敘事寫實、陶淵明崇自然田園、李白豪放、杜甫沉鬱、白居易諷諭民生。"
    ]
  },
  {
    num: "訣竅二",
    title: "鎖定「意象」與「季節」，秒抓情感基調",
    color: "amber",
    summary: "古體詩極善借景抒情，植物、天象與季節往往直接暗示詩人的喜怒哀樂。",
    steps: [
      "常見核心意象：明月／鴻雁／浮雲（思鄉與遊子羈旅）、秋風／落葉／朝露（時光流逝與人生短暫）、青松／翠竹／蘭桂（高潔節操）。",
      "遇到節氣詞（如孟冬、秋風、歲暮、春深），立刻聯想時間推移對詩人情緒的觸動。"
    ]
  },
  {
    num: "訣竅三",
    title: "看穿「比興」與「雙關」，讀出言外深意",
    color: "emerald",
    summary: "許多古體詩表面寫草木、戀情或器物，實則託物言志或暗諷時政。",
    steps: [
      "《古詩十九首》常於首聯「起興」（如「青青河畔草」、「庭中有奇樹」），先寫眼前之景，再順勢帶出相思與感懷。",
      "辨識寄託名篇：如張籍〈節婦吟〉表面寫女子婉拒贈珠，實則婉拒藩鎮拉攏；蘇軾〈綠筠軒〉借竹喻士人高潔氣節。"
    ]
  },
  {
    num: "訣竅四",
    title: "拆解「互文」「倒裝」「用典」，破解卡關句",
    color: "indigo",
    summary: "詩歌為了音律節奏與精煉字數，常運用互文見義、語序倒裝與歷史典故。",
    steps: [
      "互文見義（如〈木蘭詩〉「將軍百戰死，壯士十年歸」、「當窗理雲鬢，對鏡帖花黃」），必須前後兩句合併理解，切勿字面硬拆！",
      "善用注釋還原用典（如〈短歌行〉「周公吐哺」、〈正氣歌〉「在齊太史簡」），典故本身就是詩人自我期許或批判的關鍵。"
    ]
  },
  {
    num: "訣竅五",
    title: "緊抓「詩眼」與「卒章顯志」，直擊主旨",
    color: "rose",
    summary: "古體詩篇幅彈性大，敘事鋪陳後常在結尾四句點破全詩核心主旨或勸世哲理。",
    steps: [
      "閱讀長篇樂府或歌行（如〈長歌行〉、〈茅屋為秋風所破歌〉、〈賣炭翁〉、〈輕肥〉）時，務必特別留意結尾的對比與感歎句。",
      "作答文意推論題時，排除「過度延伸」或「與詩中情緒相反」的選項，緊扣原詩字句證據即可穩拿滿分！"
    ]
  }
];

// 全域百篇資料陣列初始化（由 vol01.js ~ vol10.js 依序註冊）
window.GUSHI_PASSAGES = window.GUSHI_PASSAGES || [];
