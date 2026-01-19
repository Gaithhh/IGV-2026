# Google Sheets Integration Setup

This guide will help you set up Google Sheets integration so that application form submissions are automatically saved to a Google Sheet, just like Google Forms.

## Option 1: Using Google Apps Script (Recommended - Easiest)

This is the simplest method and doesn't require any API keys.

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "IGV Applications" or similar
4. In the first row, add these column headers:
   ```
   Timestamp | Name | Email | School | Country | Age | Guardian Email | Track | Motivation | Availability | Status
   ```

### Step 2: Create Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code and paste this:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Add the row to the sheet
    sheet.appendRow(data.values);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Data added successfully"
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Save** (💾 icon) and name your project "IGV Applications Handler"
4. Click **Deploy** → **New deployment**
5. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
6. Set:
   - **Description**: "IGV Application Form Handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (or "Anyone with Google account" for more security)
7. Click **Deploy**
8. **IMPORTANT - Security Warning**: You'll see a Google security warning saying "Google hasn't verified this app". This is normal:
   - Click **"Advanced"** (bottom left of the warning page)
   - Click **"Go to [Your App Name] (unsafe)"** or **"Proceed anyway"**
   - This is safe for personal/internal use - you're the developer
   - The warning appears because Google hasn't verified your app, but it's fine for your own use
9. **Copy the Web App URL** - this is your webhook URL (it will look like: `https://script.google.com/macros/s/.../exec`)

### Step 3: Add to Environment Variables

1. Create or edit your `.env.local` file in the project root
2. Add this line:
   ```
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
   (Replace with your actual Web App URL from Step 8)

3. Restart your development server:
   ```bash
   # Stop the server (Ctrl+C) and restart
   npm run dev
   ```

### Step 4: Test It

1. Submit a test application through your website
2. Check your Google Sheet - you should see a new row with the application data!

---

## Option 2: Using Google Sheets API (More Complex)

If you prefer using the official Google Sheets API, you'll need to:

1. Create a Google Cloud Project
2. Enable Google Sheets API
3. Create a Service Account
4. Share your Google Sheet with the service account email
5. Download the JSON credentials
6. Install the Google APIs client library

This method is more secure but requires more setup. Let me know if you want detailed instructions for this approach.

---

## Troubleshooting

### Google Security Warning?

**This is completely normal!** When you deploy a Google Apps Script web app, Google shows a security warning because the app isn't verified by Google. For personal/internal use:

1. Click **"Advanced"** at the bottom left of the warning page
2. Click **"Go to [Your App Name] (unsafe)"** or **"Proceed anyway"**
3. This is safe for your own use - you're the developer of the app

**Why this happens**: Google requires apps that access user data to be verified. Since you're using this for your own organization, you can safely proceed. The warning is just Google being cautious.

**To avoid the warning** (optional): You can verify your app with Google, but it requires:
- A Google Cloud Project
- App verification process (can take days/weeks)
- For personal/internal use, proceeding is perfectly fine

### Data not appearing in Sheets?

1. **Check the webhook URL** - Make sure it's correct in `.env.local` and matches the URL from Apps Script
2. **Check Apps Script execution** - Go to Apps Script → Executions (left sidebar) to see if there are errors
3. **Check permissions** - Make sure the web app deployment allows "Anyone" or "Anyone with Google account"
4. **Check browser console** - Open browser DevTools (F12) and look for any errors when submitting the form
5. **Make sure you authorized the app** - You need to click through the security warning for it to work
6. **Check the sheet** - Make sure your column headers are in row 1 exactly as shown

### Common Errors

**"Script function not found"**
- Make sure the function is named exactly `doPost` (case-sensitive)

**"Permission denied"**
- Make sure "Who has access" is set to "Anyone" in the deployment settings
- Make sure you authorized the app when you saw the security warning

**"Invalid JSON"**
- Check that your Apps Script code matches exactly what's provided above

---

## What Gets Saved?

Each application submission creates a new row in your Google Sheet with:
- **Timestamp** - When the application was submitted
- **Name** - Applicant's full name
- **Email** - Applicant's email
- **School** - School name
- **Country** - Country
- **Age** - Applicant's age
- **Guardian Email** - Guardian's email
- **Track** - Selected track (Product/Marketing/Operations)
- **Motivation** - Why they want to join
- **Availability** - Hours per week
- **Status** - Always starts as "Pending"

This matches the format of Google Forms responses!

---

## Security Notes

- The Google Apps Script webhook method is simple but less secure than the official API
- For production, consider:
  - Using "Anyone with Google account" instead of "Anyone" for better security
  - Implementing additional authentication in your API route
  - Using the Google Sheets API with service account credentials
  - Verifying your app with Google (removes the warning but takes time)
