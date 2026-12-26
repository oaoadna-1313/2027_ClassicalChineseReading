/* =========================================================
   文言文閱讀測驗練功房｜十大經典總首頁・跨典籍進度整合與互動引擎
   ========================================================= */
(function () {
  const CATEGORIES = [
    {
      key: 'prose',
      icon: 'scroll-text',
      title: '經典散文與史傳專區',
      desc: '精選先秦儒家、縱橫策論、太史公史傳與魏晉志人名篇，全面鍛鍊敘事推理與文意辨析！'
    },
    {
      key: 'idioms',
      icon: 'sparkles',
      title: '名句格言與歷史典故專區',
      desc: '匯集會考高頻古文名句與歷代人物典故原典，破除望文生義、穩拿古今詞義與成語情境題！'
    },
    {
      key: 'poetry',
      icon: 'music',
      title: '古典韻文詩歌專區',
      desc: '貫穿漢魏樂府、古風長歌至唐宋絕律近體詩，完整掌握詩歌體製、格律對仗與意象鑑賞！'
    }
  ];

  const BOOKS = [
    // ==================== 一、經典散文與史傳 (5 部) ====================
    {
      id: 'lunyu',
      category: 'prose',
      name: '《論語》',
      cardTitle: '挑戰百篇《論語》',
      fullTitle: '挑戰百篇《論語》文言文閱讀測驗',
      subtitle: '杏壇儒學・會考文言闖關殿堂',
      era: '春秋・儒家語錄',
      recommendTag: '🌱 入門打底首選',
      sealTop: '論語',
      sealBottom: '百篇',
      watermark: '論語',
      href: 'lunyu/index.html',
      storageKey: 'lunyu100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#1e3a5f',
      secondaryColor: '#fde68a',
      badgeBg: '#dbeafe',
      softBg: '#eff6ff',
      borderColor: '#bfdbfe',
      gradient: 'linear-gradient(135deg, #142947 0%, #1e3a5f 60%, #2b548a 100%)',
      barGradient: 'linear-gradient(90deg, #1e3a5f, #3b82f6)',
      btnGradient: 'linear-gradient(135deg, #1e3a5f, #254b7c)',
      desc: '精選橫跨《論語》全二十篇的經典語錄與高頻成語，結合二十篇總覽速查、名／字互見對照與君子小人對舉破題心法！',
      tags: ['學而時習', '吾日三省', '和而不同', '簞食瓢飲', '因材施教'],
      ranks: [
        { minCleared: 0, title: '杏壇蒙童' },
        { minCleared: 5, title: '洙泗學徒' },
        { minCleared: 15, title: '六藝書生' },
        { minCleared: 30, title: '升堂弟子' },
        { minCleared: 50, title: '入室賢才' },
        { minCleared: 70, title: '儒林博士' },
        { minCleared: 90, title: '孔門高弟' },
        { minCleared: 100, title: '杏壇宗師' }
      ],
      pickerHint: '篇幅簡潔、句式工整，從「學而時習、溫故知新」切入，最適合建立文言實詞與對舉句感！',
      volumes: [
        { code: '卷一', title: '學思並行・求知為學篇', sub: '學而時習、溫故知新、三人行必有我師與舉一反三', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '修身自省・立德踐行篇', sub: '吾日三省、過而不改、大車無輗、歲寒松柏與三戒九思', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '君子小人・義利之辨篇', sub: '喻於義利、和而不同、文質彬彬、浮雲富貴與中庸之道', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '仁道忠恕・生命襟懷篇', sub: '一以貫之、己所不欲、克己復禮、簞食瓢飲與以直報怨', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '孝悌交友・人倫處世篇', sub: '色難問孝、益者三友、四海兄弟、周急不繼富與敬鬼神', range: '第 41–50 篇', diff: '進階精研' },
        { code: '卷六', title: '禮樂雅韻・文藝美學篇', sub: '八佾舞庭、哀而不傷、繪事後素、武城弦歌與升堂入室', range: '第 51–60 篇', diff: '會考精熟' },
        { code: '卷七', title: '孔門群賢・因材施教篇', sub: '聞斯行諸、過猶不及、宰予晝寢、待價而沽與侍坐言志', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '為政以德・治國安邦篇', sub: '北辰星拱、名正言順、草上之風、民無信不立與伐顓臾', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '評人物論・明辨是非篇', sub: '愚不可及、微管仲、言必信行必果、三思後行與生榮死哀', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '道義出處・聖哲行跡篇', sub: '楚狂接輿、長沮桀溺、荷蓧丈人、在陳絕糧與知其不可', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'mengzi',
      category: 'prose',
      name: '《孟子》',
      cardTitle: '挑戰百篇《孟子》',
      fullTitle: '挑戰百篇《孟子》文言文閱讀測驗',
      subtitle: '鄒魯浩氣・譬喻雄辯闖關殿堂',
      era: '戰國・儒家亞聖',
      recommendTag: '⚡ 譬喻雄辯必練',
      sealTop: '孟子',
      sealBottom: '百篇',
      watermark: '孟子',
      href: 'mengzi/index.html',
      storageKey: 'mengzi100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#581c87',
      secondaryColor: '#fde68a',
      badgeBg: '#f3e8ff',
      softBg: '#faf5ff',
      borderColor: '#e9d5ff',
      gradient: 'linear-gradient(135deg, #3b0764 0%, #581c87 58%, #92400e 100%)',
      barGradient: 'linear-gradient(90deg, #581c87, #a855f7)',
      btnGradient: 'linear-gradient(135deg, #581c87, #7e22ce)',
      desc: '貫穿《孟子》七篇十四卷，精選揠苗助長、五十步笑百步、魚與熊掌與仁政民本論辯，掌握「善譬說理」與對話交鋒破題法！',
      tags: ['揠苗助長', '五十步笑百步', '魚與熊掌', '生於憂患', '民貴君輕'],
      ranks: [
        { minCleared: 0, title: '鄒魯學童' },
        { minCleared: 5, title: '稷下書生' },
        { minCleared: 15, title: '養氣學士' },
        { minCleared: 30, title: '仁義賢才' },
        { minCleared: 50, title: '辨惑策士' },
        { minCleared: 70, title: '王道博士' },
        { minCleared: 90, title: '浩氣名宿' },
        { minCleared: 100, title: '亞聖傳人' }
      ],
      pickerHint: '寓言生動、氣勢磅礴！從揠苗助長、弈秋學弈讀到大丈夫浩然正氣，最能訓練譬喻推理與議論文邏輯！',
      volumes: [
        { code: '卷一', title: '喻巧理明・寓言成語篇', sub: '揠苗助長、五十步笑百步、弈秋學弈、一曝十寒與孟母教子', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '為學求道・深造自得篇', sub: '盈科後進、左右逢原、由博返約、引而不發與知人論世', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '修身立德・反求諸己篇', sub: '仁者如射、好為人師、濯足濯纓、君子三樂與仰不愧天', range: '第 21–30 篇', diff: '入門進階' },
        { code: '卷四', title: '浩然正氣・大丈夫襟懷篇', sub: '魚與熊掌、富貴不能淫、生於憂患、至大至剛與坐以待旦', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '心性四端・性善之辯篇', sub: '孺子入井、杞柳桮棬、水之就下、牛山之木與求其放心', range: '第 41–50 篇', diff: '進階實戰' },
        { code: '卷六', title: '齊宣梁惠・仁政王道篇', sub: '何必曰利、以羊易牛、明察秋毫、緣木求魚與與民同樂', range: '第 51–60 篇', diff: '進階精研' },
        { code: '卷七', title: '民貴君輕・治國安邦篇', sub: '民為貴、天時地利人和、簞食壺漿、罪人不孥與淵魚叢雀', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '百家交鋒・闢邪辨惑篇', sub: '一毛不拔、息邪放淫、以鄰為壑、嫂溺叔援與枉尺直尋', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '評人物論・古聖先賢篇', sub: '伊尹一介不取、禹稷己溺己飢、廉頑立懦與孔子集大成', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '仕隱出處・亞聖風範篇', sub: '僕僕亟拜、三宿出晝、舍我其誰、天下達尊與道統傳承', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'zhanguoce',
      category: 'prose',
      name: '《戰國策》',
      cardTitle: '挑戰五十篇《戰國策》',
      fullTitle: '挑戰五十篇《戰國策》文言文閱讀測驗',
      subtitle: '縱橫策論・設喻諷諫闖關殿堂',
      era: '戰國・縱橫策論',
      recommendTag: '🎯 50篇精華成語',
      sealTop: '戰國',
      sealBottom: '策論',
      watermark: '戰國',
      href: 'zhanguoce/index.html',
      storageKey: 'zhanguoce50_reading_state_v1',
      totalVolumes: 5,
      totalPassages: 50,
      totalQuestions: 200,
      maxStars: 150,
      primaryColor: '#7c2d12',
      secondaryColor: '#a7f3d0',
      badgeBg: '#ffedd5',
      softBg: '#fff7ed',
      borderColor: '#fed7aa',
      gradient: 'linear-gradient(135deg, #571e0b 0%, #7c2d12 58%, #047857 100%)',
      barGradient: 'linear-gradient(90deg, #7c2d12, #059669)',
      btnGradient: 'linear-gradient(135deg, #7c2d12, #9a3412)',
      desc: '精選 50 篇戰國縱橫寓言與先秦策論名篇，內建 50 則成語速查圖鑑，一眼看穿策士「借事設喻、諷諫君王」的高超說服術！',
      tags: ['狐假虎威', '畫蛇添足', '鷸蚌相爭', '門庭若市', '圍魏救趙'],
      ranks: [
        { minCleared: 0, title: '稷下學徒' },
        { minCleared: 3, title: '門下食客' },
        { minCleared: 8, title: '策士新銳' },
        { minCleared: 15, title: '合縱說客' },
        { minCleared: 25, title: '連橫名辯' },
        { minCleared: 35, title: '上卿謀士' },
        { minCleared: 45, title: '佩印相國' },
        { minCleared: 50, title: '縱橫天下宗師' }
      ],
      pickerHint: '50 篇輕量高含金量！集結狐假虎威、畫蛇添足、南轅北轍等必考寓言與縱橫兵法，短時間就能全制霸！',
      volumes: [
        { code: '卷一', title: '縱橫寓言・設喻諷諫篇', sub: '狐假虎威、畫蛇添足、南轅北轍、亡羊補牢、鷸蚌相爭與門庭若市', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '諸子寓言・哲理思辨篇', sub: '丁公鑿井、東施效顰、呆若木雞、高山流水、孟母斷織與一鳴驚人', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '策士雄辯・合縱連橫篇', sub: '懸梁刺股、高枕無憂、胡服騎射、白虹貫日、圖窮匕首見與竊符救趙', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '戰國兵法・奇謀決戰篇', sub: '三令五申、圍魏救趙、紙上談兵、兵不厭詐、背城借一與臥薪嘗膽', range: '第 31–40 篇', diff: '會考精熟' },
        { code: '卷五', title: '春秋霸業・史鑑明鏡篇', sub: '烽火戲諸侯、尊王攘夷、退避三舍、問鼎中原、大義滅親與操刀傷錦', range: '第 41–50 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'shiji',
      category: 'prose',
      name: '《史記》',
      cardTitle: '挑戰百篇《史記》',
      fullTitle: '挑戰百篇《史記》文言文閱讀測驗',
      subtitle: '太史公筆・國中會考文言闖關殿堂',
      era: '先秦至西漢・史傳文學',
      recommendTag: '🔥 故事史傳必挑戰',
      sealTop: '史記',
      sealBottom: '百篇',
      watermark: '史記',
      href: 'shiji/index.html',
      storageKey: 'shiji100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 407,
      maxStars: 300,
      primaryColor: '#991b1b',
      secondaryColor: '#fde68a',
      badgeBg: '#fee2e2',
      softBg: '#fef2f2',
      borderColor: '#fecaca',
      gradient: 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 58%, #b45309 100%)',
      barGradient: 'linear-gradient(90deg, #991b1b, #d97706)',
      btnGradient: 'linear-gradient(135deg, #991b1b, #b91c1c)',
      desc: '縱橫先秦哲思、春秋吳越、戰國四君、刺客游俠至楚漢爭霸與漢初名臣，透過精彩歷史情節鍛鍊主語還原與長文推論力！',
      tags: ['完璧歸趙', '負荊請罪', '鴻門宴', '破釜沉舟', '細柳治軍'],
      ranks: [
        { minCleared: 0, title: '史館書僮' },
        { minCleared: 5, title: '太史學徒' },
        { minCleared: 15, title: '蘭臺校書' },
        { minCleared: 30, title: '史館典簿' },
        { minCleared: 50, title: '太史令史' },
        { minCleared: 70, title: '漢廷博士' },
        { minCleared: 90, title: '龍門直筆' },
        { minCleared: 100, title: '太史公傳人' }
      ],
      pickerHint: '情節緊湊如歷史大片！從管鮑之交、完璧歸趙一路戰到鴻門宴，最能練就長文主語還原與情節推理力！',
      volumes: [
        { code: '卷一', title: '先秦哲思・治道啟蒙篇', sub: '商湯仁德、管鮑之交、孔子勤學與商鞅立信', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '春秋吳越・臥薪復國篇', sub: '季子掛劍、伍子胥忍辱、勾踐復國與董狐直筆', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '戰國四君・毛遂廉藺篇', sub: '完璧歸趙、負荊請罪、毛遂自薦與四君禮賢', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '合縱連橫・奇謀策士篇', sub: '蘇秦張儀、孫臏減灶、田單火牛與屈原漁父', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '刺客游俠・義薄雲天篇', sub: '豫讓漆身、荊軻易水、季布一諾與扁鵲良醫', range: '第 41–50 篇', diff: '進階精研' },
        { code: '卷六', title: '秦皇一統・揭竿風雲篇', sub: '諫逐客書、指鹿為馬、鴻鵠之志與約法三章', range: '第 51–60 篇', diff: '會考精熟' },
        { code: '卷七', title: '楚漢爭霸・霸王悲歌篇', sub: '破釜沉舟、鴻門宴、四面楚歌與烏江自刎', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '漢初名臣・運籌帷幄篇', sub: '圯上納履、背水一戰、蕭規曹隨與細柳治軍', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '法紀直臣・清官循吏篇', sub: '張釋之執法、汲黯直諫、拔園葵與西門豹治鄴', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '邊塞飛將・太史風骨篇', sub: '李廣射石、霍去病抗匈、伯夷採薇與太史自序', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'shishuo',
      category: 'prose',
      name: '《世說新語》',
      cardTitle: '挑戰百篇《世說新語》',
      fullTitle: '挑戰百篇《世說新語》文言文閱讀測驗',
      subtitle: '魏晉風流・會考文言闖關殿堂',
      era: '漢末至東晉・志人小說',
      recommendTag: '✨ 機智短篇超有趣',
      sealTop: '世說',
      sealBottom: '百篇',
      watermark: '世說',
      href: 'shishuo/index.html',
      storageKey: 'shishuo100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#0f766e',
      secondaryColor: '#ccfbf1',
      badgeBg: '#ccfbf1',
      softBg: '#f0fdfa',
      borderColor: '#99f6e4',
      gradient: 'linear-gradient(135deg, #115e59 0%, #0f766e 56%, #5b21b6 100%)',
      barGradient: 'linear-gradient(90deg, #0f766e, #7c3aed)',
      btnGradient: 'linear-gradient(135deg, #0f766e, #0d9488)',
      desc: '收錄南朝劉義慶筆下最雋永的魏晉名士言行，整合三十六門類目速查，從童蒙夙慧、言語機鋒到排調幽默，輕鬆攻克志人短文！',
      tags: ['小時了了', '管寧割席', '坦腹東床', '雪夜訪戴', '望梅止渴'],
      ranks: [
        { minCleared: 0, title: '竹林初客' },
        { minCleared: 5, title: '清談學士' },
        { minCleared: 15, title: '蘭亭雅士' },
        { minCleared: 30, title: '建安才子' },
        { minCleared: 50, title: '詠絮名士' },
        { minCleared: 70, title: '風流名宿' },
        { minCleared: 90, title: '臨川知音' },
        { minCleared: 100, title: '魏晉風骨大師' }
      ],
      pickerHint: '會考超愛考的魏晉名士機鋒！篇幅輕巧幽默，還有三十六門類目速查，最適合碎片時間刷題累積典故！',
      volumes: [
        { code: '卷一', title: '童蒙夙慧・機智巧對篇', sub: '孔融小時了了、元方期行、謝道韞詠絮與王戎苦李', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '德行操守・清雅家風篇', sub: '管寧割席、難兄難弟、身無長物與周處除三害', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '言語機鋒・山水清談篇', sub: '應接不暇、千巖萬壑、新亭對泣、吳牛喘月與期期艾艾', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '文學才華・捷悟巧藝篇', sub: '七步成詩、入室操戈、拾人牙慧、絕妙好辭與頰上添毫', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '雅量方正・政事規箴篇', sub: '坦腹東床、淝水賭墅、管中窺豹、木屑竹頭與肝腸寸斷', range: '第 41–50 篇', diff: '進階精研' },
        { code: '卷六', title: '容止賞譽・品藻識鑒篇', sub: '捉刀英雄、鶴立雞群、自慚形穢、口若懸河與芝蘭玉樹', range: '第 51–60 篇', diff: '會考精熟' },
        { code: '卷七', title: '任誕豪爽・棲逸傷逝篇', sub: '雪夜訪戴、一往情深、不可無此君、擊碎唾壺與人琴俱亡', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '賢媛企羨・簡傲寵禮篇', sub: '陶母截髮封鮓、青綾解圍、嵇康鍛鐵與鶴氅神仙中人', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '排調機趣・輕詆幽默篇', sub: '盲人瞎馬、咄咄逼人、倒吃甘蔗、枕石漱流與西山爽氣', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '假譎忿狷・世態百相篇', sub: '望梅止渴、忿狷食雞子、鑽核賣李、石崇鬥富與冶城清談', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },

    // ==================== 二、名句格言與歷史典故 (2 部) ====================
    {
      id: 'geyan',
      category: 'idioms',
      name: '《古文格言》',
      cardTitle: '挑戰百篇《古文格言》',
      fullTitle: '挑戰百篇《古文格言》文言文閱讀測驗',
      subtitle: '松柏書院・千古名句闖關殿堂',
      era: '歷代經典・格言警句',
      recommendTag: '💎 作文引經據典',
      sealTop: '格言',
      sealBottom: '百篇',
      watermark: '格言',
      href: 'geyan/index.html',
      storageKey: 'geyan100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#14532d',
      secondaryColor: '#fde68a',
      badgeBg: '#dcfce7',
      softBg: '#f0fdf4',
      borderColor: '#bbf7d0',
      gradient: 'linear-gradient(135deg, #052e16 0%, #14532d 58%, #b45309 100%)',
      barGradient: 'linear-gradient(90deg, #14532d, #16a34a)',
      btnGradient: 'linear-gradient(135deg, #14532d, #15803d)',
      desc: '精選 100 則歷代勸學、修身、君子氣象至憂國氣節名言，內建百句格言速查圖鑑，閱讀測驗與會考作文佳句一次雙贏！',
      tags: ['不積跬步', '業精於勤', '滿招損謙受益', '先憂後樂', '留取丹心'],
      ranks: [
        { minCleared: 0, title: '書院蒙童' },
        { minCleared: 5, title: '箴言書僮' },
        { minCleared: 15, title: '松柏學士' },
        { minCleared: 30, title: '格言校勘' },
        { minCleared: 50, title: '典籍通儒' },
        { minCleared: 70, title: '經史博士' },
        { minCleared: 90, title: '翰林名家' },
        { minCleared: 100, title: '格言百篇宗師' }
      ],
      pickerHint: '句句都是段考與會考常客！練完不僅攻克文言對偶與通假字，寫作文更能信手拈來引用名言！',
      volumes: [
        { code: '卷一', title: '勸學啟蒙・勤勉惜時篇', sub: '學而時習、玉不琢不成器、少壯努力、黑髮勤學與欲窮千里目', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '學思並行・治學門徑篇', sub: '學而不思則罔、溫故知新、三人行必有我師、讀書三到與讀書百遍', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '積累深造・博覽精進篇', sub: '學不可以已、不積跬步、業精於勤、讀書破萬卷與厚積薄發', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '修身自省・改過遷善篇', sub: '見賢思齊、過而不改、不遷怒不貳過、勿以惡小而為之與知恥近乎勇', range: '第 31–40 篇', diff: '入門進階' },
        { code: '卷五', title: '謙遜務本・君子風範篇', sub: '滿招損謙受益、君子務本、求諸己、坦蕩蕩、藏器於身與自強不息', range: '第 41–50 篇', diff: '進階實戰' },
        { code: '卷六', title: '謹言敏行・言行信果篇', sub: '言必信行必果、訥於言敏於行、三思後行、良藥苦口與言之無文', range: '第 51–60 篇', diff: '進階實戰' },
        { code: '卷七', title: '孝悌仁愛・待人接物篇', sub: '孝悌為先、羊跪乳鴉反哺、老吾老、己所不欲、君子之交與二人同心', range: '第 61–70 篇', diff: '進階精研' },
        { code: '卷八', title: '明辨是非・防微處世篇', sub: '不以一眚掩大德、小不忍亂大謀、千丈之堤、差之毫釐與五十步笑百步', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '立志擔當・天下襟懷篇', sub: '生於憂患、掃除天下、先憂後樂、天下興亡匹夫有責與讀書在元元', range: '第 81–90 篇', diff: '會考精熟' },
        { code: '卷十', title: '丹心氣節・報國大義篇', sub: '重於泰山、視死忽如歸、生當作人傑、留取丹心照汗青與時窮節乃現', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'diangu',
      category: 'idioms',
      name: '《歷史人物典故》',
      cardTitle: '挑戰五十篇《歷史人物典故》',
      fullTitle: '挑戰五十篇《歷史人物典故》文言文閱讀測驗',
      subtitle: '青史典故・成語原典闖關殿堂',
      era: '歷代史傳・人物成語',
      recommendTag: '🏛️ 張冠李戴防雷',
      sealTop: '青史',
      sealBottom: '典故',
      watermark: '典故',
      href: 'diangu/index.html',
      storageKey: 'diangu50_reading_state_v1',
      totalVolumes: 5,
      totalPassages: 50,
      totalQuestions: 200,
      maxStars: 150,
      primaryColor: '#9a3412',
      secondaryColor: '#fde68a',
      badgeBg: '#fef3c7',
      softBg: '#fffbeb',
      borderColor: '#fde68a',
      gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 58%, #0f766e 100%)',
      barGradient: 'linear-gradient(90deg, #b45309, #0d9488)',
      btnGradient: 'linear-gradient(135deg, #9a3412, #b45309)',
      desc: '精選 50 則會考最常考的歷史人物成語原典，內建 50 則典故速查圖鑑，徹底破解人物調包、望文生義與成語情境應用題！',
      tags: ['韋編三絕', '程門立雪', '畫龍點睛', '三顧茅廬', '諱疾忌醫'],
      ranks: [
        { minCleared: 0, title: '竹簡初學' },
        { minCleared: 3, title: '典故書僮' },
        { minCleared: 8, title: '史林學士' },
        { minCleared: 15, title: '蘭臺校勘' },
        { minCleared: 25, title: '青史通儒' },
        { minCleared: 35, title: '博物博士' },
        { minCleared: 45, title: '太史名家' },
        { minCleared: 50, title: '青史典故宗師' }
      ],
      pickerHint: '常把病入膏肓跟諱疾忌醫搞混嗎？這 50 篇直擊原典主角與出處，從此歷史人物成語題一秒鎖定答案！',
      volumes: [
        { code: '卷一', title: '勤學立志・尊師重道篇', sub: '韋編三絕、手不釋卷、程門立雪、聞雞起舞、投筆從戎與三顧茅廬', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '文采藝林・知音雅事篇', sub: '高山流水、畫龍點睛、入木三分、洛陽紙貴、成竹在胸與泰山北斗', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '春秋戰國・折衝智勇篇', sub: '一鼓作氣、退避三舍、臥薪嘗膽、完璧歸趙、負荊請罪與圖窮匕見', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '秦漢魏晉・風雲爭霸篇', sub: '揭竿而起、破釜沉舟、四面楚歌、背水一戰、東山再起與風聲鶴唳', range: '第 31–40 篇', diff: '會考精熟' },
        { code: '卷五', title: '青史鑑戒・世態權謀篇', sub: '暴殄天物、病入膏肓、諱疾忌醫、指鹿為馬、樂不思蜀與口蜜腹劍', range: '第 41–50 篇', diff: '會考挑戰' }
      ]
    },

    // ==================== 三、古典韻文詩歌 (3 部) ====================
    {
      id: 'yuefu',
      category: 'poetry',
      name: '《樂府詩》',
      cardTitle: '挑戰百篇《樂府詩》',
      fullTitle: '挑戰百篇《樂府詩》文言文閱讀測驗',
      subtitle: '采詩入樂・漢魏唐宋歌行殿堂',
      era: '兩漢至唐・樂府民歌',
      recommendTag: '🎵 敘事民歌超生動',
      sealTop: '樂府',
      sealBottom: '百篇',
      watermark: '樂府',
      href: 'yuefu/index.html',
      storageKey: 'yuefu100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#6b21a8',
      secondaryColor: '#fde68a',
      badgeBg: '#f3e8ff',
      softBg: '#faf5ff',
      borderColor: '#e9d5ff',
      gradient: 'linear-gradient(135deg, #4c1d95 0%, #6b21a8 56%, #9f1239 100%)',
      barGradient: 'linear-gradient(90deg, #6b21a8, #db2777)',
      btnGradient: 'linear-gradient(135deg, #6b21a8, #7e22ce)',
      desc: '精選 100 首橫跨兩漢民歌、建安三曹、南北朝木蘭詩至中唐新樂府的經典歌辭，掌握起興、諧音雙關與敘事寫實修辭！',
      tags: ['木蘭詩', '長歌行', '敕勒歌', '將進酒', '遊子吟'],
      ranks: [
        { minCleared: 0, title: '採風歌童' },
        { minCleared: 5, title: '協律學徒' },
        { minCleared: 15, title: '清商雅客' },
        { minCleared: 30, title: '樂府典簿' },
        { minCleared: 50, title: '太常樂正' },
        { minCleared: 70, title: '建安才士' },
        { minCleared: 90, title: '采詩宗匠' },
        { minCleared: 100, title: '樂府大宗師' }
      ],
      pickerHint: '感於哀樂、緣事而發！從江南採蓮、木蘭代父從軍到賣炭翁，節奏明快好讀，超適合練韻文閱讀理解！',
      volumes: [
        { code: '卷一', title: '漢魏民歌・田園風物與勸學篇', sub: '江南採蓮、長歌惜時、敕勒草原與子夜四季清歌', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '漢代樂府・民生疾苦與寫實篇', sub: '十五從軍、戰城南哀歌、二桃殺三士與上邪深誓', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '漢代樂府・敘事經典與人物篇', sub: '羅敷採桑、羽林郎、孔雀東南飛與雙鯉寄情', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '漢代樂府・生命哲思與行旅篇', sub: '薤露悲歌、瓜田李下、猛虎守節與遊子懷鄉', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '建安樂府・三曹雄渾與風骨篇', sub: '短歌行、觀滄海、龜雖壽、燕歌行與白馬俠氣', range: '第 41–50 篇', diff: '進階精研' },
        { code: '卷六', title: '南北朝歌・木蘭豪氣與清商篇', sub: '木蘭代父從軍、企喻尚武、隴頭悲笛與江南雙關', range: '第 51–60 篇', diff: '會考精熟' },
        { code: '卷七', title: '六朝清商・文人擬古樂府篇', sub: '鮑照行路難、謝朓玉階怨、梅花傲霜與關山明月', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '盛唐樂府・李白豪邁與邊塞篇', sub: '將進酒、行路難、青梅竹馬、出塞與涼州雄風', range: '第 71–80 篇', diff: '會考高頻' },
        { code: '卷九', title: '中唐新樂府・民生關懷與諷諭篇', sub: '遊子吟、賣炭翁、觀刈麥、節婦吟與憫農仁心', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '唐代遺韻・邊塞悲壯與詠史篇', sub: '高適燕歌行、岑參詠雪、杜甫石壕吏與金縷惜時', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'gushi',
      category: 'poetry',
      name: '《古體詩》',
      cardTitle: '挑戰百篇《古體詩》',
      fullTitle: '挑戰百篇古體詩文言文閱讀測驗',
      subtitle: '古風長詠・漢魏唐宋詩心殿堂',
      era: '漢魏至宋元・古體古風',
      recommendTag: '🌊 詩韻意象全修練',
      sealTop: '古詩',
      sealBottom: '百篇',
      watermark: '古詩',
      href: 'gushi/index.html',
      storageKey: 'gushi100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#1d4e89',
      secondaryColor: '#fde68a',
      badgeBg: '#dbeafe',
      softBg: '#eff6ff',
      borderColor: '#bfdbfe',
      gradient: 'linear-gradient(135deg, #12335c 0%, #1d4e89 58%, #0369a1 100%)',
      barGradient: 'linear-gradient(90deg, #1d4e89, #0ea5e9)',
      btnGradient: 'linear-gradient(135deg, #1d4e89, #0284c7)',
      desc: '從《古詩十九首》、陶淵明田園詩、盛唐李杜歌行到宋元浩氣古風，學會辨識古體與近體差異，精準解讀古典意象與情感！',
      tags: ['古詩十九首', '飲酒田園', '春江花月夜', '月下獨酌', '正氣歌'],
      ranks: [
        { minCleared: 0, title: '詩壇初學' },
        { minCleared: 5, title: '樂府採風' },
        { minCleared: 15, title: '建安吟客' },
        { minCleared: 30, title: '田園雅士' },
        { minCleared: 50, title: '翰林詩史' },
        { minCleared: 70, title: '盛唐詞客' },
        { minCleared: 90, title: '古風宗匠' },
        { minCleared: 100, title: '詩林巨擘' }
      ],
      pickerHint: '縱覽《古詩十九首》、陶淵明到李白杜甫！學會用「季節與意象」秒抓古詩情感基調，古體韻文不再卡關！',
      volumes: [
        { code: '卷一', title: '古詩十九首（上）・離別相思篇', sub: '行行重行行、涉江采芙蓉、庭中有奇樹與迢迢牽牛星', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '古詩十九首（下）・歲月人生篇', sub: '生年不滿百、驅車上東門、明月何皎皎與上山采蘼蕪', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '漢代樂府・民歌敘事篇', sub: '長歌行、飲馬長城窟行、陌上桑、十五從軍征與孔雀東南飛', range: '第 21–30 篇', diff: '進階實戰' },
        { code: '卷四', title: '建安風骨・慷慨悲歌篇', sub: '秋風辭、曹操四言名篇、曹丕燕歌行、曹植七步與白馬篇', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '田園歸隱・南北朝民歌篇', sub: '陶淵明飲酒與歸園田居、鮑照擬行路難、敕勒歌與木蘭詩', range: '第 41–50 篇', diff: '進階精研' },
        { code: '卷六', title: '初盛唐氣象・山水古風篇', sub: '登幽州臺歌、春江花月夜、張九齡感遇與王孟田園古詩', range: '第 51–60 篇', diff: '會考精熟' },
        { code: '卷七', title: '詩仙李白・豪情歌行篇', sub: '月下獨酌、長干行、將進酒、行路難與宣州謝朓樓餞別', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '詩聖杜甫・邊塞豪情篇', sub: '石壕吏、茅屋歌、兵車行、望嶽、前出塞與岑高邊塞歌行', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '中晚唐新樂府・親情寄託篇', sub: '遊子吟、慈烏夜啼、賣炭翁、觀刈麥、琵琶行與節婦吟', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '宋元古風・浩氣哲思篇', sub: '傷田家、王安石明妃曲、蘇軾百步洪與綠筠軒、文天祥正氣歌', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    },
    {
      id: 'jintishi',
      category: 'poetry',
      name: '《近體詩》',
      cardTitle: '挑戰百篇《近體詩》',
      fullTitle: '挑戰百篇《近體詩》文言文閱讀測驗',
      subtitle: '唐宋絕律・格律詩韻闖關殿堂',
      era: '唐宋經典・絕句律詩',
      recommendTag: '🏆 會考格律必考',
      sealTop: '近體',
      sealBottom: '絕律',
      watermark: '絕律',
      href: 'jintishi/index.html',
      storageKey: 'jintishi100_reading_state_v1',
      totalVolumes: 10,
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#312e81',
      secondaryColor: '#fecdd3',
      badgeBg: '#e0e7ff',
      softBg: '#eef2ff',
      borderColor: '#c7d2fe',
      gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 56%, #be123c 100%)',
      barGradient: 'linear-gradient(90deg, #312e81, #e11d48)',
      btnGradient: 'linear-gradient(135deg, #312e81, #4338ca)',
      desc: '精選 100 首唐宋五絕、七絕、五律與七律巔峰名作，由淺入深掌握押韻、頷頸聯對仗與詩中畫面理趣，會考韻文題穩操勝券！',
      tags: ['登鸛雀樓', '楓橋夜泊', '過故人莊', '春望登高', '過零丁洋'],
      ranks: [
        { minCleared: 0, title: '吟詩書僮' },
        { minCleared: 5, title: '尋句學徒' },
        { minCleared: 15, title: '清韻詩客' },
        { minCleared: 30, title: '聯句才子' },
        { minCleared: 50, title: '盛唐吟士' },
        { minCleared: 70, title: '詩壇名宿' },
        { minCleared: 90, title: '翰林詩宗' },
        { minCleared: 100, title: '當代詩仙' }
      ],
      pickerHint: '篇幅精悍、格律工整！從五言絕句一路練到唐宋七律，押韻重組與對仗題型一次徹底打通！',
      volumes: [
        { code: '卷一', title: '五絕・山水田園與禪意篇', sub: '登鸛雀樓、春曉、鹿柴、鳥鳴澗、江雪與獨坐敬亭山', range: '第 01–10 篇', diff: '入門啟蒙' },
        { code: '卷二', title: '五絕・邊塞懷古與人間百味', sub: '問劉十九、塞下曲、新嫁娘詞、八陣圖與登樂遊原', range: '第 11–20 篇', diff: '入門進階' },
        { code: '卷三', title: '七絕・送別友情與旅思愁情', sub: '黃鶴樓送孟浩然、渭城曲、早發白帝城、楓橋夜泊與夜雨寄北', range: '第 21–30 篇', diff: '入門進階' },
        { code: '卷四', title: '七絕・盛唐邊塞與懷古詠史', sub: '涼州詞、出塞、從軍行、烏衣巷、赤壁、泊秦淮與賈生', range: '第 31–40 篇', diff: '進階實戰' },
        { code: '卷五', title: '七絕・宋詩理趣與四季詠物', sub: '山行、絕句、題西林壁、飲湖上、泊船瓜洲與觀書有感', range: '第 41–50 篇', diff: '進階實戰' },
        { code: '卷六', title: '五律・山水田園與自然意境', sub: '過故人莊、山居秋暝、終南別業、使至塞上與春夜喜雨', range: '第 51–60 篇', diff: '進階精研' },
        { code: '卷七', title: '五律・送別羈旅與漂泊抒懷', sub: '送杜少府、送友人、旅夜書懷、春望與登岳陽樓', range: '第 61–70 篇', diff: '會考精熟' },
        { code: '卷八', title: '五律・詠物托志與酬贈雅集', sub: '在獄詠蟬、孤雁、酬張少府、蜀先主廟與漢江臨眺', range: '第 71–80 篇', diff: '會考精熟' },
        { code: '卷九', title: '七律・盛唐氣象與杜甫史詩', sub: '黃鶴樓、登金陵鳳凰臺、客至、聞官軍、登高與蜀相', range: '第 81–90 篇', diff: '會考高頻' },
        { code: '卷十', title: '七律・中晚唐深情與兩宋名律', sub: '錢塘湖春行、酬樂天、無題、錦瑟、遊山西村與過零丁洋', range: '第 91–100 篇', diff: '會考挑戰' }
      ]
    }
  ];

  // 全航道總艦隊稱號（依十典總過關篇數 0 ~ 900 晉升）
  const FLEET_RANKS = [
    { minCleared: 0, title: '啟航新水手', badge: '初登航道' },
    { minCleared: 20, title: '破浪書僮', badge: '揚帆起步' },
    { minCleared: 60, title: '乘風學士', badge: '漸入佳境' },
    { minCleared: 150, title: '博覽舵手', badge: '穩掌文心' },
    { minCleared: 300, title: '三百領航員', badge: '三百達陣' },
    { minCleared: 500, title: '文史大副', badge: '貫通古今' },
    { minCleared: 750, title: '十典提督', badge: '文壇宿將' },
    { minCleared: 900, title: '國文航道大航海王', badge: '九百稱霸' }
  ];

  const CATEGORY_TIPS = {
    all: '',
    prose: '📜 經典散文與史傳專區（5 部・450 篇）：涵蓋《論語》、《孟子》、《戰國策》、《史記》、《世說新語》，完整攻略會考文言散文！',
    idioms: '💎 名句格言與歷史典故專區（2 部・150 篇）：涵蓋《古文格言》、《歷史人物典故》，一次打通古今異義、成語原典與作文名句！',
    poetry: '🎵 古典韻文詩歌專區（3 部・300 篇）：涵蓋《樂府詩》、《古體詩》、《近體詩》，系統化掌握韻文體製、格律對仗與詩歌鑑賞！'
  };

  let activeCategory = 'all';
  let searchQuery = '';
  let toastTimer = null;
  let lastPlayedBook = BOOKS[0];
  let cachedBookStats = {};

  function showToast(msg) {
    const el = document.getElementById('toastBox');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function safeReadStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function computeBookStats(book) {
    const data = safeReadStorage(book.storageKey);
    let cleared = 0;
    let stars = 0;
    let correct = 0;
    let totalQ = 0;
    let attempted = 0;
    let latestTime = 0;
    let wrongCount = 0;
    let favCount = 0;
    let profile = null;

    if (data && typeof data === 'object') {
      const records = data.records || {};
      Object.keys(records).forEach(pid => {
        const rec = records[pid];
        if (!rec) return;
        attempted++;
        if ((rec.stars || 0) >= 1) cleared++;
        stars += rec.stars || 0;
        correct += rec.bestCorrect || 0;
        totalQ += rec.total || 4;
        if (rec.lastPlayed) {
          const t = Date.parse(rec.lastPlayed) || 0;
          if (t > latestTime) latestTime = t;
        }
      });
      wrongCount = data.wrongBook ? Object.keys(data.wrongBook).length : 0;
      favCount = Array.isArray(data.favorites) ? data.favorites.length : 0;
      if (data.profile && (data.profile.studentName || data.profile.className || data.profile.seatNo)) {
        profile = data.profile;
      }
    }

    let currentRank = book.ranks[0];
    for (let i = 0; i < book.ranks.length; i++) {
      if (cleared >= book.ranks[i].minCleared) {
        currentRank = book.ranks[i];
      }
    }

    const accuracy = totalQ > 0 ? Math.round((correct / totalQ) * 100) : null;
    return { cleared, stars, correct, totalQ, attempted, accuracy, latestTime, wrongCount, favCount, currentRank, profile };
  }

  function buildBookCardHTML(book) {
    const s = cachedBookStats[book.id] || computeBookStats(book);
    const pct = Math.min(100, Math.round((s.cleared / book.totalPassages) * 100));
    const metaRight = s.wrongCount > 0
      ? `錯題 ${s.wrongCount} 題`
      : (s.accuracy !== null ? `正確率 ${s.accuracy}%` : '尚未啟航');
    const ctaText = s.cleared > 0
      ? `繼續挑戰${book.name}（第 ${Math.min(book.totalPassages, s.cleared + 1)} 關）`
      : `進入${book.name}練功房`;

    return `
      <article class="book-card" data-book="${book.id}" style="--card-primary:${book.primaryColor};--card-soft:${book.softBg};--card-border:${book.borderColor};--card-gradient:${book.gradient};--card-bar:${book.barGradient};--card-btn:${book.btnGradient};">
        <div class="book-card-banner">
          <div class="book-watermark calligraphy">${book.watermark}</div>
          <div class="book-banner-top">
            <span class="book-era-pill">${book.era}</span>
            <span class="book-recommend-tag">${book.recommendTag}</span>
          </div>
          <div class="book-banner-head">
            <svg class="book-seal-svg" viewBox="0 0 64 64" aria-label="${book.name}印章">
              <rect x="3" y="3" width="58" height="58" rx="10" fill="${book.primaryColor}" stroke="${book.secondaryColor}" stroke-width="2.5"/>
              <rect x="8" y="8" width="48" height="48" rx="6" fill="none" stroke="${book.secondaryColor}" stroke-width="1.4" stroke-opacity="0.88"/>
              <text x="32" y="29" text-anchor="middle" fill="#ffffff" font-family="'Noto Serif TC', serif" font-weight="900" font-size="18">${book.sealTop}</text>
              <text x="32" y="49" text-anchor="middle" fill="${book.secondaryColor}" font-family="'Noto Serif TC', serif" font-weight="900" font-size="16">${book.sealBottom}</text>
            </svg>
            <div>
              <h3 class="book-name serif">${book.cardTitle}</h3>
              <div class="book-tagline">${book.subtitle}</div>
            </div>
          </div>
        </div>

        <div class="book-card-body">
          <div class="book-meta-strip">
            <div class="meta-pill-box"><strong>${book.totalVolumes} 卷</strong><span>主題卷軸</span></div>
            <div class="meta-pill-box"><strong>${book.totalPassages} 篇</strong><span>精選原典</span></div>
            <div class="meta-pill-box"><strong>${book.totalQuestions} 題</strong><span>會考素養</span></div>
          </div>

          <p class="book-desc">${book.desc}</p>

          <div class="book-tags">
            ${book.tags.map(t => `<span class="book-tag">${t}</span>`).join('')}
          </div>

          <div class="book-progress-box">
            <div class="book-progress-top">
              <span class="book-rank-label">
                <i data-lucide="award" style="width:14px;height:14px;color:${book.primaryColor};"></i>
                <span id="rank-${book.id}">${s.currentRank.title}</span>
              </span>
              <span class="book-stars-label" id="stars-${book.id}">${s.stars} / ${book.maxStars} ★</span>
            </div>
            <div class="book-progress-track">
              <div class="book-progress-fill" id="bar-${book.id}" style="width:${pct}%"></div>
            </div>
            <div class="book-progress-meta">
              <span id="meta-left-${book.id}">已通關 ${s.cleared} / ${book.totalPassages} 篇 (${pct}%)</span>
              <span id="meta-right-${book.id}">${metaRight}</span>
            </div>
          </div>

          <div class="book-actions">
            <a href="${book.href}" class="btn-enter-book">
              <i data-lucide="swords" style="width:16px;height:16px;"></i>
              <span id="cta-${book.id}">${ctaText}</span>
              <i data-lucide="arrow-right" style="width:15px;height:15px;"></i>
            </a>
            <div class="book-sub-actions">
              <button class="btn-book-outline" onclick="openVolumeModal('${book.id}')">
                <i data-lucide="list-tree" style="width:14px;height:14px;"></i>
                預覽 ${book.totalVolumes} 卷目錄
              </button>
              <a href="${book.href}" target="_blank" rel="noopener" class="btn-book-outline" title="於新分頁開啟${book.name}">
                <i data-lucide="external-link" style="width:14px;height:14px;"></i>
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bookMatchesSearch(book, q) {
    if (!q) return true;
    const hay = [
      book.name,
      book.cardTitle,
      book.subtitle,
      book.era,
      book.desc,
      book.tags.join(' '),
      book.volumes.map(v => `${v.title} ${v.sub}`).join(' ')
    ].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function renderCatalog() {
    const container = document.getElementById('catalogContainer');
    if (!container) return;

    const q = searchQuery.trim().toLowerCase();
    const visibleCategories = activeCategory === 'all'
      ? CATEGORIES
      : CATEGORIES.filter(c => c.key === activeCategory);

    let html = '';
    let totalMatched = 0;

    visibleCategories.forEach(cat => {
      const booksInCat = BOOKS.filter(b => b.category === cat.key && bookMatchesSearch(b, q));
      if (booksInCat.length === 0) return;
      totalMatched += booksInCat.length;
      const catPassages = booksInCat.reduce((acc, b) => acc + b.totalPassages, 0);

      html += `
        <div class="category-group">
          <div class="category-group-head">
            <div class="category-group-title serif">
              <i data-lucide="${cat.icon}" style="width:20px;height:20px;color:var(--ocean-primary);"></i>
              <span>${cat.title}</span>
            </div>
            <span class="category-count-badge">${booksInCat.length} 部專區 · ${catPassages} 篇</span>
          </div>
          <div class="books-grid">
            ${booksInCat.map(b => buildBookCardHTML(b)).join('')}
          </div>
        </div>
      `;
    });

    if (totalMatched === 0) {
      html = `
        <div class="empty-search-state">
          <p style="font-size:1.05rem;font-weight:800;margin-bottom:0.4rem;">🔍 找不到符合「${searchQuery}」的典籍或篇目</p>
          <p style="font-size:0.88rem;color:var(--gray);margin-bottom:0.9rem;">試試搜尋「論語」「孟子」「戰國策」「史記」「世說」「格言」「典故」「樂府」「古體」「近體」「木蘭」「鴻門宴」等關鍵字。</p>
          <button class="goal-pill active" onclick="clearSearch()">重設篩選並顯示全部 10 部專區</button>
        </div>
      `;
    }

    container.innerHTML = html;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function refreshDashboard() {
    let totalCleared = 0;
    let totalStars = 0;
    let totalCorrect = 0;
    let totalQuestions = 0;
    let totalAttempted = 0;
    let totalWrong = 0;
    let totalFav = 0;
    let detectedProfile = null;
    let latestBookTime = 0;
    lastPlayedBook = BOOKS[0];
    cachedBookStats = {};

    BOOKS.forEach(book => {
      const s = computeBookStats(book);
      cachedBookStats[book.id] = s;
      totalCleared += s.cleared;
      totalStars += s.stars;
      totalCorrect += s.correct;
      totalQuestions += s.totalQ;
      totalAttempted += s.attempted;
      totalWrong += s.wrongCount;
      totalFav += s.favCount;

      if (s.latestTime > latestBookTime) {
        latestBookTime = s.latestTime;
        lastPlayedBook = book;
      }
      if (!detectedProfile && s.profile) {
        detectedProfile = s.profile;
      }
    });

    // 全艦隊稱號
    let fleetRank = FLEET_RANKS[0];
    let nextFleetRank = null;
    for (let i = 0; i < FLEET_RANKS.length; i++) {
      if (totalCleared >= FLEET_RANKS[i].minCleared) {
        fleetRank = FLEET_RANKS[i];
        nextFleetRank = FLEET_RANKS[i + 1] || null;
      }
    }

    const totalPassagesAll = BOOKS.reduce((acc, b) => acc + b.totalPassages, 0);
    const totalStarsAll = BOOKS.reduce((acc, b) => acc + b.maxStars, 0);
    const overallAcc = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : null;

    document.getElementById('fleetRankBadge').textContent = fleetRank.badge;
    document.getElementById('fleetRankTitle').textContent = fleetRank.title;
    document.getElementById('fleetRankNext').textContent = nextFleetRank
      ? `再通關 ${nextFleetRank.minCleared - totalCleared} 篇晉升「${nextFleetRank.title}」`
      : '恭喜達成最高榮耀「國文航道大航海王」！';

    const studentTag = document.getElementById('fleetStudentTag');
    if (studentTag) {
      if (detectedProfile) {
        const parts = [detectedProfile.className, detectedProfile.seatNo ? `${detectedProfile.seatNo}號` : '', detectedProfile.studentName].filter(Boolean);
        studentTag.textContent = parts.join(' ');
        studentTag.style.display = 'inline-flex';
      } else {
        studentTag.style.display = 'none';
      }
    }

    document.getElementById('fleetClearedVal').textContent = totalCleared;
    document.getElementById('fleetClearedBar').style.width = `${Math.min(100, (totalCleared / totalPassagesAll) * 100)}%`;

    document.getElementById('fleetStarsVal').textContent = totalStars;
    document.getElementById('fleetStarsBar').style.width = `${Math.min(100, (totalStars / totalStarsAll) * 100)}%`;

    document.getElementById('fleetAccVal').textContent = overallAcc === null ? '--' : `${overallAcc}%`;
    document.getElementById('fleetExtraSub').textContent = totalAttempted > 0
      ? `已練 ${totalAttempted} 篇 · 錯題 ${totalWrong} 題 · 收藏 ${totalFav} 篇`
      : '點選下方任一專區立即展開航程';

    const navStatusText = document.getElementById('navStatusText');
    if (navStatusText) {
      navStatusText.textContent = `${fleetRank.title} · ${totalCleared}/${totalPassagesAll}`;
    }

    const heroStartLabel = document.getElementById('heroStartLabel');
    if (heroStartLabel) {
      heroStartLabel.textContent = totalAttempted > 0
        ? `繼續航行：${lastPlayedBook.name}`
        : '立即展開國文航程';
    }

    renderCatalog();
  }

  // 主 CTA：若已有進度，直接續航最近挑戰的典籍；否則平滑捲動到十大專區
  window.startOrResumeVoyage = function () {
    const anyPlayed = BOOKS.some(b => {
      const s = safeReadStorage(b.storageKey);
      return s && s.records && Object.keys(s.records).length > 0;
    });
    if (anyPlayed && lastPlayedBook) {
      window.location.href = lastPlayedBook.href;
    } else {
      const target = document.getElementById('classics-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 分類篩選
  window.filterByCategory = function (catKey, btnEl) {
    activeCategory = catKey;
    document.querySelectorAll('.goal-pill').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    const tipBanner = document.getElementById('goalTipBanner');
    const tipText = document.getElementById('goalTipText');
    if (catKey === 'all') {
      tipBanner.classList.remove('show');
    } else {
      tipText.textContent = CATEGORY_TIPS[catKey] || '';
      tipBanner.classList.add('show');
    }

    renderCatalog();
  };

  // 即時關鍵字搜尋
  window.onCatalogSearch = function (val) {
    searchQuery = val || '';
    const clearBtn = document.getElementById('searchClearBtn');
    if (clearBtn) {
      if (searchQuery.trim().length > 0) clearBtn.classList.add('show');
      else clearBtn.classList.remove('show');
    }
    renderCatalog();
  };

  window.clearSearch = function () {
    searchQuery = '';
    activeCategory = 'all';
    const input = document.getElementById('catalogSearchInput');
    if (input) input.value = '';
    const clearBtn = document.getElementById('searchClearBtn');
    if (clearBtn) clearBtn.classList.remove('show');
    document.querySelectorAll('.goal-pill').forEach((b, i) => {
      b.classList.toggle('active', i === 0);
    });
    const tipBanner = document.getElementById('goalTipBanner');
    if (tipBanner) tipBanner.classList.remove('show');
    renderCatalog();
  };

  // 開啟卷軸目錄預覽 Modal
  window.openVolumeModal = function (bookId) {
    const book = BOOKS.find(b => b.id === bookId);
    if (!book) return;

    const header = document.getElementById('volModalHeader');
    const title = document.getElementById('volModalTitle');
    const body = document.getElementById('volModalBody');
    const goBtn = document.getElementById('volModalGoBtn');

    header.style.background = book.gradient;
    title.textContent = `${book.name} ${book.totalVolumes} 大主題卷軸總覽（共 ${book.totalPassages} 篇）`;
    goBtn.href = book.href;
    goBtn.style.background = book.primaryColor;
    goBtn.textContent = `立即前往${book.name}練功房 ➔`;

    body.innerHTML = `
      <div class="vol-preview-grid">
        ${book.volumes.map(v => `
          <div class="vol-preview-item">
            <div class="vol-preview-head">
              <span class="vol-code-pill" style="background:${book.badgeBg};color:${book.primaryColor};">${v.code} · ${v.diff}</span>
              <span class="vol-range-text">${v.range}</span>
            </div>
            <div class="vol-preview-title serif">${v.title}</div>
            <div class="vol-preview-sub">${v.sub}</div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('volModal').classList.add('open');
  };

  window.closeVolumeModal = function () {
    document.getElementById('volModal').classList.remove('open');
  };

  // 隨機啟航抽籤 Modal
  window.openRandomPicker = function () {
    document.getElementById('pickerModal').classList.add('open');
    window.drawRandomVoyage();
  };

  window.drawRandomVoyage = function () {
    const book = BOOKS[Math.floor(Math.random() * BOOKS.length)];
    const vol = book.volumes[Math.floor(Math.random() * book.volumes.length)];

    const badge = document.getElementById('pickerBadge');
    const nameEl = document.getElementById('pickerBookName');
    const volEl = document.getElementById('pickerVolSuggest');
    const descEl = document.getElementById('pickerDesc');
    const goBtn = document.getElementById('pickerGoBtn');

    badge.textContent = `${book.era} · ${book.recommendTag}`;
    badge.style.background = book.primaryColor;
    nameEl.textContent = book.fullTitle;
    volEl.textContent = `推薦起點：${vol.code}〈${vol.title}〉（${vol.range}）`;
    descEl.textContent = `${book.pickerHint} 本卷精選：${vol.sub}。`;
    goBtn.href = book.href;
    goBtn.style.background = book.primaryColor;
  };

  window.closePickerModal = function () {
    document.getElementById('pickerModal').classList.remove('open');
  };

  // 匯出十典整合總存檔
  window.exportAllBooksBackup = function () {
    const payload = {
      format: 'xuesixuan_wenyan_hub_backup_v2',
      exportedAt: new Date().toISOString(),
      books: {}
    };
    let count = 0;
    BOOKS.forEach(b => {
      const data = safeReadStorage(b.storageKey);
      if (data) {
        payload.books[b.storageKey] = data;
        count++;
      }
    });

    if (count === 0) {
      showToast('目前十部典籍皆尚無作答紀錄可匯出喔！');
      return;
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `學思軒文言文練功房_十典總存檔_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`已成功匯出 ${count} 部典籍的整合學習存檔！`);
  };

  // 匯入整合總存檔（相容 v1 三典與 v2 十典格式）
  window.importAllBooksBackup = function (event) {
    const file = event.target && event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const parsed = JSON.parse(e.target.result);
        const validFormats = ['xuesixuan_wenyan_hub_backup_v1', 'xuesixuan_wenyan_hub_backup_v2'];
        if (!parsed || !validFormats.includes(parsed.format) || !parsed.books) {
          showToast('檔案格式不符，請選擇由本首頁匯出的「整合總存檔」JSON。');
          return;
        }
        const validKeys = new Set(BOOKS.map(b => b.storageKey));
        let restored = 0;
        Object.keys(parsed.books).forEach(k => {
          if (validKeys.has(k) && parsed.books[k] && typeof parsed.books[k] === 'object') {
            localStorage.setItem(k, JSON.stringify(parsed.books[k]));
            restored++;
          }
        });
        refreshDashboard();
        showToast(`已成功還原 ${restored} 部典籍的學習戰績！`);
      } catch (err) {
        showToast('讀取存檔失敗，請確認檔案未損毀。');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  window.manualRefreshStats = function () {
    refreshDashboard();
    showToast('已同步最新十典學習戰績！');
  };

  // 初始化與自動同步監聽
  document.addEventListener('DOMContentLoaded', function () {
    refreshDashboard();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    ['volModal', 'pickerModal'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', function (e) {
          if (e.target === el) el.classList.remove('open');
        });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        window.closeVolumeModal();
        window.closePickerModal();
      }
    });
  });

  window.addEventListener('pageshow', refreshDashboard);
  window.addEventListener('focus', refreshDashboard);
  window.addEventListener('storage', refreshDashboard);
})();
