# Deploy via GitHub - Step by Step

## Step 1: Push Your Code to GitHub

### Option A: Using GitHub Desktop (EASIEST)

1. **Download GitHub Desktop:**
   - Go to: https://desktop.github.com/
   - Download and install it
   - Sign in with your GitHub account (Gaithhh)

2. **Add Your Project:**
   - Open GitHub Desktop
   - Click "File" → "Add Local Repository"
   - Click "Choose..." button
   - Navigate to: `C:\Users\Q\Desktop\WEBSITE`
   - Click "Select Folder"
   - Click "Add Repository"

3. **Publish to GitHub:**
   - You'll see your files listed
   - At the bottom, type a commit message: "Initial commit"
   - Click "Commit to main"
   - Click "Publish repository" button (top right)
   - Make sure it says "Publish to Gaithhh/IGV"
   - Click "Publish Repository"

✅ Your code is now on GitHub!

---

### Option B: Using Command Line (If Git is installed)

1. **Install Git:**
   - Download from: https://git-scm.com/download/win
   - Install with default options

2. **Open Terminal in your project folder and run:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/Gaithhh/IGV.git
   git push -u origin main
   ```

---

## Step 2: Deploy on Vercel

1. **Go to Vercel:**
   - Open: https://vercel.com
   - Sign up or log in (you can use GitHub to sign in)

2. **Import Your Project:**
   - Click "Add New..." button (top right)
   - Click "Project"
   - You'll see "Import Git Repository"
   - Click on your GitHub account
   - Find "IGV" repository
   - Click "Import" next to it

3. **Configure Project:**
   - Project Name: Keep default or change it
   - Framework Preset: Should auto-detect "Next.js" ✅
   - Root Directory: Leave as `./` (default)
   - Build Command: Leave default
   - Output Directory: Leave default
   - Install Command: Leave default
   - Click "Deploy" button

4. **Wait for Deployment:**
   - Vercel will build your site (takes 2-3 minutes)
   - You'll see progress in real-time
   - When done, you'll get a URL like: `https://igv.vercel.app`

---

## Step 3: Add Environment Variables

**After deployment completes:**

1. **Go to Project Settings:**
   - Click on your project name
   - Click "Settings" tab (top menu)
   - Click "Environment Variables" (left sidebar)

2. **Add These Variables:**
   Click "Add New" for each one:

   **Variable 1:**
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: `https://xmvwhgortpbusnqqfyoe.supabase.co`
   - Environment: Select all (Production, Preview, Development)
   - Click "Save"

   **Variable 2:**
   - Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtdndoZ29ydHBidXNucXFmeW9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3MTg1OTIsImV4cCI6MjA3ODI5NDU5Mn0.jzIqV2E-42gDFvndl_1aZzKW8gKRf2zfdJ7ObOO8INw`
   - Environment: Select all
   - Click "Save"

   **Variable 3:**
   - Name: `RESEND_API_KEY`
   - Value: `re_fpQuJRKr_FbJkXaeUyzxEY3AD33bR4o4v`
   - Environment: Select all
   - Click "Save"

   **Variable 4:**
   - Name: `NOTIFICATION_EMAIL`
   - Value: `2008moh.yahya@gmail.com`
   - Environment: Select all
   - Click "Save"

   **Variable 5:**
   - Name: `NEXT_PUBLIC_SITE_URL`
   - Value: `https://your-project-name.vercel.app` (use the URL Vercel gave you)
   - Environment: Select all
   - Click "Save"

3. **Redeploy:**
   - Go to "Deployments" tab
   - Click the three dots (⋯) on the latest deployment
   - Click "Redeploy"
   - Confirm redeploy

✅ Your website is now live with all features working!

---

## Your Live Website URL

After deployment, Vercel will give you a URL like:
- `https://igv.vercel.app` or
- `https://igv-github-username.vercel.app`

You can also add a custom domain later in Settings → Domains.

