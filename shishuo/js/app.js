/* =========================================================
   挑戰百篇《世說新語》文言文閱讀測驗 - 核心闖關與評量引擎
   ========================================================= */
(function () {
  const STORAGE_KEY = 'shishuo100_reading_state_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const PASS_THRESHOLD = 0.6; // 答對率達 60% 即過關解鎖下一關

  let PASSAGES = [];
  let VOLUMES = [];
  let RANKS = [];
  let STRATEGIES = [];
  let CATEGORIES36 = [];

  // 預設持久化狀態
  const defaultState = {
    unlockMode: 'sequential', // 'sequential' | 'free'
    soundEnabled: true,
    autoRemoveWrong: true,
    fontSizeIndex: 0, // 0=標準, 1=加大, 2=特大
    profile: { className: '', seatNo: '', studentName: '' },
    lastCloudSync: '',
    records: {}, // { [passageId]: { bestCorrect, total, bestRate, stars, attempts, lastPlayed } }
    favorites: [], // [passageId, ...]
    wrongBook: {} // { `${passageId}_${qIndex}`: { passageId, qIndex, wrongCount, lastTime } }
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  let state = loadState();
  let currentView = 'map';
  let activeVol = 1;
  let mapFilter = 'all';
  let currentPassage = null;
  let currentAnswers = {}; // { qIndex: optionIndex }
  let isSubmitted = false;
  let notesCollapsed = false;
  let isSpeaking = false;
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefaultState(),
        ...parsed,
        profile: { className: '', seatNo: '', studentName: '', ...(parsed.profile || {}) },
        records: parsed.records || {},
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        wrongBook: parsed.wrongBook || {}
      };
    } catch (e) {
      return cloneDefaultState();
    }
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toastBox');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // ---------------- 解鎖與進度計算 ----------------
  function isCleared(passageId) {
    const rec = state.records[passageId];
    return !!(rec && rec.stars >= 1);
  }

  function isUnlocked(passage) {
    if (!passage) return false;
    if (state.unlockMode === 'free') return true;
    if (passage.stage === 1) return true;
    if (isCleared(passage.id)) return true;
    const prev = PASSAGES.find(p => p.vol === passage.vol && p.stage === passage.stage - 1);
    return prev ? isCleared(prev.id) : true;
  }

  function getDifficultyLabel(diff) {
    if (diff === 1) return { text: '★ 入門', cls: 'diff-1' };
    if (diff === 3) return { text: '★★★ 挑戰', cls: 'diff-3' };
    return { text: '★★ 進階', cls: 'diff-2' };
  }

  function calcStars(correct, total) {
    const rate = total > 0 ? correct / total : 0;
    if (rate === 1) return 3;
    if (rate >= 0.75) return 2;
    if (rate >= PASS_THRESHOLD) return 1;
    return 0;
  }

  function renderStarsHtml(stars) {
    let html = '';
    for (let i = 1; i <= 3; i++) {
      html += i <= stars ? '★' : '<span class="dim">★</span>';
    }
    return html;
  }

  function getStatsSummary() {
    let cleared = 0;
    let totalStars = 0;
    let totalCorrect = 0;
    let totalQuestions = 0;
    let attemptedPassages = 0;

    PASSAGES.forEach(p => {
      const rec = state.records[p.id];
      if (rec) {
        attemptedPassages++;
        if (rec.stars >= 1) cleared++;
        totalStars += rec.stars || 0;
        totalCorrect += rec.bestCorrect || 0;
        totalQuestions += rec.total || p.questions.length;
      }
    });

    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : null;
    let currentRank = RANKS[0];
    let nextRank = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (cleared >= RANKS[i].minCleared) {
        currentRank = RANKS[i];
        nextRank = RANKS[i + 1] || null;
      }
    }

    return { cleared, totalStars, accuracy, attemptedPassages, currentRank, nextRank };
  }

  function findNextRecommendedPassage() {
    // 優先找當前卷軸第一個尚未通關且已解鎖的關卡
    const inActiveVol = PASSAGES.find(p => p.vol === activeVol && isUnlocked(p) && !isCleared(p.id));
    if (inActiveVol) return inActiveVol;
    // 其次找全站第一個尚未通關且已解鎖的關卡
    const anyUnlocked = PASSAGES.find(p => isUnlocked(p) && !isCleared(p.id));
    if (anyUnlocked) return anyUnlocked;
    return PASSAGES[0];
  }

  // ---------------- 更新儀表板與導覽狀態 ----------------
  function updateHeaderAndDashboard() {
    const stats = getStatsSummary();
    const totalCount = PASSAGES.length || 100;
    const maxStars = totalCount * 3;

    // 導覽計數
    const wrongCount = Object.keys(state.wrongBook).length;
    const favCount = state.favorites.length;
    document.getElementById('navWrongCount').textContent = wrongCount;
    document.getElementById('navFavCount').textContent = favCount;

    // 模式按鈕
    const modeBtn = document.getElementById('btnModeToggle');
    const modeText = document.getElementById('modeToggleText');
    const mapDesc = document.getElementById('mapModeDesc');
    if (state.unlockMode === 'free') {
      modeBtn.classList.add('free-mode');
      modeBtn.innerHTML = `<i data-lucide="unlock"></i><span id="modeToggleText">自由探索</span>`;
      if (mapDesc) {
        mapDesc.textContent = '目前為「自由探索模式」：全部 100 篇皆已開放，可直接挑選任意篇目進行閱讀測驗與課堂導讀。';
      }
    } else {
      modeBtn.classList.remove('free-mode');
      modeBtn.innerHTML = `<i data-lucide="lock"></i><span id="modeToggleText">依序闖關</span>`;
      if (mapDesc) {
        mapDesc.textContent = '目前為「依序闖關模式」：每卷第 1 篇預設開啟，答對率達 60% 即過關並解鎖下一篇（右上角可切換自由探索）。';
      }
    }

    // 儀表板
    document.getElementById('rankBadgeLabel').textContent = stats.currentRank.badge;
    document.getElementById('rankTitleText').textContent = stats.currentRank.title;
    document.getElementById('rankNextHint').textContent = stats.nextRank
      ? `再過 ${stats.nextRank.minCleared - stats.cleared} 關晉升「${stats.nextRank.title}」`
      : '恭喜達成最高榮耀「魏晉風骨大師」！';

    document.getElementById('statCleared').textContent = stats.cleared;
    document.getElementById('statClearedBar').style.width = `${Math.min(100, (stats.cleared / totalCount) * 100)}%`;

    document.getElementById('statStars').textContent = stats.totalStars;
    document.getElementById('statStarsBar').style.width = `${Math.min(100, (stats.totalStars / maxStars) * 100)}%`;

    document.getElementById('statAccuracy').textContent = stats.accuracy === null ? '--' : stats.accuracy;
    document.getElementById('statTotalAttempts').textContent =
      stats.attemptedPassages > 0 ? `已挑戰 ${stats.attemptedPassages} 篇選文` : '尚未作答任何篇目';

    const nextP = findNextRecommendedPassage();
    const continueLabel = document.getElementById('continueBtnLabel');
    if (continueLabel && nextP) {
      continueLabel.textContent =
        stats.cleared === 0
          ? `開始第 ${String(nextP.id).padStart(2, '0')} 關：${nextP.title}`
          : `繼續闖關（第 ${String(nextP.id).padStart(2, '0')} 篇）`;
    }

    // 音效與自動移除設定同步
    const soundBtn = document.getElementById('btnSoundToggle');
    if (soundBtn) {
      soundBtn.textContent = state.soundEnabled ? '🔊 音效：開啟' : '🔇 音效：靜音';
    }
    const autoRm = document.getElementById('wbAutoRemove');
    if (autoRm) autoRm.checked = !!state.autoRemoveWrong;

    // 導覽列學生姓名顯示
    const navProfileLabel = document.getElementById('navProfileLabel');
    if (navProfileLabel) {
      const pf = state.profile || {};
      if (pf.studentName) {
        const clsPart = pf.className ? `${pf.className}` : '';
        const seatPart = pf.seatNo ? `-${pf.seatNo}` : '';
        navProfileLabel.textContent = `${clsPart}${seatPart} ${pf.studentName}`.trim();
      } else {
        navProfileLabel.textContent = '護照／成績單';
      }
    }

    if (window.ShishuoPassport && typeof window.ShishuoPassport.updateCloudIndicator === 'function') {
      window.ShishuoPassport.updateCloudIndicator();
    }

    refreshIcons();
  }

  // ---------------- 視圖切換 ----------------
  window.switchView = function (viewName) {
    stopTTS();
    currentView = viewName;

    document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const navBtn = document.getElementById(`nav-${viewName}`);
    if (navBtn) navBtn.classList.add('active');

    // 進入作答模式時隱藏 Hero 節省垂直空間，回到地圖顯示 Hero
    const hero = document.getElementById('heroSection');
    if (hero) {
      hero.style.display = viewName === 'quiz' ? 'none' : 'block';
    }

    if (viewName === 'map') {
      renderVolumeTabs();
      renderStageGrid();
    } else if (viewName === 'strategy') {
      renderStrategyView();
    } else if (viewName === 'wrongbook') {
      renderWrongBookView();
    } else if (viewName === 'favorites') {
      renderFavoritesView();
    } else if (viewName === 'passport') {
      if (window.ShishuoPassport && typeof window.ShishuoPassport.renderPassportView === 'function') {
        window.ShishuoPassport.renderPassportView();
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshIcons();
  };

  window.backToMap = function () {
    switchView('map');
  };

  window.toggleUnlockMode = function () {
    state.unlockMode = state.unlockMode === 'sequential' ? 'free' : 'sequential';
    persistState();
    updateHeaderAndDashboard();
    if (currentView === 'map') renderStageGrid();
    showToast(
      state.unlockMode === 'free'
        ? '🔓 已切換為「自由探索模式」：百篇關卡全部開放！'
        : '🔒 已切換為「依序闖關模式」：逐關解鎖挑戰！'
    );
  };

  window.continueChallenge = function () {
    const nextP = findNextRecommendedPassage();
    if (nextP) openPassage(nextP.id);
  };

  window.randomChallenge = function () {
    const candidates = PASSAGES.filter(p => isUnlocked(p) && !isCleared(p.id));
    const pool = candidates.length > 0 ? candidates : PASSAGES.filter(p => isUnlocked(p));
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    activeVol = pick.vol;
    openPassage(pick.id);
    showToast(`🎲 隨機抽中：第 ${String(pick.id).padStart(2, '0')} 篇〈${pick.title}〉`);
  };

  // ---------------- 渲染十大卷軸與關卡地圖 ----------------
  function renderVolumeTabs() {
    const container = document.getElementById('volumeTabsGrid');
    if (!container) return;

    container.innerHTML = VOLUMES.map(v => {
      const volPassages = PASSAGES.filter(p => p.vol === v.vol);
      const clearedCount = volPassages.filter(p => isCleared(p.id)).length;
      const pct = volPassages.length ? Math.round((clearedCount / volPassages.length) * 100) : 0;
      const isAct = activeVol === v.vol && mapFilter !== 'all100';
      return `
        <button class="vol-tab-card ${isAct ? 'active' : ''}"
                style="--vol-color:${v.color}; --vol-bg:${v.badgeBg};"
                onclick="selectVolume(${v.vol})">
          <div class="vol-tab-top">
            <span class="vol-code-pill">${escapeHtml(v.code)}・${escapeHtml(v.rangeText)}</span>
            <span class="vol-progress-pill ${clearedCount === volPassages.length && volPassages.length > 0 ? 'completed' : ''}">
              ${clearedCount}/${volPassages.length}
            </span>
          </div>
          <div class="vol-tab-name serif">${escapeHtml(v.title)}</div>
          <div class="vol-tab-mini-bar">
            <div class="vol-tab-mini-fill" style="width:${pct}%"></div>
          </div>
        </button>
      `;
    }).join('');
  }

  window.selectVolume = function (volNum) {
    activeVol = volNum;
    if (mapFilter === 'all100') {
      mapFilter = 'all';
      document.querySelectorAll('#filterChips .filter-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === 'all');
      });
    }
    renderVolumeTabs();
    renderStageGrid();
  };

  window.setMapFilter = function (filterVal, btnEl) {
    mapFilter = filterVal;
    document.querySelectorAll('#filterChips .filter-chip').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderVolumeTabs();
    renderStageGrid();
  };

  window.renderStageGrid = function () {
    const query = (document.getElementById('mapSearchInput')?.value || '').trim().toLowerCase();
    const bannerEl = document.getElementById('volumeBanner');
    const gridEl = document.getElementById('stagesGrid');
    if (!gridEl) return;

    const searchAcrossAll = query.length > 0 || mapFilter === 'all100';
    let list = searchAcrossAll ? [...PASSAGES] : PASSAGES.filter(p => p.vol === activeVol);

    if (mapFilter === 'uncleared') list = list.filter(p => !isCleared(p.id));
    if (mapFilter === 'cleared') list = list.filter(p => isCleared(p.id));
    if (mapFilter === 'diff1') list = list.filter(p => p.difficulty === 1);
    if (mapFilter === 'diff2') list = list.filter(p => p.difficulty === 2);
    if (mapFilter === 'diff3') list = list.filter(p => p.difficulty === 3);

    if (query) {
      list = list.filter(p => {
        const hay = [
          String(p.id),
          p.title,
          p.source,
          p.category,
          (p.idioms || []).join(' '),
          p.text
        ].join(' ').toLowerCase();
        return hay.includes(query);
      });
    }

    // 渲染卷軸橫幅
    if (bannerEl) {
      if (searchAcrossAll) {
        bannerEl.innerHTML = `
          <div>
            <h3 class="serif">${query ? `搜尋「${escapeHtml(query)}」的結果` : '全站百篇《世說新語》總覽'}</h3>
            <p>共找到 <strong>${list.length}</strong> 篇符合條件的閱讀測驗關卡</p>
          </div>
          <div class="volume-banner-meta">
            <span class="meta-pill">涵蓋 10 大主題卷軸</span>
            <span class="meta-pill">共 ${PASSAGES.length} 篇文言文</span>
          </div>
        `;
      } else {
        const volInfo = VOLUMES.find(v => v.vol === activeVol) || VOLUMES[0];
        const volItems = PASSAGES.filter(p => p.vol === activeVol);
        const volCleared = volItems.filter(p => isCleared(p.id)).length;
        const volStars = volItems.reduce((sum, p) => sum + ((state.records[p.id]?.stars) || 0), 0);
        bannerEl.style.borderLeftColor = volInfo.color;
        bannerEl.innerHTML = `
          <div>
            <h3 class="serif">${escapeHtml(volInfo.code)}｜${escapeHtml(volInfo.title)}</h3>
            <p>${escapeHtml(volInfo.subtitle)}</p>
          </div>
          <div class="volume-banner-meta">
            <span class="meta-pill">門類：${escapeHtml(volInfo.era)}</span>
            <span class="meta-pill">通關：${volCleared} / ${volItems.length} 篇</span>
            <span class="meta-pill">星數：${volStars} / ${volItems.length * 3} ★</span>
          </div>
        `;
      }
    }

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state-box" style="grid-column:1/-1;">
          <h3 class="serif">找不到符合條件的篇目</h3>
          <p>請嘗試更換搜尋關鍵字或切換篩選條件。</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = list.map(p => buildStageCardHtml(p)).join('');
    refreshIcons();
  };

  function buildStageCardHtml(p) {
    const unlocked = isUnlocked(p);
    const rec = state.records[p.id];
    const cleared = isCleared(p.id);
    const starred = state.favorites.includes(p.id);
    const diff = getDifficultyLabel(p.difficulty);
    const numStr = String(p.id).padStart(2, '0');
    const previewText = (p.text || '').replace(/\n+/g, ' ');

    let statusPillHtml = `<span class="stage-score-pill pending">待挑戰・${p.questions.length} 題</span>`;
    let ctaText = '進入闖關 ➔';
    if (!unlocked) {
      statusPillHtml = `<span class="stage-score-pill locked">🔒 未解鎖</span>`;
      ctaText = '通關前篇解鎖';
    } else if (cleared) {
      const pct = Math.round((rec.bestRate || 0) * 100);
      statusPillHtml = `<span class="stage-score-pill">最佳 ${rec.bestCorrect}/${rec.total} (${pct}%)</span>`;
      ctaText = '再次精練 ➔';
    } else if (rec) {
      const pct = Math.round((rec.bestRate || 0) * 100);
      statusPillHtml = `<span class="stage-score-pill pending">上次 ${rec.bestCorrect}/${rec.total} (${pct}%)</span>`;
      ctaText = '捲土重來 ➔';
    }

    const idiomsHtml = (p.idioms || []).slice(0, 2).map(id => `<span class="tag-pill idiom">${escapeHtml(id)}</span>`).join('');

    return `
      <div class="stage-card ${cleared ? 'cleared' : ''} ${!unlocked ? 'locked' : ''}"
           onclick="handleStageClick(${p.id})">
        <div class="stage-card-header">
          <div class="stage-num-badge">${numStr}</div>
          <div class="stage-main-info">
            <div class="stage-title-row">
              <span class="stage-title serif">${escapeHtml(p.title)}</span>
              <button class="star-fav-btn ${starred ? 'starred' : ''}"
                      onclick="event.stopPropagation(); toggleFavorite(${p.id})"
                      title="${starred ? '取消收藏' : '加入收藏'}">★</button>
            </div>
            <div class="stage-source">${escapeHtml(p.source)}・${escapeHtml(p.category)}</div>
          </div>
          <div class="stage-status-right">
            <div class="star-row">${renderStarsHtml(rec ? rec.stars : 0)}</div>
            ${statusPillHtml}
          </div>
        </div>

        <div class="stage-preview serif">${escapeHtml(previewText)}</div>

        <div class="stage-footer">
          <div class="stage-tags">
            <span class="tag-pill ${diff.cls}">${diff.text}</span>
            ${idiomsHtml}
          </div>
          <span class="stage-cta">${ctaText}</span>
        </div>
      </div>
    `;
  }

  window.handleStageClick = function (passageId) {
    const p = PASSAGES.find(item => item.id === passageId);
    if (!p) return;
    if (!isUnlocked(p)) {
      showToast('🔒 請先通過本卷上一關（答對率 ≥ 60%），或點右上角切換「自由探索」模式！');
      return;
    }
    openPassage(passageId);
  };

  // ---------------- 單篇閱讀測驗開啟與渲染 ----------------
  window.openPassage = function (passageId) {
    const p = PASSAGES.find(item => item.id === passageId);
    if (!p) return;

    stopTTS();
    currentPassage = p;
    activeVol = p.vol;
    currentAnswers = {};
    isSubmitted = false;
    notesCollapsed = false;

    renderPassageWorkspace();
    switchView('quiz');
  };

  function renderPassageWorkspace() {
    const p = currentPassage;
    if (!p) return;

    const volInfo = VOLUMES.find(v => v.vol === p.vol);
    const diff = getDifficultyLabel(p.difficulty);
    const numStr = String(p.id).padStart(2, '0');

    // 頂部上一篇 / 下一篇按鈕狀態
    const prevP = PASSAGES.find(x => x.id === p.id - 1);
    const nextP = PASSAGES.find(x => x.id === p.id + 1);
    const btnPrev = document.getElementById('btnPrevPassage');
    const btnNext = document.getElementById('btnNextPassage');
    btnPrev.disabled = !prevP;
    btnPrev.style.opacity = prevP ? '1' : '0.45';
    btnNext.disabled = !nextP || !isUnlocked(nextP);
    btnNext.style.opacity = nextP && isUnlocked(nextP) ? '1' : '0.45';

    // 左欄徽章與標題
    const idiomsBadges = (p.idioms || []).map(i => `<span class="tag-pill idiom">成語：${escapeHtml(i)}</span>`).join('');
    document.getElementById('qzBadges').innerHTML = `
      <span class="vol-code-pill" style="background:${volInfo.badgeBg};color:${volInfo.color};">${escapeHtml(volInfo.code)}・第 ${numStr} 篇</span>
      <span class="tag-pill ${diff.cls}">${diff.text}</span>
      <span class="tag-pill">${escapeHtml(p.category)}</span>
      ${idiomsBadges}
    `;
    document.getElementById('qzTitle').textContent = p.title;
    document.getElementById('qzSource').textContent = `出處：${p.source}`;

    // 收藏按鈕
    const favBtn = document.getElementById('qzFavBtn');
    const isFav = state.favorites.includes(p.id);
    favBtn.classList.toggle('starred', isFav);

    // 文言文原文
    const textBox = document.getElementById('qzClassicalText');
    applyFontSizeClass(textBox);
    const paragraphs = (p.text || '').split(/\n+/).filter(Boolean);
    textBox.innerHTML = paragraphs.map(seg => `<p>${escapeHtml(seg)}</p>`).join('');

    // 重點注釋
    const notesEl = document.getElementById('qzNotesList');
    notesEl.classList.toggle('collapsed', notesCollapsed);
    document.getElementById('notesToggleIcon').textContent = notesCollapsed ? '▸' : '▾';
    document.getElementById('btnToggleNotes').classList.toggle('active', !notesCollapsed);
    notesEl.innerHTML = (p.notes || []).map(n => `
      <div class="note-item"><strong>${escapeHtml(n.word)}</strong>${escapeHtml(n.meaning)}</div>
    `).join('');

    // 翻譯與訣竅（交卷前隱藏，交卷後自動顯示）
    const transParagraphs = (p.translation || '').split(/\n+/).filter(Boolean);
    document.getElementById('qzTranslation').innerHTML = transParagraphs.map(seg => `<p>${escapeHtml(seg)}</p>`).join('');
    document.getElementById('qzTipsList').innerHTML = (p.tips || []).map(t => `<li>${escapeHtml(t)}</li>`).join('');
    const studyEl = document.getElementById('postSubmitStudy');
    if (studyEl) {
      studyEl.classList.toggle('visible', isSubmitted);
      studyEl.classList.remove('study-pulse');
      const leftPanel = studyEl.closest('.passage-panel');
      if (leftPanel && !isSubmitted) leftPanel.scrollTop = 0;
    }

    // 右欄結算橫幅與交卷列
    document.getElementById('resultSummaryCard').classList.remove('visible', 'failed');
    document.getElementById('submitBar').style.display = 'flex';

    // 渲染題目列表
    renderQuestionsList();
    updateSubmitProgress();
    refreshIcons();
  }

  function renderQuestionsList() {
    const p = currentPassage;
    const container = document.getElementById('qzQuestionsList');
    if (!p || !container) return;

    container.innerHTML = p.questions.map((qObj, qIdx) => {
      const chosen = currentAnswers[qIdx];
      let cardCls = '';
      let statusTagHtml = '';

      if (isSubmitted) {
        const right = chosen === qObj.answer;
        cardCls = right ? 'is-correct' : 'is-wrong';
        statusTagHtml = right
          ? `<span class="q-status-tag correct">✔ 答對</span>`
          : `<span class="q-status-tag wrong">✘ 答錯（正解：${LETTERS[qObj.answer]}）</span>`;
      }

      const optionsHtml = qObj.options.map((optText, oIdx) => {
        let optCls = '';
        if (!isSubmitted) {
          if (chosen === oIdx) optCls = 'selected';
        } else {
          if (oIdx === qObj.answer) optCls = 'correct-answer';
          else if (chosen === oIdx) optCls = 'wrong-selected';
        }

        return `
          <button class="option-item ${optCls}"
                  ${isSubmitted ? 'disabled' : ''}
                  onclick="selectOption(${qIdx}, ${oIdx})">
            <span class="option-letter">${LETTERS[oIdx]}</span>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="question-card ${cardCls}" id="qcard-${qIdx}">
          <div class="q-meta">
            <span class="q-num-pill">第 ${qIdx + 1} 題</span>
            <span class="q-type-pill">${escapeHtml(qObj.type || '文意理解')}</span>
            ${statusTagHtml}
          </div>
          <div class="q-stem">${escapeHtml(qObj.q)}</div>
          <div class="options-list">${optionsHtml}</div>
          <div class="q-explanation ${isSubmitted ? 'visible' : ''}">
            <div class="q-explanation-head">📜 【學思軒名師詳解】正確答案：(${LETTERS[qObj.answer]})</div>
            <div>${escapeHtml(qObj.explanation)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  window.selectOption = function (qIdx, oIdx) {
    if (isSubmitted) return;
    currentAnswers[qIdx] = oIdx;
    const card = document.getElementById(`qcard-${qIdx}`);
    if (card) card.classList.remove('unanswered-highlight');
    renderQuestionsList();
    updateSubmitProgress();
  };

  function updateSubmitProgress() {
    if (!currentPassage) return;
    const total = currentPassage.questions.length;
    const answered = Object.keys(currentAnswers).length;
    const el = document.getElementById('submitProgressText');
    if (el) {
      el.innerHTML = `已作答 <strong style="color:var(--primary);">${answered}</strong> / ${total} 題`;
    }
  }

  // ---------------- 交卷核對成績、解鎖下一關、寫入錯題本 ----------------
  window.submitCurrentQuiz = function () {
    const p = currentPassage;
    if (!p || isSubmitted) return;

    const total = p.questions.length;
    const missingIdx = p.questions.findIndex((_, idx) => currentAnswers[idx] === undefined);
    if (missingIdx !== -1) {
      const card = document.getElementById(`qcard-${missingIdx}`);
      if (card) {
        card.classList.add('unanswered-highlight');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast(`✏️ 第 ${missingIdx + 1} 題尚未作答，請完成後再交卷！`);
      return;
    }

    isSubmitted = true;
    let correctCount = 0;
    let addedWrong = 0;
    let removedWrong = 0;
    const wrongItemsForCloud = [];

    p.questions.forEach((qObj, qIdx) => {
      const key = `${p.id}_${qIdx}`;
      if (currentAnswers[qIdx] === qObj.answer) {
        correctCount++;
        if (state.autoRemoveWrong && state.wrongBook[key]) {
          delete state.wrongBook[key];
          removedWrong++;
        }
      } else {
        const existing = state.wrongBook[key];
        state.wrongBook[key] = {
          passageId: p.id,
          qIndex: qIdx,
          wrongCount: existing ? (existing.wrongCount || 1) + 1 : 1,
          lastTime: Date.now()
        };
        wrongItemsForCloud.push({
          passageId: p.id,
          title: p.title,
          qNum: qIdx + 1,
          type: qObj.type || '文意理解'
        });
        addedWrong++;
      }
    });

    const rate = correctCount / total;
    const stars = calcStars(correctCount, total);
    const passed = stars >= 1;
    const prevRec = state.records[p.id];
    const wasClearedBefore = !!(prevRec && prevRec.stars >= 1);

    state.records[p.id] = {
      bestCorrect: Math.max(correctCount, prevRec?.bestCorrect || 0),
      total,
      bestRate: Math.max(rate, prevRec?.bestRate || 0),
      stars: Math.max(stars, prevRec?.stars || 0),
      attempts: (prevRec?.attempts || 0) + 1,
      lastPlayed: Date.now()
    };

    persistState();
    updateHeaderAndDashboard();
    renderQuestionsList();

    // 交卷後自動收合左欄重點注釋，騰出空間並立即展開「全文白話翻譯與答題訣竅」
    notesCollapsed = true;
    const notesElOnSubmit = document.getElementById('qzNotesList');
    if (notesElOnSubmit) notesElOnSubmit.classList.add('collapsed');
    const notesIconOnSubmit = document.getElementById('notesToggleIcon');
    if (notesIconOnSubmit) notesIconOnSubmit.textContent = '▸';
    const notesBtnOnSubmit = document.getElementById('btnToggleNotes');
    if (notesBtnOnSubmit) notesBtnOnSubmit.classList.remove('active');

    const studyElOnSubmit = document.getElementById('postSubmitStudy');
    if (studyElOnSubmit) {
      studyElOnSubmit.classList.add('visible');
      studyElOnSubmit.classList.remove('study-pulse');
      void studyElOnSubmit.offsetWidth;
      studyElOnSubmit.classList.add('study-pulse');
    }
    document.getElementById('submitBar').style.display = 'none';

    // 更新下一篇按鈕狀態（過關後立刻解鎖！）
    const nextP = PASSAGES.find(x => x.id === p.id + 1);
    const btnNextTop = document.getElementById('btnNextPassage');
    if (btnNextTop) {
      const canNext = !!(nextP && isUnlocked(nextP));
      btnNextTop.disabled = !canNext;
      btnNextTop.style.opacity = canNext ? '1' : '0.45';
    }

    // 渲染結果總結卡片
    const resCard = document.getElementById('resultSummaryCard');
    const pct = Math.round(rate * 100);
    resCard.classList.add('visible');
    resCard.classList.toggle('failed', !passed);

    let titleMsg = '💪 再接再厲！';
    if (stars === 3) titleMsg = '🏆 滿分通關！魏晉風骨讚賞！';
    else if (stars === 2) titleMsg = '🎉 優秀過關！實力大增！';
    else if (stars === 1) titleMsg = '✨ 達標過關！成功解鎖！';

    document.getElementById('resBadgeTitle').textContent = titleMsg;
    document.getElementById('resStarsBig').innerHTML = renderStarsHtml(stars);

    let extraHint = '';
    if (passed && !wasClearedBefore && nextP && nextP.vol === p.vol) {
      extraHint = `｜🔓 已解鎖下一關〈${nextP.title}〉！`;
    } else if (!passed) {
      extraHint = '｜答對率達 60% 即可過關，先看看翻譯、詳解與答題訣竅吧！';
    }
    if (addedWrong > 0) extraHint += `（${addedWrong} 題已收錄至錯題本）`;
    if (removedWrong > 0) extraHint += `（${removedWrong} 題已熟練移出錯題本）`;

    document.getElementById('resScoreLine').textContent =
      `本次作答：答對 ${correctCount} / ${total} 題（正確率 ${pct}%）${extraHint}`;

    const btnNextAfter = document.getElementById('btnNextStageAfterPass');
    if (btnNextAfter) {
      if (nextP && isUnlocked(nextP)) {
        btnNextAfter.style.display = 'inline-flex';
        btnNextAfter.innerHTML = `<i data-lucide="arrow-right-circle" style="width:18px;height:18px;"></i> 挑戰下一關：${escapeHtml(nextP.title)}`;
      } else {
        btnNextAfter.style.display = 'none';
      }
    }

    playFeedbackSound(passed);
    refreshIcons();
    resCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestAnimationFrame(() => {
      focusStudyPanelInLeftPane(false);
    });

    // 若已設定 GAS 雲端同步與學生姓名，背景自動同步本次交卷結果至 Google 試算表
    if (window.ShishuoPassport && typeof window.ShishuoPassport.autoSyncAfterSubmit === 'function') {
      window.ShishuoPassport.autoSyncAfterSubmit({
        passageId: p.id,
        vol: p.vol,
        title: p.title,
        correct: correctCount,
        total,
        stars,
        passed,
        wrongItems: wrongItemsForCloud
      });
    }
  };

  window.retryCurrentPassage = function () {
    if (!currentPassage) return;
    currentAnswers = {};
    isSubmitted = false;
    notesCollapsed = false;
    renderPassageWorkspace();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.goAdjacentPassage = function (delta) {
    if (!currentPassage) return;
    const target = PASSAGES.find(x => x.id === currentPassage.id + delta);
    if (!target) return;
    if (!isUnlocked(target)) {
      showToast('🔒 請先通過本關再挑戰下一篇，或切換為自由探索模式！');
      return;
    }
    openPassage(target.id);
  };

  window.goNextUnlockedStage = function () {
    goAdjacentPassage(1);
  };

  function focusStudyPanelInLeftPane(allowPageScroll) {
    const el = document.getElementById('postSubmitStudy');
    if (!el || !el.classList.contains('visible')) return;
    const panel = el.closest('.passage-panel');
    const isStickyScrollable = panel && window.innerWidth > 1024 && panel.scrollHeight > panel.clientHeight + 8;
    if (isStickyScrollable) {
      const panelRect = panel.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const targetTop = Math.max(0, panel.scrollTop + (elRect.top - panelRect.top) - 16);
      panel.scrollTo({ top: targetTop, behavior: 'smooth' });
    } else if (allowPageScroll) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  window.scrollToStudyPanel = function () {
    const el = document.getElementById('postSubmitStudy');
    if (!el) return;
    el.classList.add('visible');
    el.classList.remove('study-pulse');
    void el.offsetWidth;
    el.classList.add('study-pulse');
    focusStudyPanelInLeftPane(true);
  };

  // ---------------- 閱讀輔助工具：TTS 語音朗讀、字級、注釋、收藏 ----------------
  window.toggleTTS = function () {
    if (!currentPassage) return;
    if (!('speechSynthesis' in window)) {
      showToast('此瀏覽器不支援語音朗讀功能。');
      return;
    }
    if (isSpeaking) {
      stopTTS();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${currentPassage.title}。${currentPassage.text}`);
    utter.lang = 'zh-TW';
    utter.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(v => v.lang.includes('zh-TW')) || voices.find(v => v.lang.includes('zh'));
    if (zhVoice) utter.voice = zhVoice;

    utter.onstart = () => {
      isSpeaking = true;
      const btn = document.getElementById('btnTTS');
      const txt = document.getElementById('ttsBtnText');
      if (btn) btn.classList.add('active');
      if (txt) txt.textContent = '停止朗讀';
    };
    utter.onend = utter.onerror = () => {
      isSpeaking = false;
      const btn = document.getElementById('btnTTS');
      const txt = document.getElementById('ttsBtnText');
      if (btn) btn.classList.remove('active');
      if (txt) txt.textContent = '朗讀原文';
    };
    window.speechSynthesis.speak(utter);
  };

  function stopTTS() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    const btn = document.getElementById('btnTTS');
    const txt = document.getElementById('ttsBtnText');
    if (btn) btn.classList.remove('active');
    if (txt) txt.textContent = '朗讀原文';
  }

  function applyFontSizeClass(el) {
    if (!el) return;
    el.classList.remove('font-lg', 'font-xl');
    const labels = ['字級：標準', '字級：加大', '字級：特大'];
    if (state.fontSizeIndex === 1) el.classList.add('font-lg');
    if (state.fontSizeIndex === 2) el.classList.add('font-xl');
    const lbl = document.getElementById('fontSizeLabel');
    if (lbl) lbl.textContent = labels[state.fontSizeIndex] || labels[0];
  }

  window.cycleFontSize = function () {
    state.fontSizeIndex = (state.fontSizeIndex + 1) % 3;
    persistState();
    applyFontSizeClass(document.getElementById('qzClassicalText'));
  };

  window.toggleNotesVisibility = function () {
    notesCollapsed = !notesCollapsed;
    const list = document.getElementById('qzNotesList');
    const icon = document.getElementById('notesToggleIcon');
    const btn = document.getElementById('btnToggleNotes');
    if (list) list.classList.toggle('collapsed', notesCollapsed);
    if (icon) icon.textContent = notesCollapsed ? '▸' : '▾';
    if (btn) btn.classList.toggle('active', !notesCollapsed);
  };

  window.toggleFavorite = function (passageId) {
    const idx = state.favorites.indexOf(passageId);
    if (idx === -1) {
      state.favorites.push(passageId);
      showToast('★ 已加入收藏篇目！');
    } else {
      state.favorites.splice(idx, 1);
      showToast('已從收藏篇目移出。');
    }
    persistState();
    updateHeaderAndDashboard();
    if (currentView === 'map') renderStageGrid();
    if (currentView === 'favorites') renderFavoritesView();
    if (currentPassage && currentPassage.id === passageId) {
      const btn = document.getElementById('qzFavBtn');
      if (btn) btn.classList.toggle('starred', state.favorites.includes(passageId));
    }
  };

  window.toggleCurrentFavorite = function () {
    if (currentPassage) toggleFavorite(currentPassage.id);
  };

  // ---------------- 破題錦囊與官職體系頁 ----------------
  function renderStrategyView() {
    const sGrid = document.getElementById('strategyGrid');
    if (sGrid) {
      sGrid.innerHTML = STRATEGIES.map(s => `
        <div class="strategy-card ${escapeHtml(s.color)}">
          <span class="strategy-num">${escapeHtml(s.num)}</span>
          <h3 class="strategy-title serif">${escapeHtml(s.title)}</h3>
          <p class="strategy-summary">${escapeHtml(s.summary)}</p>
          <ul class="strategy-steps">
            ${s.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    }

    const stats = getStatsSummary();
    const rGrid = document.getElementById('ranksGrid');
    if (rGrid) {
      rGrid.innerHTML = RANKS.map(r => {
        const achieved = stats.cleared >= r.minCleared;
        return `
          <div class="rank-tier-card ${achieved ? 'achieved' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
              <strong class="serif" style="color:var(--primary-dark);font-size:1.05rem;">${escapeHtml(r.title)}</strong>
              <span class="tag-pill ${achieved ? 'diff-1' : ''}">${achieved ? '✔ 已達成' : `需過 ${r.minCleared} 關`}</span>
            </div>
            <div style="font-size:0.82rem;color:var(--slate);">${escapeHtml(r.desc)}</div>
          </div>
        `;
      }).join('');
    }

    renderCategories36();
  }

  // ---------------- 《世說新語》三十六門類目速查與一鍵跳轉篩選 ----------------
  window.renderCategories36 = function () {
    const grid = document.getElementById('cat36Grid');
    if (!grid) return;
    const q = (document.getElementById('cat36SearchInput')?.value || '').trim().toLowerCase();
    const list = CATEGORIES36.filter(c => {
      if (!q) return true;
      return `${c.name} ${c.volume} ${c.meaning} ${c.note}`.toLowerCase().includes(q);
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state-box" style="grid-column:1/-1;"><h3 class="serif">找不到相符的門類</h3><p>請嘗試輸入其他關鍵字（如：德行、言語、雅量、排調）。</p></div>`;
      return;
    }

    grid.innerHTML = list.map(c => {
      const matchedCount = PASSAGES.filter(p => (p.category || '').includes(c.name) || (p.source || '').includes(c.name)).length;
      const badgeText = matchedCount > 0 ? `收錄 ${matchedCount} 篇 ➔` : '全站瀏覽 ➔';
      const safeName = escapeHtml(c.name);
      return `
        <div class="cat36-card" onclick="jumpToCategoryMap('${safeName}')" title="點擊前往闖關地圖篩選「${safeName}」門類">
          <div class="cat36-top">
            <span class="cat36-name serif">${String(c.num).padStart(2, '0')}. ${safeName}</span>
            <span class="cat36-vol-pill">${escapeHtml(c.volume)}</span>
          </div>
          <div class="cat36-meaning">${escapeHtml(c.meaning)}</div>
          <div class="cat36-note">${escapeHtml(c.note)}</div>
          <div class="cat36-footer">
            <span>點擊探索對應關卡</span>
            <span>${badgeText}</span>
          </div>
        </div>
      `;
    }).join('');
  };

  window.jumpToCategoryMap = function (catName) {
    const searchInput = document.getElementById('mapSearchInput');
    if (searchInput) searchInput.value = catName;
    switchView('map');
    showToast(`🔍 已於百篇地圖為你篩選「${catName}」相關篇目！`);
  };

  // ---------------- 錯題本與收藏頁 ----------------
  function renderWrongBookView() {
    const entries = Object.entries(state.wrongBook)
      .map(([key, item]) => {
        const passage = PASSAGES.find(p => p.id === item.passageId);
        const qObj = passage?.questions?.[item.qIndex];
        return passage && qObj ? { key, item, passage, qObj } : null;
      })
      .filter(Boolean)
      .sort((a, b) => (b.item.lastTime || 0) - (a.item.lastTime || 0));

    document.getElementById('wbSummaryText').textContent = `目前共收錄 ${entries.length} 題錯題`;
    const listEl = document.getElementById('wrongBookList');
    if (!listEl) return;

    if (entries.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state-box">
          <h3 class="serif">✨ 太棒了！目前錯題本空空如也</h3>
          <p>當你在閱讀測驗中答錯題目時，系統會自動收錄到這裡方便複習。</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = entries.map(({ key, item, passage, qObj }) => `
      <div class="wb-item">
        <div class="wb-item-top">
          <span class="wb-item-passage serif">第 ${String(passage.id).padStart(2, '0')} 篇〈${escapeHtml(passage.title)}〉・第 ${item.qIndex + 1} 題（${escapeHtml(qObj.type || '文意理解')}）</span>
          <span class="wb-count-tag">累計錯誤 ${item.wrongCount || 1} 次</span>
        </div>
        <div class="wb-item-q">${escapeHtml(qObj.q)}</div>
        <div class="wb-item-ans">✔ 正確答案：(${LETTERS[qObj.answer]}) ${escapeHtml(qObj.options[qObj.answer])}</div>
        <div class="wb-item-exp"><strong>名師詳解：</strong>${escapeHtml(qObj.explanation)}</div>
        <div class="wb-item-btns">
          <button class="tool-chip active" onclick="openPassage(${passage.id})">🎯 回到本篇重練</button>
          <button class="tool-chip" onclick="removeWrongItem('${key}')">🗑️ 我學會了，移出錯題本</button>
        </div>
      </div>
    `).join('');
  }

  window.removeWrongItem = function (key) {
    delete state.wrongBook[key];
    persistState();
    updateHeaderAndDashboard();
    renderWrongBookView();
    showToast('✔ 已從錯題本移出！');
  };

  window.saveSettings = function () {
    const cb = document.getElementById('wbAutoRemove');
    state.autoRemoveWrong = cb ? cb.checked : true;
    persistState();
  };

  function buildWrongBookPlainText() {
    const entries = Object.values(state.wrongBook)
      .map(item => {
        const passage = PASSAGES.find(p => p.id === item.passageId);
        const qObj = passage?.questions?.[item.qIndex];
        return passage && qObj ? { item, passage, qObj } : null;
      })
      .filter(Boolean);

    return entries.map(({ passage, qObj, item }, idx) =>
      `${idx + 1}. 【第${String(passage.id).padStart(2, '0')}篇 ${passage.title}（${passage.source}）】\n` +
      `題目：${qObj.q}\n` +
      `正確答案：(${LETTERS[qObj.answer]}) ${qObj.options[qObj.answer]}\n` +
      `名師詳解：${qObj.explanation}\n` +
      `（累計答錯 ${item.wrongCount || 1} 次）`
    ).join('\n\n----------------------------------------\n\n');
  }

  window.copyWrongBook = function () {
    const text = buildWrongBookPlainText();
    if (!text) {
      showToast('目前沒有錯題可複製！');
      return;
    }
    navigator.clipboard.writeText(text)
      .then(() => showToast('📋 已複製全部錯題筆記至剪貼簿！'))
      .catch(() => showToast('複製失敗，請改用下載 TXT 筆記功能。'));
  };

  window.downloadWrongBook = function () {
    const text = buildWrongBookPlainText();
    if (!text) {
      showToast('目前沒有錯題可下載！');
      return;
    }
    const blob = new Blob([`《挑戰百篇世說新語文言文閱讀測驗》個人錯題本\n\n${text}`], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '世說新語百篇閱讀測驗_錯題本.txt';
    a.click();
    showToast('💾 已下載錯題本 TXT 檔！');
  };

  window.clearWrongBook = function () {
    if (Object.keys(state.wrongBook).length === 0) return;
    if (!confirm('確定要清空所有錯題紀錄嗎？此動作無法復原。')) return;
    state.wrongBook = {};
    persistState();
    updateHeaderAndDashboard();
    renderWrongBookView();
    showToast('🧹 已清空錯題本！');
  };

  function renderFavoritesView() {
    const grid = document.getElementById('favoritesGrid');
    if (!grid) return;
    const favPassages = PASSAGES.filter(p => state.favorites.includes(p.id));
    if (favPassages.length === 0) {
      grid.innerHTML = `
        <div class="empty-state-box" style="grid-column:1/-1;">
          <h3 class="serif">尚未收藏任何篇目</h3>
          <p>點擊關卡卡片或閱讀頁右上角的「★」即可將喜愛的《世說新語》經典加入收藏！</p>
        </div>
      `;
      return;
    }
    grid.innerHTML = favPassages.map(p => buildStageCardHtml(p)).join('');
  }

  // ---------------- 進度匯出 / 匯入 / 重置 / 音效 ----------------
  window.exportProgressBackup = function () {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'shishuo100_progress_backup.json';
    a.click();
    showToast('💾 已匯出學習存檔！');
  };

  window.importProgressBackup = function (evt) {
    const file = evt.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!imported || typeof imported !== 'object' || !imported.records) {
          throw new Error('格式不正確');
        }
        state = { ...cloneDefaultState(), ...imported };
        persistState();
        updateHeaderAndDashboard();
        if (currentView === 'map') {
          renderVolumeTabs();
          renderStageGrid();
        }
        showToast('📂 學習存檔匯入成功！');
      } catch (err) {
        showToast('匯入失敗：存檔格式無效。');
      }
      evt.target.value = '';
    };
    reader.readAsText(file);
  };

  window.resetAllProgress = function () {
    if (!confirm('確定要重置所有通關紀錄、星數、收藏與錯題本嗎？此動作無法復原。')) return;
    state = cloneDefaultState();
    persistState();
    updateHeaderAndDashboard();
    switchView('map');
    showToast('↺ 已重置所有學習進度。');
  };

  window.toggleSoundEffect = function () {
    state.soundEnabled = !state.soundEnabled;
    persistState();
    updateHeaderAndDashboard();
    showToast(state.soundEnabled ? '🔊 已開啟答題音效' : '🔇 已靜音');
  };

  function playFeedbackSound(isPass) {
    if (!state.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      const notes = isPass ? [523.25, 659.25, 783.99] : [330, 261.63];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.08, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.3);
      });
    } catch (e) {}
  }

  // ---------------- 智慧合併外部進度（供通行碼與雲端同步共用） ----------------
  function mergeExternalState(incoming, mode) {
    if (!incoming || typeof incoming !== 'object') return;
    if (mode === 'replace') {
      state = {
        ...cloneDefaultState(),
        ...incoming,
        profile: { className: '', seatNo: '', studentName: '', ...(incoming.profile || state.profile || {}) },
        records: incoming.records || {},
        favorites: Array.isArray(incoming.favorites) ? incoming.favorites : [],
        wrongBook: incoming.wrongBook || {}
      };
      persistState();
      refreshAllUI();
      return;
    }

    // 智慧合併模式：保留兩邊各篇最高答對數與最大星數
    const mergedRecords = { ...state.records };
    const incRec = incoming.records || {};
    Object.keys(incRec).forEach(idStr => {
      const a = mergedRecords[idStr];
      const b = incRec[idStr];
      if (!b) return;
      if (!a) {
        mergedRecords[idStr] = { ...b };
      } else {
        mergedRecords[idStr] = {
          bestCorrect: Math.max(a.bestCorrect || 0, b.bestCorrect || 0),
          total: Math.max(a.total || 0, b.total || 0),
          bestRate: Math.max(a.bestRate || 0, b.bestRate || 0),
          stars: Math.max(a.stars || 0, b.stars || 0),
          attempts: Math.max(a.attempts || 0, b.attempts || 0),
          lastPlayed: Math.max(a.lastPlayed || 0, b.lastPlayed || 0)
        };
      }
    });

    const favSet = new Set([...(state.favorites || []), ...(incoming.favorites || [])]);
    const mergedWrong = { ...(incoming.wrongBook || {}), ...(state.wrongBook || {}) };

    // 若本機尚未填寫個人資料而匯入檔有，則自動帶入
    const curPf = state.profile || {};
    const incPf = incoming.profile || {};
    const mergedProfile = {
      className: curPf.className || incPf.className || '',
      seatNo: curPf.seatNo || incPf.seatNo || '',
      studentName: curPf.studentName || incPf.studentName || ''
    };

    state = {
      ...state,
      profile: mergedProfile,
      records: mergedRecords,
      favorites: Array.from(favSet).map(Number).sort((x, y) => x - y),
      wrongBook: mergedWrong
    };
    persistState();
    refreshAllUI();
  }

  function refreshAllUI() {
    updateHeaderAndDashboard();
    if (currentView === 'map') {
      renderVolumeTabs();
      renderStageGrid();
    } else if (currentView === 'wrongbook') {
      renderWrongBookView();
    } else if (currentView === 'favorites') {
      renderFavoritesView();
    } else if (currentView === 'strategy') {
      renderStrategyView();
    } else if (currentView === 'passport' && window.ShishuoPassport) {
      window.ShishuoPassport.renderPassportView();
    }
  }

  // 對外暴露核心橋接物件給 passport.js 使用
  window.ShishuoCore = {
    getState: () => state,
    saveState: () => { persistState(); updateHeaderAndDashboard(); },
    mergeExternalState,
    refreshAllUI,
    getPassages: () => PASSAGES,
    getVolumes: () => VOLUMES,
    getStatsSummary,
    isCleared,
    showToast
  };

  // ---------------- 初始化 ----------------
  function initApp() {
    VOLUMES = window.SHISHUO_VOLUMES || [];
    RANKS = window.SHISHUO_RANKS || [];
    STRATEGIES = window.SHISHUO_STRATEGY_GUIDE || [];
    CATEGORIES36 = window.SHISHUO_CATEGORIES_36 || [];
    PASSAGES = (window.SHISHUO_PASSAGES || []).slice().sort((a, b) => a.id - b.id);

    updateHeaderAndDashboard();
    renderVolumeTabs();
    renderStageGrid();
    refreshIcons();
  }

  window.addEventListener('DOMContentLoaded', initApp);
})();
