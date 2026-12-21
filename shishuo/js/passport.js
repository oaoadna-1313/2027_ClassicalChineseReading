/* =========================================================
   學習護照・戰績證書圖卡(PNG)・CSV成績單・進度通行碼・GAS雲端同步
   ========================================================= */
(function () {
  function core() {
    return window.ShishuoCore;
  }

  function cloudCfg() {
    return window.SHISHUO_CLOUD_CONFIG || { gasUrl: '', autoSyncOnSubmit: true, orgLabel: '學思軒・國中國文文言文閱讀素養特訓' };
  }

  function hasGasConfigured() {
    return !!(cloudCfg().gasUrl && String(cloudCfg().gasUrl).trim().startsWith('https://'));
  }

  function formatDateTime(ts) {
    const d = ts ? new Date(ts) : new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatDateCompact() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  }

  // 簡易 FNV-1a 雜湊（用於進度通行碼校驗與證書核驗碼）
  function fnv1aHex(str, len) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, len || 6);
  }

  // UTF-8 安全 Base64URL 編碼 / 解碼（支援中文班級與姓名）
  function toBase64Url(utf8Str) {
    const bytes = new TextEncoder().encode(utf8Str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64Url) {
    let b64 = b64Url.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  // ---------------- 一、學生基本資料讀寫 ----------------
  function readProfileInputs() {
    return {
      className: (document.getElementById('inputClassName')?.value || '').trim(),
      seatNo: (document.getElementById('inputSeatNo')?.value || '').trim(),
      studentName: (document.getElementById('inputStudentName')?.value || '').trim()
    };
  }

  function fillProfileInputs() {
    const st = core().getState();
    const pf = st.profile || {};
    const cEl = document.getElementById('inputClassName');
    const sEl = document.getElementById('inputSeatNo');
    const nEl = document.getElementById('inputStudentName');
    if (cEl) cEl.value = pf.className || '';
    if (sEl) sEl.value = pf.seatNo || '';
    if (nEl) nEl.value = pf.studentName || '';
  }

  window.saveStudentProfile = function () {
    const pf = readProfileInputs();
    if (!pf.studentName) {
      core().showToast('✏️ 請至少填寫「姓名」以署名戰績證書與成績單！');
      document.getElementById('inputStudentName')?.focus();
      return false;
    }
    const st = core().getState();
    st.profile = pf;
    core().saveState();
    renderPassportView();
    core().showToast(`✔ 已儲存身分：${pf.className ? pf.className + ' ' : ''}${pf.seatNo ? pf.seatNo + '號 ' : ''}${pf.studentName}`);
    return true;
  };

  function ensureProfileOrPrompt() {
    const st = core().getState();
    const inputPf = readProfileInputs();
    if (inputPf.studentName) {
      st.profile = inputPf;
      core().saveState();
    }
    const pf = st.profile || {};
    if (!pf.studentName) {
      core().showToast('✏️ 請先在左側填寫「班級、座號、姓名」後再匯出！');
      document.getElementById('inputStudentName')?.focus();
      return null;
    }
    return pf;
  }

  // ---------------- 二、古風戰績證書圖卡繪製（Canvas 1200x1620） ----------------
  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderCertificateCanvas() {
    const canvas = document.getElementById('certCanvas');
    if (!canvas || !core()) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const st = core().getState();
    const pf = st.profile || {};
    const stats = core().getStatsSummary();
    const volumes = core().getVolumes();
    const passages = core().getPassages();

    // 1. 宣紙暖色漸層背景
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#f7fcfa');
    bgGrad.addColorStop(0.5, '#f3f9f8');
    bgGrad.addColorStop(1, '#f3f0fa');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 淡淡背景裝飾圓暈
    const rad1 = ctx.createRadialGradient(180, 220, 20, 180, 220, 380);
    rad1.addColorStop(0, 'rgba(109, 40, 217, 0.065)');
    rad1.addColorStop(1, 'rgba(180, 83, 9, 0)');
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, W, H);

    const rad2 = ctx.createRadialGradient(W - 160, H - 220, 20, W - 160, H - 220, 420);
    rad2.addColorStop(0, 'rgba(15, 118, 110, 0.08)');
    rad2.addColorStop(1, 'rgba(153, 27, 27, 0)');
    ctx.fillStyle = rad2;
    ctx.fillRect(0, 0, W, H);

    // 2. 雙層秦漢朱紅與古金外框
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 8;
    roundRectPath(ctx, 36, 36, W - 72, H - 72, 22);
    ctx.stroke();

    ctx.strokeStyle = '#6d28d9';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, 54, 54, W - 108, H - 108, 16);
    ctx.stroke();

    // 四角小金方印裝飾
    const corners = [
      [66, 66], [W - 92, 66], [66, H - 92], [W - 92, H - 92]
    ];
    ctx.strokeStyle = '#6d28d9';
    ctx.lineWidth = 2.5;
    corners.forEach(([cx, cy]) => {
      ctx.strokeRect(cx, cy, 26, 26);
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(cx + 8, cy + 8, 10, 10);
    });

    // 3. 頂部學思軒印章與標題
    const sealX = W / 2 - 44;
    const sealY = 90;
    roundRectPath(ctx, sealX, sealY, 88, 88, 14);
    ctx.fillStyle = '#0f766e';
    ctx.fill();
    ctx.strokeStyle = '#ddd6fe';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, sealX + 7, sealY + 7, 74, 74, 9);
    ctx.stroke();

    ctx.fillStyle = '#f5f3ff';
    ctx.font = '900 28px "Noto Serif TC", serif';
    ctx.textAlign = 'center';
    ctx.fillText('學思', W / 2, sealY + 40);
    ctx.fillStyle = '#ddd6fe';
    ctx.fillText('軒印', W / 2, sealY + 72);

    ctx.fillStyle = '#4c1d95';
    ctx.font = '700 22px "Noto Sans TC", sans-serif';
    ctx.fillText(cloudCfg().orgLabel || '學思軒・國中國文文言文閱讀素養特訓', W / 2, 218);

    ctx.fillStyle = '#115e59';
    ctx.font = '900 50px "Noto Serif TC", serif';
    ctx.fillText('挑戰百篇《世說新語》闖關戰績證書', W / 2, 286);

    // 標題下分隔金線
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(220, 314);
    ctx.lineTo(W - 220, 314);
    ctx.stroke();

    // 4. 學生個人檔案卡片
    roundRectPath(ctx, 96, 344, W - 192, 168, 18);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 左側班級座號姓名
    const clsText = pf.className ? `${pf.className}` : '未填班級';
    const seatText = pf.seatNo ? `${pf.seatNo} 號` : '未填座號';
    const nameText = pf.studentName ? pf.studentName : '（尚未填寫姓名）';

    ctx.textAlign = 'left';
    ctx.fillStyle = '#78716c';
    ctx.font = '700 21px "Noto Sans TC", sans-serif';
    ctx.fillText('挑戰者資料', 132, 388);

    ctx.fillStyle = '#1c1917';
    ctx.font = '900 42px "Noto Serif TC", serif';
    ctx.fillText(nameText, 132, 446);

    ctx.fillStyle = '#44403c';
    ctx.font = '700 24px "Noto Sans TC", sans-serif';
    ctx.fillText(`班級：${clsText}　｜　座號：${seatText}`, 132, 488);

    // 右側官職稱號徽章
    roundRectPath(ctx, W - 388, 372, 258, 112, 16);
    const badgeGrad = ctx.createLinearGradient(W - 388, 372, W - 130, 484);
    badgeGrad.addColorStop(0, '#0f766e');
    badgeGrad.addColorStop(1, '#6d28d9');
    ctx.fillStyle = badgeGrad;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ddd6fe';
    ctx.font = '700 20px "Noto Sans TC", sans-serif';
    ctx.fillText(`魏晉名士稱號・${stats.currentRank.badge}`, W - 259, 412);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Noto Serif TC", serif';
    ctx.fillText(stats.currentRank.title, W - 259, 462);

    // 5. 四大核心戰績數據卡
    const cards = [
      { label: '百篇通關進度', val: `${stats.cleared}`, sub: '/ 100 篇', color: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4' },
      { label: '累計獲得星數', val: `${stats.totalStars}`, sub: '/ 300 ★', color: '#6d28d9', bg: '#f5f3ff', bd: '#ddd6fe' },
      { label: '平均答對率', val: stats.accuracy === null ? '--' : `${stats.accuracy}%`, sub: '歷史最佳平均', color: '#047857', bg: '#ecfdf5', bd: '#a7f3d0' },
      { label: '累計挑戰篇次', val: `${stats.attemptedPassages}`, sub: '篇已作答', color: '#3730a3', bg: '#eef2ff', bd: '#c7d2fe' }
    ];

    const cardW = (W - 192 - 48) / 4;
    const cardY = 540;
    cards.forEach((c, idx) => {
      const cx = 96 + idx * (cardW + 16);
      roundRectPath(ctx, cx, cardY, cardW, 146, 16);
      ctx.fillStyle = c.bg;
      ctx.fill();
      ctx.strokeStyle = c.bd;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#57534e';
      ctx.font = '700 20px "Noto Sans TC", sans-serif';
      ctx.fillText(c.label, cx + cardW / 2, cardY + 38);

      ctx.fillStyle = c.color;
      ctx.font = '900 44px "Noto Serif TC", serif';
      ctx.fillText(c.val, cx + cardW / 2, cardY + 95);

      ctx.fillStyle = '#78716c';
      ctx.font = '700 18px "Noto Sans TC", sans-serif';
      ctx.fillText(c.sub, cx + cardW / 2, cardY + 128);
    });

    // 6. 十大卷軸各卷通關進度明細（兩欄五列）
    roundRectPath(ctx, 96, 714, W - 192, 650, 18);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#115e59';
    ctx.font = '900 28px "Noto Serif TC", serif';
    ctx.fillText('十大魏晉主題卷軸・分卷通關進度', 132, 766);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#78716c';
    ctx.font = '600 19px "Noto Sans TC", sans-serif';
    ctx.fillText('每卷 10 篇・滿星 30 ★', W - 132, 764);

    const colW = (W - 192 - 72 - 36) / 2;
    volumes.forEach((v, i) => {
      const col = i < 5 ? 0 : 1;
      const row = i % 5;
      const vx = 132 + col * (colW + 36);
      const vy = 804 + row * 108;

      const vPassages = passages.filter(p => p.vol === v.vol);
      const vCleared = vPassages.filter(p => core().isCleared(p.id)).length;
      const vStars = vPassages.reduce((s, p) => s + ((st.records[p.id]?.stars) || 0), 0);
      const ratio = vPassages.length ? vCleared / vPassages.length : 0;

      // 卷名與分數
      ctx.textAlign = 'left';
      ctx.fillStyle = '#1c1917';
      ctx.font = '800 21px "Noto Sans TC", sans-serif';
      const shortTitle = v.title.split('・')[0];
      ctx.fillText(`${v.code}｜${shortTitle}`, vx, vy + 24);

      ctx.textAlign = 'right';
      ctx.fillStyle = vCleared === 10 ? '#047857' : '#4c1d95';
      ctx.font = '800 20px "Noto Sans TC", sans-serif';
      ctx.fillText(`${vCleared}/10 篇（${vStars}★）`, vx + colW, vy + 24);

      // 進度條底軌
      roundRectPath(ctx, vx, vy + 40, colW, 18, 9);
      ctx.fillStyle = '#f1f5f9';
      ctx.fill();

      // 進度條填滿
      if (ratio > 0) {
        roundRectPath(ctx, vx, vy + 40, Math.max(18, colW * ratio), 18, 9);
        ctx.fillStyle = v.color || '#0f766e';
        ctx.fill();
      }

      // 副標說明
      ctx.textAlign = 'left';
      ctx.fillStyle = '#78716c';
      ctx.font = '500 16px "Noto Sans TC", sans-serif';
      ctx.fillText(v.rangeText + '・' + v.era, vx, vy + 80);
    });

    // 7. 底部核驗碼、日期與學思軒署名
    const nowText = formatDateTime();
    const verifySeed = `${clsText}|${seatText}|${nameText}|${stats.cleared}|${stats.totalStars}|${stats.accuracy}|${nowText.slice(0, 10)}`;
    const verifyCode = `SS-${fnv1aHex(verifySeed, 6)}`;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#57534e';
    ctx.font = '700 20px "Noto Sans TC", sans-serif';
    ctx.fillText(`核發時間：${nowText}`, 110, 1426);
    ctx.fillText(`成績核驗碼：${verifyCode}`, 110, 1460);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#115e59';
    ctx.font = '700 26px "Noto Serif TC", serif';
    ctx.fillText('只要有心，人人都是國文神', W - 110, 1428);

    ctx.fillStyle = '#4c1d95';
    ctx.font = '600 19px "Noto Sans TC", sans-serif';
    ctx.fillText('學思軒黃于珊、王斐亭老師規劃設計 © 2027', W - 110, 1462);

    // 底部裝飾條
    roundRectPath(ctx, 110, 1495, W - 220, 44, 22);
    ctx.fillStyle = '#132a27';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ddd6fe';
    ctx.font = '700 20px "Noto Serif TC", serif';
    ctx.fillText('清談映日月，風骨照千秋 — 百篇《世說新語》文言文閱讀認證', W / 2, 1524);
  }

  window.downloadCertificatePNG = function () {
    const pf = ensureProfileOrPrompt();
    if (!pf) return;
    renderCertificateCanvas();
    const canvas = document.getElementById('certCanvas');
    if (!canvas) return;
    const link = document.createElement('a');
    const safeCls = (pf.className || '班級').replace(/[\\/:*?"<>|]/g, '');
    const safeSeat = (pf.seatNo || '座號').replace(/[\\/:*?"<>|]/g, '');
    const safeName = (pf.studentName || '學生').replace(/[\\/:*?"<>|]/g, '');
    link.download = `世說新語百篇戰績證書_${safeCls}_${safeSeat}_${safeName}_${formatDateCompact()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    core().showToast('🖼️ 已下載高清戰績證書圖片 (.png)！');
  };

  // ---------------- 三、CSV 百篇成績明細檔匯出 ----------------
  function csvCell(val) {
    const s = String(val ?? '');
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  window.downloadGradesCSV = function () {
    const pf = ensureProfileOrPrompt();
    if (!pf) return;
    const st = core().getState();
    const stats = core().getStatsSummary();
    const passages = core().getPassages();
    const volumes = core().getVolumes();

    const rows = [];
    rows.push(['《挑戰百篇世說新語文言文閱讀測驗》個人學習成績明細表']);
    rows.push(['班級', pf.className || '', '座號', pf.seatNo || '', '姓名', pf.studentName || '', '匯出時間', formatDateTime()]);
    rows.push([
      '名士稱號', stats.currentRank.title,
      '通關篇數', `${stats.cleared}/100`,
      '累計星數', `${stats.totalStars}/300`,
      '平均正確率', stats.accuracy === null ? '尚未作答' : `${stats.accuracy}%`
    ]);
    rows.push([]);
    rows.push([
      '班級', '座號', '姓名', '篇號', '卷別', '篇名', '出處', '難度',
      '通關狀態', '最高答對題數', '總題數', '最佳正確率(%)', '獲得星數(0-3)', '作答次數', '最後練習時間'
    ]);

    const diffNames = { 1: '入門', 2: '進階', 3: '會考挑戰' };
    passages.forEach(p => {
      const rec = st.records[p.id];
      const vObj = volumes.find(v => v.vol === p.vol);
      const status = !rec ? '未作答' : (rec.stars >= 1 ? '已通關' : '練習中');
      const bestC = rec ? rec.bestCorrect : 0;
      const tot = rec ? rec.total : p.questions.length;
      const pct = rec ? Math.round((rec.bestRate || 0) * 100) : '';
      const stars = rec ? rec.stars : 0;
      const att = rec ? rec.attempts : 0;
      const lastT = rec && rec.lastPlayed ? formatDateTime(rec.lastPlayed) : '';

      rows.push([
        pf.className || '',
        pf.seatNo || '',
        pf.studentName || '',
        String(p.id).padStart(2, '0'),
        vObj ? `${vObj.code} ${vObj.title}` : `卷${p.vol}`,
        p.title,
        p.source,
        diffNames[p.difficulty] || '進階',
        status,
        bestC,
        tot,
        pct,
        stars,
        att,
        lastT
      ]);
    });

    const csvText = '\uFEFF' + rows.map(r => r.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    const safeCls = (pf.className || '班級').replace(/[\\/:*?"<>|]/g, '');
    const safeSeat = (pf.seatNo || '座號').replace(/[\\/:*?"<>|]/g, '');
    const safeName = (pf.studentName || '學生').replace(/[\\/:*?"<>|]/g, '');
    a.href = URL.createObjectURL(blob);
    a.download = `世說新語百篇成績明細_${safeCls}_${safeSeat}_${safeName}_${formatDateCompact()}.csv`;
    a.click();
    core().showToast('📊 已匯出百篇成績明細表 (.csv)，Excel 可直接開啟！');
  };

  // ---------------- 四、免傳檔・一鍵複製「進度通行碼」 ----------------
  function encodePasscode() {
    const st = core().getState();
    const pf = st.profile || {};
    const recArr = Object.keys(st.records || {}).map(idStr => {
      const r = st.records[idStr];
      return [Number(idStr), r.bestCorrect || 0, r.total || 4, r.stars || 0, r.attempts || 1];
    }).sort((a, b) => a[0] - b[0]);

    const wbArr = Object.values(st.wrongBook || {}).map(w => [
      w.passageId, w.qIndex, w.wrongCount || 1
    ]);

    const compact = {
      v: 1,
      p: [pf.className || '', pf.seatNo || '', pf.studentName || ''],
      r: recArr,
      f: st.favorites || [],
      w: wbArr
    };

    const json = JSON.stringify(compact);
    const b64 = toBase64Url(json);
    const checksum = fnv1aHex(b64, 4);
    return `SS100:${checksum}:${b64}`;
  }

  function decodePasscode(codeStr) {
    const trimmed = String(codeStr || '').trim().replace(/\s+/g, '');
    const parts = trimmed.split(':');
    if (parts.length !== 3 || parts[0] !== 'SS100') {
      throw new Error('通行碼格式不正確，開頭應為 SS100:');
    }
    const checksum = parts[1].toUpperCase();
    const b64 = parts[2];
    if (fnv1aHex(b64, 4) !== checksum) {
      throw new Error('通行碼校驗失敗，請確認是否完整複製（未缺漏字元）。');
    }

    const compact = JSON.parse(fromBase64Url(b64));
    const records = {};
    (compact.r || []).forEach(arr => {
      const [id, bestCorrect, total, stars, attempts] = arr;
      records[id] = {
        bestCorrect: Number(bestCorrect) || 0,
        total: Number(total) || 4,
        bestRate: total > 0 ? bestCorrect / total : 0,
        stars: Number(stars) || 0,
        attempts: Number(attempts) || 1,
        lastPlayed: Date.now()
      };
    });

    const wrongBook = {};
    (compact.w || []).forEach(arr => {
      const [passageId, qIndex, wrongCount] = arr;
      wrongBook[`${passageId}_${qIndex}`] = {
        passageId: Number(passageId),
        qIndex: Number(qIndex),
        wrongCount: Number(wrongCount) || 1,
        lastTime: Date.now()
      };
    });

    const pArr = compact.p || [];
    return {
      profile: {
        className: pArr[0] || '',
        seatNo: pArr[1] || '',
        studentName: pArr[2] || ''
      },
      records,
      favorites: Array.isArray(compact.f) ? compact.f.map(Number) : [],
      wrongBook
    };
  }

  window.refreshPasscodeOutput = function () {
    const out = document.getElementById('passcodeOutput');
    if (out && core()) {
      out.value = encodePasscode();
    }
  };

  window.copyProgressPasscode = function () {
    refreshPasscodeOutput();
    const out = document.getElementById('passcodeOutput');
    if (!out || !out.value) return;
    navigator.clipboard.writeText(out.value)
      .then(() => core().showToast('📋 已複製進度通行碼！貼到 LINE Keep 即可帶到其他裝置還原'))
      .catch(() => {
        out.select();
        document.execCommand('copy');
        core().showToast('📋 已複製進度通行碼！');
      });
  };

  window.applyProgressPasscode = function (mode) {
    const inp = document.getElementById('passcodeInput');
    const raw = (inp?.value || '').trim();
    if (!raw) {
      core().showToast('請先在輸入框貼上 SS100:... 進度通行碼！');
      return;
    }
    if (mode === 'replace' && !confirm('「完全覆蓋還原」會用通行碼的紀錄覆蓋這台裝置目前的進度，確定要繼續嗎？')) {
      return;
    }
    try {
      const decoded = decodePasscode(raw);
      core().mergeExternalState(decoded, mode);
      inp.value = '';
      renderPassportView();
      core().showToast(mode === 'replace' ? '🔄 已完全還原通行碼進度！' : '⚡ 已智慧合併進度並保留各篇最高分！');
    } catch (err) {
      core().showToast('❌ ' + (err.message || '通行碼無效'));
    }
  };

  // ---------------- 五、Google 試算表 GAS 雲端自動同步 ----------------
  function setCloudDotState(mode) {
    const dot = document.getElementById('navCloudDot');
    if (!dot) return;
    dot.classList.remove('online', 'syncing');
    if (mode === 'online') dot.classList.add('online');
    if (mode === 'syncing') dot.classList.add('syncing');
  }

  function updateCloudIndicator() {
    const badge = document.getElementById('cloudModeBadge');
    const box = document.getElementById('cloudStatusBox');
    const btnLoad = document.getElementById('btnCloudLoad');
    const btnSync = document.getElementById('btnCloudSync');
    const st = core() ? core().getState() : {};
    const configured = hasGasConfigured();

    if (configured) {
      setCloudDotState('online');
      if (badge) {
        badge.textContent = '☁️ 雲端同步已啟用';
        badge.className = 'tag-pill diff-1';
      }
      if (btnLoad) btnLoad.disabled = false;
      if (btnSync) btnSync.disabled = false;
      if (box) {
        box.className = 'cloud-status-box connected';
        const syncNote = st.lastCloudSync ? `最近雲端同步時間：<strong>${st.lastCloudSync}</strong>` : '填妥班級、座號、姓名後，每次交卷將自動同步至老師的 Google 試算表，換裝置也能按「從雲端載入接關」自動延續！';
        box.innerHTML = `✅ <strong>已連結 Google 試算表雲端同步</strong><br>${syncNote}`;
      }
    } else {
      setCloudDotState('offline');
      if (badge) {
        badge.textContent = '💾 本機離線模式';
        badge.className = 'tag-pill idiom';
      }
      if (btnLoad) btnLoad.disabled = true;
      if (btnSync) btnSync.disabled = true;
      if (box) {
        box.className = 'cloud-status-box offline';
        box.innerHTML = `💡 <strong>目前為本機離線模式</strong>：本機進度會自動保存，並可使用下方「進度通行碼」、「戰績證書圖片」與「CSV 成績明細」。<br>（老師若要啟用全班 Google 試算表雲端自動同步，請依 <code>gas/gas-setup-guide.md</code> 將部署網址貼入 <code>data/cloud-config.js</code>。）`;
      }
    }
  }

  async function postToGas(payload) {
    const url = String(cloudCfg().gasUrl || '').trim();
    if (!url) throw new Error('尚未設定 GAS 雲端網址');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`伺服器回應異常 (${res.status})`);
    return await res.json();
  }

  function buildSummaryPayload() {
    const st = core().getState();
    const stats = core().getStatsSummary();
    const passages = core().getPassages();
    const volCleared = [];
    for (let v = 1; v <= 10; v++) {
      volCleared.push(passages.filter(p => p.vol === v && core().isCleared(p.id)).length);
    }
    return {
      rankTitle: stats.currentRank.title,
      cleared: stats.cleared,
      totalStars: stats.totalStars,
      accuracy: stats.accuracy === null ? 0 : stats.accuracy,
      volCleared
    };
  }

  window.cloudLoadProgress = async function () {
    if (!hasGasConfigured()) {
      core().showToast('尚未設定 Google 試算表雲端網址。');
      return;
    }
    const pf = ensureProfileOrPrompt();
    if (!pf) return;
    if (!pf.className) {
      core().showToast('請同時填寫「班級」與「姓名」，才能精準查詢雲端紀錄！');
      document.getElementById('inputClassName')?.focus();
      return;
    }

    setCloudDotState('syncing');
    core().showToast('☁️ 正在從雲端查詢你的學習紀錄...');
    try {
      const data = await postToGas({ action: 'load', profile: pf });
      if (!data.ok) throw new Error(data.error || '查詢失敗');
      if (data.found && data.state) {
        core().mergeExternalState(data.state, 'merge');
        const st = core().getState();
        st.lastCloudSync = data.updatedAt || formatDateTime();
        core().saveState();
        renderPassportView();
        core().showToast(`✅ 成功載入雲端進度！（更新於 ${st.lastCloudSync}）`);
      } else {
        core().showToast('☁️ 雲端尚無此同學紀錄，你現在可以點「立即同步雲端」建立存檔！');
      }
      setCloudDotState('online');
    } catch (err) {
      setCloudDotState('online');
      core().showToast('❌ 雲端讀取失敗：' + (err.message || '請檢查網路與 GAS 權限'));
    }
  };

  window.cloudSyncNow = async function (attemptInfo, silent) {
    if (!hasGasConfigured()) {
      if (!silent) core().showToast('尚未設定 Google 試算表雲端網址。');
      return;
    }
    const st = core().getState();
    if (!silent) {
      const pfInput = readProfileInputs();
      if (pfInput.studentName) {
        st.profile = pfInput;
        core().saveState();
      }
    }
    const pf = st.profile || {};
    if (!pf.className || !pf.studentName) {
      if (!silent) {
        core().showToast('✏️ 請先填寫「班級」與「姓名」再進行雲端同步！');
      }
      return;
    }

    setCloudDotState('syncing');
    if (!silent) core().showToast('☁️ 正在同步進度至 Google 試算表...');
    try {
      const data = await postToGas({
        action: 'sync',
        profile: pf,
        state: st,
        summary: buildSummaryPayload(),
        attempt: attemptInfo || null
      });
      if (!data.ok) throw new Error(data.error || '同步失敗');
      if (data.state) {
        core().mergeExternalState(data.state, 'merge');
      }
      const latestSt = core().getState();
      latestSt.lastCloudSync = data.updatedAt || formatDateTime();
      core().saveState();
      setCloudDotState('online');

      if (silent) {
        core().showToast('☁️ 本次成績已自動同步至雲端試算表！');
      } else {
        renderPassportView();
        core().showToast(`✅ 雲端同步成功！（${latestSt.lastCloudSync}）`);
      }
    } catch (err) {
      setCloudDotState('online');
      if (!silent) {
        core().showToast('❌ 雲端同步失敗：' + (err.message || '請確認 GAS 部署網址與網路'));
      }
    }
  };

  function autoSyncAfterSubmit(attemptInfo) {
    if (!hasGasConfigured() || !cloudCfg().autoSyncOnSubmit) return;
    const pf = (core().getState().profile) || {};
    if (!pf.className || !pf.studentName) return;
    window.cloudSyncNow(attemptInfo, true);
  }

  // ---------------- 渲染學習護照視圖 ----------------
  function renderPassportView() {
    fillProfileInputs();
    updateCloudIndicator();
    refreshPasscodeOutput();
    renderCertificateCanvas();
  }

  // 對外暴露模組介面給 app.js 呼叫
  window.ShishuoPassport = {
    renderPassportView,
    updateCloudIndicator,
    autoSyncAfterSubmit
  };

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      if (core()) updateCloudIndicator();
    }, 60);
  });
})();
