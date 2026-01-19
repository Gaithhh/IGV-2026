# Deploy to Vercel Without GitHub

## Quick Steps:

1. **Open your terminal/command prompt in the project folder:**
   ```
   cd C:\Users\Q\Desktop\WEBSITE
   ```

2. **Login to Vercel (this will open your browser):**
   ```
   vercel login
   ```
   - A browser window will open
   - Log in with your Vercel account (or create one for free)
   - Come back to the terminal when done

3. **Deploy your website:**
   ```
   vercel
   ```
   - When asked "Set up and deploy?", type **Y** and press Enter
   - When asked "Which scope?", select your account
   - When asked "Link to existing project?", type **N** and press Enter
   - When asked "What's your project's name?", press Enter (uses default) or type a name
   - When asked "In which directory is your code located?", press Enter (uses current directory)
   - When asked about environment variables, you can add them now or skip and add later

4. **Add Environment Variables in Vercel Dashboard:**
   After deployment, go to your Vercel project → Settings → Environment Variables
   
   Add these:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://xmvwhgortpbusnqqfyoe.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtdndoZ29ydHBidXNucXFmeW9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3MTg1OTIsImV4cCI6MjA3ODI5NDU5Mn0.jzIqV2E-42gDFvndl_1aZzKW8gKRf2zfdJ7ObOO8INw`
   - `RESEND_API_KEY` = `re_fpQuJRKr_FbJkXaeUyzxEY3AD33bR4o4v`
   - `NOTIFICATION_EMAIL` = `2008moh.yahya@gmail.com`
   - `NEXT_PUBLIC_SITE_URL` = `https://your-project-name.vercel.app` (use the URL Vercel gives you)

5. **Redeploy after adding environment variables:**
   - Go to Deployments tab
   - Click the three dots on the latest deployment
   - Click "Redeploy"

That's it! Your website will be live at the URL Vercel provides.

