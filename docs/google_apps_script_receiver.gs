/**
 * Continuous Google Sheets Telemetry Receiver for PM Quest & PdM Quest
 * -------------------------------------------------------------------
 * Setup (takes 2 minutes, 100% free):
 * 1. Create a new Google Sheet and name Tab 1: "Telemetry"
 * 2. In Row 1, add headers:
 *    timestamp | event_type | user_name | user_email | user_role | track | module_name | difficulty | score | session_id | details
 * 3. Click Extensions -> Apps Script, paste this code, and click Save.
 * 4. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and set it in Netlify Environment Variables as:
 *    VITE_TELEMETRY_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Telemetry') || SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents || '{}');
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.event_type || '',
      data.user_name || '',
      data.user_email || '',
      data.user_role || '',
      data.track || '',
      data.module_name || '',
      data.difficulty || '',
      data.score || '',
      data.session_id || '',
      data.details || ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
