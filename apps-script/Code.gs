// 貼到試算表「擴充功能 → Apps Script」，部署成網頁應用程式（執行身分：我；存取權：任何人）。
// 輸出每個分頁的顯示值；訂單編號與護照格式的全大寫英文姓名在這裡就遮掉，不會出現在 JSON。
// ponytail: 只認「ORD＋數字」和「兩個以上全大寫英文字」；別種編號（訂房代碼等）放進表格前要先加規則。
const redact = s => s
  .replace(/ORD\d+/g, '〔訂單編號略〕')
  .replace(/[A-Z]{2,}(?:[ ,]+[A-Z]{2,})+/g, '〔姓名略〕');

function doGet() {
  const sheets = SpreadsheetApp.getActive().getSheets().map(s => ({
    name: s.getName(),
    rows: s.getDataRange().getDisplayValues().map(r => r.map(redact)),
  }));
  return ContentService
    .createTextOutput(JSON.stringify({ updated: new Date().toISOString(), sheets }))
    .setMimeType(ContentService.MimeType.JSON);
}
