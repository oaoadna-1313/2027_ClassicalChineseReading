/* =========================================================
   文言文閱讀測驗練功房｜總首頁跨典籍進度整合與互動引擎
   ========================================================= */
(function () {
  const BOOKS = [
    {
      id: 'lunyu',
      name: '《論語》',
      fullTitle: '挑戰百篇《論語》文言文閱讀測驗',
      subtitle: '杏壇儒學・先秦語錄精粹',
      era: '春秋・儒家經典',
      recommendTag: '🌱 入門打底首選',
      goalTags: ['beginner'],
      href: 'lunyu/index.html',
      storageKey: 'lunyu100_reading_state_v1',
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#1e3a5f',
      badgeBg: '#dbeafe',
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
      id: 'shiji',
      name: '《史記》',
      fullTitle: '挑戰百篇《史記》文言文閱讀測驗',
      subtitle: '太史公筆・史傳雄渾長卷',
      era: '先秦至西漢・史傳文學',
      recommendTag: '🔥 故事史傳必挑戰',
      goalTags: ['story'],
      href: 'shiji/index.html',
      storageKey: 'shiji100_reading_state_v1',
      totalPassages: 100,
      totalQuestions: 407,
      maxStars: 300,
      primaryColor: '#991b1b',
      badgeBg: '#fee2e2',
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
      name: '《世說新語》',
      fullTitle: '挑戰百篇《世說新語》文言文閱讀測驗',
      subtitle: '魏晉風流・清談機智軼事',
      era: '漢末至東晉・志人小說',
      recommendTag: '✨ 機智短篇超有趣',
      goalTags: ['wit'],
      href: 'shishuo/index.html',
      storageKey: 'shishuo100_reading_state_v1',
      totalPassages: 100,
      totalQuestions: 400,
      maxStars: 300,
      primaryColor: '#0f766e',
      badgeBg: '#ccfbf1',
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
    }
  ];

  // 全航道總艦隊稱號（依三典總過關篇數 0 ~ 300 晉升）
  const FLEET_RANKS = [
    { minCleared: 0, title: '啟航新水手', badge: '初登航道' },
    { minCleared: 10, title: '破浪書僮', badge: '揚帆起步' },
    { minCleared: 30, title: '乘風學士', badge: '漸入佳境' },
    { minCleared: 60, title: '博覽舵手', badge: '穩掌文心' },
    { minCleared: 100, title: '百篇領航員', badge: '百關達陣' },
    { minCleared: 180, title: '雙典大副', badge: '貫通古今' },
    { minCleared: 250, title: '三典提督', badge: '文壇宿將' },
    { minCleared: 300, title: '國文航道大航海王', badge: '三百稱霸' }
  ];

  const GOAL_TIPS = {
    all: '',
    beginner: '🌱 新手啟蒙推薦：《論語》每篇精鍊、句式對仗清晰，搭配重點注釋與朗讀，最容易建立第一份文言成就感！',
    story: '🔥 故事史傳推薦：《史記》情節高潮迭起，從戰國四君到楚漢爭霸，讀完 100 篇直接打通會考長篇文言敘事！',
    wit: '✨ 機智短篇推薦：《世說新語》短小精悍、充滿幽默反轉與名士機鋒，還有三十六門類目速查，刷題超紓壓！'
  };

  let toastTimer = null;
  let lastPlayedBook = BOOKS[0];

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

    BOOKS.forEach(book => {
      const s = computeBookStats(book);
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

      // 更新各典籍卡片的即時進度 UI
      const pct = Math.min(100, Math.round((s.cleared / book.totalPassages) * 100));
      const rankEl = document.getElementById(`rank-${book.id}`);
      const starsEl = document.getElementById(`stars-${book.id}`);
      const barEl = document.getElementById(`bar-${book.id}`);
      const metaLeftEl = document.getElementById(`meta-left-${book.id}`);
      const metaRightEl = document.getElementById(`meta-right-${book.id}`);
      const ctaEl = document.getElementById(`cta-${book.id}`);

      if (rankEl) rankEl.textContent = s.currentRank.title;
      if (starsEl) starsEl.textContent = `${s.stars} / ${book.maxStars} ★`;
      if (barEl) barEl.style.width = `${pct}%`;
      if (metaLeftEl) metaLeftEl.textContent = `已通關 ${s.cleared} / ${book.totalPassages} 篇 (${pct}%)`;
      if (metaRightEl) {
        metaRightEl.textContent = s.wrongCount > 0 ? `錯題 ${s.wrongCount} 題` : (s.accuracy !== null ? `正確率 ${s.accuracy}%` : '尚未啟航');
      }
      if (ctaEl) {
        ctaEl.textContent = s.cleared > 0
          ? `繼續挑戰${book.name}（第 ${Math.min(book.totalPassages, s.cleared + 1)} 關）`
          : `進入${book.name}練功房`;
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
      : '點選下方任一典籍立即展開航程';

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
  }

  // 主 CTA：若已有進度，直接續航最近挑戰的典籍；否則平滑捲動到三大典籍區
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

  // 學習目標推薦篩選
  window.filterByGoal = function (goalKey, btnEl) {
    document.querySelectorAll('.goal-pill').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    const tipBanner = document.getElementById('goalTipBanner');
    const tipText = document.getElementById('goalTipText');
    if (goalKey === 'all') {
      tipBanner.classList.remove('show');
    } else {
      tipText.textContent = GOAL_TIPS[goalKey] || '';
      tipBanner.classList.add('show');
    }

    document.querySelectorAll('.book-card').forEach(card => {
      const id = card.getAttribute('data-book');
      const book = BOOKS.find(b => b.id === id);
      card.classList.remove('dimmed', 'highlighted');
      if (goalKey !== 'all' && book) {
        if (book.goalTags.includes(goalKey)) {
          card.classList.add('highlighted');
        } else {
          card.classList.add('dimmed');
        }
      }
    });
  };

  // 開啟十卷目錄預覽 Modal
  window.openVolumeModal = function (bookId) {
    const book = BOOKS.find(b => b.id === bookId);
    if (!book) return;

    const header = document.getElementById('volModalHeader');
    const title = document.getElementById('volModalTitle');
    const body = document.getElementById('volModalBody');
    const goBtn = document.getElementById('volModalGoBtn');

    header.style.background = `linear-gradient(135deg, ${book.primaryColor}, #0c3559)`;
    title.textContent = `${book.name}十大主題卷軸總覽（共 ${book.totalPassages} 篇）`;
    goBtn.href = book.href;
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

  // 匯出三典整合總存檔
  window.exportAllBooksBackup = function () {
    const payload = {
      format: 'xuesixuan_wenyan_hub_backup_v1',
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
      showToast('目前三部典籍皆尚無作答紀錄可匯出喔！');
      return;
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `學思軒文言文練功房_三典總存檔_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`已成功匯出 ${count} 部典籍的整合學習存檔！`);
  };

  // 匯入三典整合總存檔
  window.importAllBooksBackup = function (event) {
    const file = event.target && event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || parsed.format !== 'xuesixuan_wenyan_hub_backup_v1' || !parsed.books) {
          showToast('檔案格式不符，請選擇由本首頁匯出的「三典總存檔」JSON。');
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
    showToast('已同步最新三典學習戰績！');
  };

  // 初始化與自動同步監聽
  document.addEventListener('DOMContentLoaded', function () {
    refreshDashboard();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // 點擊遮罩或按 ESC 關閉彈窗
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

  // 從子網頁返回或分頁切換時即時刷新進度
  window.addEventListener('pageshow', refreshDashboard);
  window.addEventListener('focus', refreshDashboard);
  window.addEventListener('storage', refreshDashboard);
})();
