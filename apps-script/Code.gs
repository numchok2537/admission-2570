// ตั้งค่า: วางสคริปต์นี้ใน Google Apps Script ที่ผูกกับ Google Sheet (ดูวิธีทำใน README.md)
const SHEET_NAME = "ใบสมัคร";

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "วันเวลาที่ส่ง",
      "ระดับที่สมัคร",
      "สาขาวิชา",
      "ชื่อ-นามสกุล",
      "เลขบัตรประชาชน",
      "วันเกิด",
      "โรงเรียนเดิม",
      "เบอร์โทรนักเรียน",
      "ที่อยู่",
      "ชื่อผู้ปกครอง",
      "เบอร์โทรผู้ปกครอง",
    ]);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet_();
    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.level || "",
      data.department || "",
      data.full_name || "",
      data.citizen_id || "",
      data.birthdate || "",
      data.prev_school || "",
      data.student_phone || "",
      data.address || "",
      data.guardian_name || "",
      data.guardian_phone || "",
    ]);
    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const rows = values.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, i) => (obj[h] = row[i]));
    return obj;
  });
  return ContentService.createTextOutput(
    JSON.stringify({ count: rows.length, rows: rows })
  ).setMimeType(ContentService.MimeType.JSON);
}
