/**
 * Future Wings Aviation Academy – Lead Capture
 * Google Apps Script Web App
 *
 * Setup:
 * 1. Open https://script.google.com and create a new project.
 * 2. Paste this entire file.
 * 3. Update SHEET_ID and COUNSELLOR_EMAIL below.
 * 4. Click Deploy > New deployment > Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorise the script.
 * 6. Copy the web app URL and add it to website/.env.local as NEXT_PUBLIC_LEAD_ENDPOINT.
 *
 * The script appends one row per submission to the spreadsheet and
 * sends a notification email to the counsellor.
 */

// ── Configuration ────────────────────────────────────────────────────────────
const SHEET_ID        = 'YOUR_GOOGLE_SHEET_ID_HERE';  // replace
const SHEET_NAME      = 'Leads';
const COUNSELLOR_EMAIL = 'futurewingsaviationinfo@gmail.com'; // replace if different

// Column headers (must match the order in appendRow below)
const HEADERS = [
  'Timestamp', 'Name', 'Phone', 'Email', 'Course', 'Role',
  'City', 'Mode', 'Message', 'Page', 'UTM Source', 'UTM Medium',
  'UTM Campaign', 'Quiz Score',
];

// ── Entry point ──────────────────────────────────────────────────────────────
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Write to sheet
    appendToSheet(data);

    // Email the counsellor
    sendNotificationEmail(data);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Allow CORS preflight (OPTIONS) requests from the website
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── Sheet logic ───────────────────────────────────────────────────────────────
function appendToSheet(data) {
  const ss    = SpreadsheetApp.openById(SHEET_ID);
  let sheet   = ss.getSheetByName(SHEET_NAME);

  // Create the sheet and add headers on first run
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }

  sheet.appendRow([
    data.timestamp   || new Date().toISOString(),
    data.name        || '',
    data.phone       || '',
    data.email       || '',
    data.course      || '',
    data.role        || '',
    data.city        || '',
    data.mode        || '',
    data.message     || '',
    data.page        || '',
    data.utm_source  || '',
    data.utm_medium  || '',
    data.utm_campaign || '',
    data.quiz_score  || '',
  ]);
}

// ── Email notification ────────────────────────────────────────────────────────
function sendNotificationEmail(data) {
  const subject = `New enquiry from ${data.name || 'unknown'} – ${data.course || 'course TBC'}`;

  const body = `
New lead received on the Future Wings website.

Name:    ${data.name}
Phone:   +91 ${data.phone}
Email:   ${data.email || '(not given)'}
Course:  ${data.course}
Role:    ${data.role}
City:    ${data.city || '(not given)'}
Mode:    ${data.mode || '(not given)'}
Message: ${data.message || '(none)'}

Page:         ${data.page}
UTM Source:   ${data.utm_source || '-'}
UTM Medium:   ${data.utm_medium || '-'}
UTM Campaign: ${data.utm_campaign || '-'}
Quiz Score:   ${data.quiz_score || '-'}

Received at: ${data.timestamp}
  `.trim();

  MailApp.sendEmail({
    to:      COUNSELLOR_EMAIL,
    subject: subject,
    body:    body,
  });
}
