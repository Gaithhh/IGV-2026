# Troubleshooting Google Sheets Integration

If applications aren't showing up in your Google Sheet, follow these steps:

## Step 1: Check Environment Variable

1. Open your `.env.local` file in the project root
2. Make sure you have this line:
   ```
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```
3. **IMPORTANT**: Replace `YOUR_SCRIPT_ID` with your actual webhook URL from Google Apps Script
4. Make sure there are NO spaces around the `=` sign
5. Make sure the URL starts with `https://` and ends with `/exec`

## Step 2: Restart Your Server

After adding/changing the environment variable:
1. Stop your dev server (Ctrl+C in terminal)
2. Start it again: `npm run dev`
3. Environment variables are only loaded when the server starts!

## Step 3: Check Server Logs

When you submit an application, check your terminal/console for these messages:

**If you see:**
```
⚠️ Google Sheets webhook URL not configured
```
→ Your environment variable isn't set or the server wasn't restarted

**If you see:**
```
📊 Attempting to submit to Google Sheets...
📤 Sending data to Google Sheets...
```
→ The API is trying to send data

**If you see:**
```
❌ Google Sheets error: ...
```
→ There's an error with the Google Apps Script

## Step 4: Check Google Apps Script

1. Go to your Google Sheet
2. Click **Extensions** → **Apps Script**
3. Click **Executions** in the left sidebar
4. Look for recent executions - do you see any errors?

**Common errors:**
- "Script function not found" → Make sure function is named `doPost`
- "Permission denied" → Make sure you authorized the app
- "Invalid JSON" → Check the Apps Script code

## Step 5: Test the Webhook Directly

You can test if your Google Apps Script is working:

1. Open a new terminal/command prompt
2. Run this command (replace with your actual URL):
   ```bash
   curl -X POST "YOUR_WEBHOOK_URL" -H "Content-Type: application/json" -d "{\"values\":[[\"Test\",\"Test Name\",\"test@example.com\"]]}"
   ```
3. Check your Google Sheet - you should see a new row

## Step 6: Verify Google Apps Script Setup

1. **Function name**: Must be exactly `doPost` (case-sensitive)
2. **Deployment settings**:
   - Execute as: "Me"
   - Who has access: "Anyone" (or "Anyone with Google account")
3. **Authorization**: You must have clicked through the security warning
4. **Sheet headers**: Make sure row 1 has the column headers

## Step 7: Check Browser Console

1. Open your website
2. Press F12 to open Developer Tools
3. Go to the Console tab
4. Submit an application
5. Look for any error messages

## Common Issues

### Issue: "Environment variable not found"
**Solution**: 
- Check `.env.local` file exists in project root
- Make sure variable name is exactly `GOOGLE_SHEETS_WEBHOOK_URL`
- Restart the server after adding/changing it

### Issue: "CORS error" or "Network error"
**Solution**:
- Make sure your webhook URL is correct
- Make sure "Who has access" is set to "Anyone" in Apps Script deployment
- Try redeploying the Apps Script

### Issue: "Script function not found"
**Solution**:
- Make sure the function in Apps Script is named exactly `doPost`
- Make sure you saved the script
- Make sure you deployed it (not just saved)

### Issue: Data appears but in wrong columns
**Solution**:
- Check your sheet headers match exactly:
  ```
  Timestamp | Name | Email | School | Country | Age | Guardian Email | Track | Motivation | Availability | Status
  ```
- Make sure headers are in row 1

## Still Not Working?

1. Check the terminal where your dev server is running - look for error messages
2. Check Google Apps Script → Executions for errors
3. Make sure you authorized the app when you saw the security warning
4. Try redeploying the Apps Script (Deploy → Manage deployments → Edit → New version)

