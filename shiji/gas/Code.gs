/**
 * =========================================================================
 * 挑戰百篇《史記》文言文閱讀測驗 - Google Apps Script (GAS) 雲端後端
 * -------------------------------------------------------------------------
 * 功能：
 *   1. 【全班戰績總覽】每位學生自動彙整 1 列（含官職、通關數、星數、十卷各卷進度、完整進度 JSON）
 *   2. 【答題歷程紀錄】每次交卷自動追加 1 筆明細紀錄，完整追蹤學生學習軌跡
 *   3. 【全班錯題統計】自動累計全班各題答錯人次，協助教師鎖定課堂檢討重點
 *   4. 【跨裝置自動接關】學生換電腦／平板輸入相同「班級、座號、姓名」即可自動同步雲端進度
 * =========================================================================
 */

var SHEET_SUMMARY = '全班戰績總覽';
var SHEET_LOG = '答題歷程紀錄';
var SHEET_WRONG = '全班錯題統計';

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'ping';
  if (action === 'ping') {
    return jsonResponse({
      ok: true,
      service: 'Shiji100 Cloud Sync',
      timestamp: new Date().toISOString()
    });
  }
  return jsonResponse({ ok: false, error: 'Unsupported GET action' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);
    var action = payload.action || '';

    if (action === 'ping') {
      return jsonResponse({ ok: true, message: '連線成功！Google 試算表雲端同步已就緒。' });
    }
    if (action === 'load') {
      return handleLoad(payload);
    }
    if (action === 'sync') {
      return handleSync(payload);
    }
    return jsonResponse({ ok: false, error: '未知的操作類型：' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ---------------- 初始化三張工作表與美化表頭 ----------------
function getOrCreateSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var summarySheet = ss.getSheetByName(SHEET_SUMMARY);
  if (!summarySheet) {
    summarySheet = ss.insertSheet(SHEET_SUMMARY);
    var headers1 = [
      '學生識別鍵', '最後更新時間', '班級', '座號', '姓名',
      '官職稱號', '通關篇數(/100)', '累計星數(/300)', '平均答對率(%)', '已練習篇數',
      '卷一', '卷二', '卷三', '卷四', '卷五', '卷六', '卷七', '卷八', '卷九', '卷十',
      '錯題數', '完整進度JSON(系統同步用)'
    ];
    summarySheet.getRange(1, 1, 1, headers1.length).setValues([headers1]);
    styleHeaderRow(summarySheet, headers1.length, '#7f1d1d');
    summarySheet.setColumnWidth(1, 130);
    summarySheet.setColumnWidth(2, 155);
    summarySheet.setColumnWidth(22, 160);
    summarySheet.hideColumns(1); // 隱藏內部識別鍵，保持教師視覺清爽
  }

  var logSheet = ss.getSheetByName(SHEET_LOG);
  if (!logSheet) {
    logSheet = ss.insertSheet(SHEET_LOG);
    var headers2 = [
      '提交時間', '班級', '座號', '姓名', '篇號', '卷別', '篇名',
      '答對題數', '總題數', '正確率(%)', '獲得星數', '是否過關'
    ];
    logSheet.getRange(1, 1, 1, headers2.length).setValues([headers2]);
    styleHeaderRow(logSheet, headers2.length, '#92400e');
    logSheet.setColumnWidth(1, 155);
    logSheet.setColumnWidth(7, 200);
  }

  var wrongSheet = ss.getSheetByName(SHEET_WRONG);
  if (!wrongSheet) {
    wrongSheet = ss.insertSheet(SHEET_WRONG);
    var headers3 = [
      '題目鍵', '篇號', '篇名', '題號', '題型', '累計答錯人次', '最近答錯時間'
    ];
    wrongSheet.getRange(1, 1, 1, headers3.length).setValues([headers3]);
    styleHeaderRow(wrongSheet, headers3.length, '#991b1b');
    wrongSheet.setColumnWidth(3, 210);
    wrongSheet.setColumnWidth(7, 155);
    wrongSheet.hideColumns(1);
  }

  return { summarySheet: summarySheet, logSheet: logSheet, wrongSheet: wrongSheet };
}

function styleHeaderRow(sheet, colCount, bgHex) {
  var range = sheet.getRange(1, 1, 1, colCount);
  range.setBackground(bgHex)
       .setFontColor('#fffbeb')
       .setFontWeight('bold')
       .setHorizontalAlignment('center')
       .setVerticalAlignment('middle');
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 30);
}

function buildStudentKey(profile) {
  var cls = String(profile.className || '').trim();
  var seat = String(profile.seatNo || '').trim().replace(/^0+/, '') || '0';
  var name = String(profile.studentName || '').trim();
  if (!cls || !name) return '';
  return cls + '|' + seat + '|' + name;
}

function formatNowTW() {
  return Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss');
}

// ---------------- 查詢並回傳雲端存檔 ----------------
function handleLoad(payload) {
  var profile = payload.profile || {};
  var key = buildStudentKey(profile);
  if (!key) {
    return jsonResponse({ ok: false, error: '請先輸入完整的班級、座號與姓名。' });
  }

  var sheets = getOrCreateSheets();
  var sheet = sheets.summarySheet;
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return jsonResponse({ ok: true, found: false, message: '雲端尚無此同學紀錄，將建立新檔案。' });
  }

  var keys = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < keys.length; i++) {
    if (String(keys[i][0]) === key) {
      var rowNum = i + 2;
      var jsonText = String(sheet.getRange(rowNum, 22).getValue() || '');
      var updatedAt = String(sheet.getRange(rowNum, 2).getValue() || '');
      var cloudState = null;
      try { cloudState = jsonText ? JSON.parse(jsonText) : null; } catch (e) {}
      return jsonResponse({
        ok: true,
        found: true,
        updatedAt: updatedAt,
        state: cloudState
      });
    }
  }
  return jsonResponse({ ok: true, found: false, message: '雲端尚無此同學紀錄，之後作答將自動建立。' });
}

// ---------------- 合併並同步學生進度 + 寫入歷程與錯題統計 ----------------
function handleSync(payload) {
  var profile = payload.profile || {};
  var key = buildStudentKey(profile);
  if (!key) {
    return jsonResponse({ ok: false, error: '請先填寫班級、座號與姓名後再進行雲端同步。' });
  }

  var sheets = getOrCreateSheets();
  var summarySheet = sheets.summarySheet;
  var logSheet = sheets.logSheet;
  var wrongSheet = sheets.wrongSheet;
  var nowStr = formatNowTW();

  var incomingState = payload.state || {};
  var summary = payload.summary || {};
  var volCleared = summary.volCleared || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  // 1. 尋找是否已有該生紀錄，若有則先與雲端資料智慧合併（保留最高分與最大星數）
  var lastRow = summarySheet.getLastRow();
  var targetRow = -1;
  var existingState = null;

  if (lastRow >= 2) {
    var keys = summarySheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < keys.length; i++) {
      if (String(keys[i][0]) === key) {
        targetRow = i + 2;
        var oldJson = String(summarySheet.getRange(targetRow, 22).getValue() || '');
        try { existingState = oldJson ? JSON.parse(oldJson) : null; } catch (e) {}
        break;
      }
    }
  }

  var mergedState = mergeStates(existingState, incomingState);
  var mergedMetrics = computeMetricsFromState(mergedState, summary);

  var rowValues = [
    key,
    nowStr,
    String(profile.className || '').trim(),
    String(profile.seatNo || '').trim(),
    String(profile.studentName || '').trim(),
    mergedMetrics.rankTitle,
    mergedMetrics.cleared,
    mergedMetrics.totalStars,
    mergedMetrics.accuracy,
    mergedMetrics.attempted,
    mergedMetrics.volCleared[0],
    mergedMetrics.volCleared[1],
    mergedMetrics.volCleared[2],
    mergedMetrics.volCleared[3],
    mergedMetrics.volCleared[4],
    mergedMetrics.volCleared[5],
    mergedMetrics.volCleared[6],
    mergedMetrics.volCleared[7],
    mergedMetrics.volCleared[8],
    mergedMetrics.volCleared[9],
    mergedMetrics.wrongCount,
    JSON.stringify(mergedState)
  ];

  if (targetRow === -1) {
    summarySheet.appendRow(rowValues);
  } else {
    summarySheet.getRange(targetRow, 1, 1, rowValues.length).setValues([rowValues]);
  }

  // 2. 若本次同步帶有交卷紀錄（attempt），寫入【答題歷程紀錄】
  if (payload.attempt && payload.attempt.passageId) {
    var a = payload.attempt;
    logSheet.appendRow([
      nowStr,
      String(profile.className || '').trim(),
      String(profile.seatNo || '').trim(),
      String(profile.studentName || '').trim(),
      a.passageId,
      '卷' + a.vol,
      a.title || '',
      a.correct,
      a.total,
      Math.round((a.correct / (a.total || 1)) * 100),
      a.stars,
      a.passed ? '過關' : '未過關'
    ]);

    // 3. 若本次有答錯題目，累計寫入【全班錯題統計】
    if (a.wrongItems && a.wrongItems.length > 0) {
      updateWrongStats(wrongSheet, a.wrongItems, nowStr);
    }
  }

  return jsonResponse({
    ok: true,
    updatedAt: nowStr,
    state: mergedState
  });
}

function mergeStates(cloud, local) {
  if (!cloud || typeof cloud !== 'object') return local || {};
  if (!local || typeof local !== 'object') return cloud;

  var merged = {
    unlockMode: local.unlockMode || cloud.unlockMode || 'sequential',
    soundEnabled: typeof local.soundEnabled === 'boolean' ? local.soundEnabled : true,
    autoRemoveWrong: typeof local.autoRemoveWrong === 'boolean' ? local.autoRemoveWrong : true,
    fontSizeIndex: typeof local.fontSizeIndex === 'number' ? local.fontSizeIndex : 0,
    profile: local.profile || cloud.profile || {},
    records: {},
    favorites: [],
    wrongBook: {}
  };

  // 合併 records（各篇取最高答對數、最大星數與最新練習時間）
  var cRec = cloud.records || {};
  var lRec = local.records || {};
  var allIds = {};
  var k;
  for (k in cRec) allIds[k] = true;
  for (k in lRec) allIds[k] = true;

  for (k in allIds) {
    var a = cRec[k];
    var b = lRec[k];
    if (a && !b) merged.records[k] = a;
    else if (!a && b) merged.records[k] = b;
    else {
      merged.records[k] = {
        bestCorrect: Math.max(a.bestCorrect || 0, b.bestCorrect || 0),
        total: Math.max(a.total || 0, b.total || 0),
        bestRate: Math.max(a.bestRate || 0, b.bestRate || 0),
        stars: Math.max(a.stars || 0, b.stars || 0),
        attempts: Math.max(a.attempts || 0, b.attempts || 0),
        lastPlayed: Math.max(a.lastPlayed || 0, b.lastPlayed || 0)
      };
    }
  }

  // 合併 favorites（聯集）
  var favMap = {};
  var cFav = cloud.favorites || [];
  var lFav = local.favorites || [];
  for (var fi = 0; fi < cFav.length; fi++) favMap[cFav[fi]] = true;
  for (var fj = 0; fj < lFav.length; fj++) favMap[lFav[fj]] = true;
  for (k in favMap) merged.favorites.push(Number(k));
  merged.favorites.sort(function (x, y) { return x - y; });

  // 錯題本以最新本機狀態為主，再補入雲端尚未練習過之篇目的錯題
  var cWb = cloud.wrongBook || {};
  var lWb = local.wrongBook || {};
  for (k in cWb) {
    var pId = String(cWb[k].passageId || '');
    var localNewer = lRec[pId] && cRec[pId] && (lRec[pId].lastPlayed || 0) > (cRec[pId].lastPlayed || 0);
    if (!localNewer) merged.wrongBook[k] = cWb[k];
  }
  for (k in lWb) {
    merged.wrongBook[k] = lWb[k];
  }

  return merged;
}

function computeMetricsFromState(st, fallbackSummary) {
  var recs = (st && st.records) ? st.records : {};
  var cleared = 0;
  var totalStars = 0;
  var totalCorrect = 0;
  var totalQ = 0;
  var attempted = 0;
  var volCleared = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  for (var idStr in recs) {
    var id = Number(idStr);
    var r = recs[idStr];
    if (!r) continue;
    attempted++;
    totalStars += (r.stars || 0);
    totalCorrect += (r.bestCorrect || 0);
    totalQ += (r.total || 0);
    if ((r.stars || 0) >= 1) {
      cleared++;
      var volIdx = Math.floor((id - 1) / 10);
      if (volIdx >= 0 && volIdx < 10) volCleared[volIdx]++;
    }
  }

  var accuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
  var wrongCount = st && st.wrongBook ? Object.keys(st.wrongBook).length : 0;
  var rankTitle = getRankTitleByCleared(cleared);

  return {
    cleared: cleared,
    totalStars: totalStars,
    accuracy: accuracy,
    attempted: attempted,
    volCleared: volCleared,
    wrongCount: wrongCount,
    rankTitle: rankTitle || (fallbackSummary && fallbackSummary.rankTitle) || '史館書僮'
  };
}

function getRankTitleByCleared(cleared) {
  if (cleared >= 100) return '太史公傳人';
  if (cleared >= 90) return '龍門直筆';
  if (cleared >= 70) return '漢廷博士';
  if (cleared >= 50) return '太史令史';
  if (cleared >= 30) return '史館典簿';
  if (cleared >= 15) return '蘭臺校書';
  if (cleared >= 5) return '太史學徒';
  return '史館書僮';
}

function updateWrongStats(wrongSheet, wrongItems, nowStr) {
  var lastRow = wrongSheet.getLastRow();
  var keyToRow = {};
  if (lastRow >= 2) {
    var existingKeys = wrongSheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < existingKeys.length; i++) {
      keyToRow[String(existingKeys[i][0])] = i + 2;
    }
  }

  for (var j = 0; j < wrongItems.length; j++) {
    var item = wrongItems[j];
    var qKey = item.passageId + '_' + item.qNum;
    if (keyToRow[qKey]) {
      var r = keyToRow[qKey];
      var oldCount = Number(wrongSheet.getRange(r, 6).getValue() || 0);
      wrongSheet.getRange(r, 6).setValue(oldCount + 1);
      wrongSheet.getRange(r, 7).setValue(nowStr);
    } else {
      wrongSheet.appendRow([
        qKey,
        item.passageId,
        item.title || '',
        '第 ' + item.qNum + ' 題',
        item.type || '文意理解',
        1,
        nowStr
      ]);
      keyToRow[qKey] = wrongSheet.getLastRow();
    }
  }
}
