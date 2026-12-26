// =========================================================
// 挑戰五十篇《歷史人物典故》文言文閱讀測驗 - Google 試算表雲端同步設定檔
// =========================================================
// 【老師設定步驟】
// 1. 依照 gas/gas-setup-guide.md，將 gas/Code.gs 貼到 Google 試算表的 Apps Script 並部署為「網路應用程式」。
// 2. 將產生的網址（格式：https://script.google.com/macros/s/xxxxxx/exec）貼入下方 gasUrl 的引號中。
// 3. 儲存檔案即可！留空字串 "" 時，網站會自動以「純本機離線模式」運作（證書圖卡、CSV 與進度通行碼皆可正常使用）。

window.DIANGU_CLOUD_CONFIG = {
  // 請將您的 GAS Web App 網址貼在這裡（例如："https://script.google.com/macros/s/AKfycb.../exec"）
  gasUrl: "https://script.google.com/macros/s/AKfycbzyl1eWk3_EpbTIsT44UeMyH37_H9P2FzlE_K50qvAyvVM-GtAZ_nSFqmDoDos9A7a6/exec",

  // 學生每次交卷後是否自動背景同步至 Google 試算表
  autoSyncOnSubmit: true,

  // 證書圖卡頂部顯示之教學單位名稱
  orgLabel: "學思軒・國中國文文言文閱讀素養特訓"
};
