// Copy and paste this ENTIRE code into your Google Apps Script editor
// Make sure to DELETE any existing code first!

function doPost(e) {
  try {
    // Get the active spreadsheet and sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the incoming JSON data
    const data = JSON.parse(e.postData.contents);
    
    // Add the row to the sheet
    // data.values is an array like: [timestamp, name, email, ...]
    sheet.appendRow(data.values);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Data added successfully"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// IMPORTANT NOTES:
// 1. The function MUST be named "doPost" (not "doGet")
// 2. Make sure you SAVE the script (Ctrl+S or Cmd+S)
// 3. Make sure you DEPLOY it (Deploy → New deployment)
// 4. When deploying, set "Who has access" to "Anyone"

