const HEADERS = ["姓名", "email", "電話", "單位", "職稱", "送出時間"];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  ensureHeaderRow_(sheet);

  const values = e.parameter || {};
  const row = [
    values.name || "",
    values.email || "",
    values.phone || "",
    values.organization || "",
    values.title || "",
    new Date(),
  ];

  const targetRow = sheet.getLastRow() + 1;
  sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([row]);
  sheet.getRange(targetRow, 3).setNumberFormat("@");

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureHeaderRow_(sheet) {
  const firstRowValues = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasHeader = firstRowValues.some((value) => value !== "");

  if (!hasHeader) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange("C:C").setNumberFormat("@");
    sheet.setFrozenRows(1);
  }
}
