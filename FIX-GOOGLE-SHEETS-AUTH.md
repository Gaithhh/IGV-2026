# Fix Google Sheets 401 Unauthorized Error

You're getting a **401 Unauthorized** error. This means the Google Apps Script web app needs to be authorized.

## Quick Fix Steps:

### Step 1: Authorize the Web App

1. **Open the webhook URL in your browser:**
   ```
   https://script.google.com/macros/s/AKfycbyddpw_T6zI0lyj3k4JI6rVfHL3E1bgOjC2Bc7nwK8s4xy_6ND3U1XTqPk_zhFZ8t_k-Q/exec
   ```

2. **You'll see a Google security warning** - Click "Advanced" → "Go to [app name] (unsafe)"

3. **Authorize the app** - Click "Allow" when Google asks for permissions

4. **You should see a JSON response** like:
   ```json
   {"success":false,"error":"..."}
   ```
   This is normal - it means the app is now authorized!

### Step 2: Verify Deployment Settings

1. Go to your Google Sheet → **Extensions** → **Apps Script**
2. Click **Deploy** → **Manage deployments**
3. Click the **pencil icon** (Edit) next to your deployment
4. Make sure:
   - **Execute as:** "Me"
   - **Who has access:** "Anyone" (this is important!)
5. Click **Deploy** (create a new version)

### Step 3: Test Again

After authorizing, submit another application. It should work now!

## Alternative: Use GET Method (Simpler)

If POST keeps giving 401 errors, we can switch to GET method which doesn't require as much authorization. Let me know if you want me to change the code to use GET instead.

## Why This Happens

Google Apps Script web apps require authorization the first time they're accessed. Once you authorize it in your browser, it will work for all future requests.

