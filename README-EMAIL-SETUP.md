# Email Notifications Setup

When students apply, you'll receive an email notification. Here's how to set it up:

## Current Setup

Applications are saved to:
1. **Supabase Database** - View in Supabase Dashboard → Table Editor → `applicants` table
2. **Email Notifications** - Sent to the email you configure (see below)

## Quick Setup (Console Logging - Development)

For now, notifications are logged to the console. To see them:
1. Check your terminal where `npm run dev` is running
2. Look for "📧 Application Notification" messages

## Production Email Setup

Email notifications are now configured! To receive actual emails:

### Setup Steps:

1. Sign up at [resend.com](https://resend.com) (free tier available - 100 emails/day)
2. Get your API key from the Resend dashboard
3. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   NOTIFICATION_EMAIL=2008moh.yahya@gmail.com
   ```
4. Restart your dev server after adding the API key

**Note:** The email notification system is already implemented. Once you add your Resend API key, emails will automatically be sent to `2008moh.yahya@gmail.com` (or whatever you set in `NOTIFICATION_EMAIL`) whenever someone applies.

### Option 2: Supabase Edge Functions

Use Supabase's built-in email functionality via Edge Functions.

### Option 3: Google Sheets Export

You can also export applications to Google Sheets using the Supabase API.

## Viewing Applications

**Option A: Supabase Dashboard**
- Go to your Supabase project
- Click "Table Editor"
- Select the `applicants` table
- View all applications in a table format
- Export to CSV if needed

**Option B: Supabase SQL**
```sql
SELECT * FROM applicants ORDER BY created_at DESC;
```

**Option C: Export to CSV**
- In Supabase Dashboard → Table Editor → `applicants`
- Click the export button to download as CSV
- Open in Excel/Google Sheets

## Next Steps

1. Set `NOTIFICATION_EMAIL` in `.env.local` to your email
2. For production, set up Resend or another email service
3. Applications will continue to be saved in Supabase regardless





