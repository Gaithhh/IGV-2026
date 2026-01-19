# Deploy to Vercel - Complete Step-by-Step Guide

## Step 1: Make Sure All Files Are on GitHub

### Option A: Using GitHub Desktop (Recommended)

1. **Open GitHub Desktop**
2. **Make sure your repository is added:**
   - If you see "IGV-WORK" or your repo, you're good
   - If not: File → Add Local Repository → Choose `C:\Users\Q\Desktop\WEBSITE`

3. **Check what needs to be committed:**
   - Look at the "Changes" tab
   - You should see ALL your folders: `app`, `components`, `lib`, `i18n`, `messages`, `data`, `public`
   - If you see files listed, they need to be committed

4. **Commit everything:**
   - Type commit message: "Add all project files"
   - Click "Commit to main"

5. **Publish/Push to GitHub:**
   - Look for "Publish repository" button (top bar or in the middle)
   - OR if already published, look for "Push origin" button
   - Click it and wait for it to finish

6. **Verify on GitHub:**
   - Go to: https://github.com/Gaithhh/IGV (or your repo)
   - Check that you see these folders:
     - ✅ `app/`
     - ✅ `components/`
     - ✅ `lib/`
     - ✅ `i18n/`
     - ✅ `messages/`
     - ✅ `data/`
     - ✅ `public/`

---

## Step 2: Deploy on Vercel

1. **Go to Vercel:**
   - https://vercel.com
   - Sign in (use GitHub to sign in if you want)

2. **Import your project:**
   - Click "Add New..." → "Project"
   - Under "Import Git Repository"
   - Find your repository (IGV or IGVV)
   - Click "Import" next to it

3. **Configure (usually auto-detected):**
   - Framework: Should show "Next.js" ✅
   - Project Name: Keep default or change it
   - Root Directory: Leave as `./` (default)
   - Click "Deploy" button

4. **Wait for build:**
   - Takes 2-3 minutes
   - Watch the progress
   - If it fails, check the error (we'll fix it)

---

## Step 3: Add Environment Variables

**After deployment completes (or if build fails):**

1. **Go to your project on Vercel**
2. **Click "Settings" tab** (top menu)
3. **Click "Environment Variables"** (left sidebar)
4. **Add these 5 variables:**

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
   - Value: `https://your-project-name.vercel.app` (use the URL Vercel gives you after deployment)
   - Environment: Select all
   - Click "Save"

5. **Redeploy:**
   - Go to "Deployments" tab
   - Click the three dots (⋯) on the latest deployment
   - Click "Redeploy"
   - Confirm

---

## Step 4: Get Your Live URL

After successful deployment, Vercel will give you a URL like:
- `https://igv.vercel.app` or
- `https://igv-github-username.vercel.app`

**Share this URL with your team!** 🎉

---

## Troubleshooting

**If build fails with "app directory not found":**
- Go back to Step 1
- Make sure ALL folders are committed and pushed to GitHub
- Check GitHub website to verify all folders are there

**If you need help:**
- Tell me which step you're on
- Share any error messages you see

