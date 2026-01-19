# Admin Dashboard Setup

The admin dashboard allows you to view all applications and admit students with automatic email notifications.

## Quick Start

1. **Set up admin credentials** in `.env.local`:
   ```env
   ADMIN_EMAIL=admin@igv.org
   ADMIN_PASSWORD=your_secure_password_here
   ```

2. **Access the admin dashboard:**
   - Go to: `http://localhost:3000/admin/login`
   - Login with your admin email and password

3. **View applications:**
   - All applications are displayed in a clean, organized list
   - See applicant details, status, and submission date
   - Filter by status (pending, accepted, rejected)

4. **Admit students:**
   - Click the "Admit" button on any pending application
   - The system will:
     - Update the status to "accepted" in Supabase
     - Send an admission email to the applicant (see Email Setup below)

## Features

- ✅ **Secure login** - Only admins can access
- ✅ **View all applications** - See complete applicant information
- ✅ **Status badges** - Visual indicators for pending/accepted/rejected
- ✅ **Admit button** - One-click admission with email notification
- ✅ **Export to CSV** - Download all applications as CSV
- ✅ **Logout** - Secure session management

## Email Setup (For Admission Emails)

Currently, admission emails are logged to the console. To send actual emails:

### Option 1: Resend (Recommended)

1. Sign up at [resend.com](https://resend.com) (free tier available)
2. Get your API key
3. Install Resend:
   ```bash
   npm install resend
   ```
4. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   ```
5. Update `app/api/admin/admit/route.ts` - uncomment the Resend code and replace the console.log

### Option 2: SendGrid

Similar setup with SendGrid API.

### Option 3: Nodemailer (SMTP)

Use Nodemailer with your email provider's SMTP settings.

## Security Notes

- **Change the default password** in production
- **Use a strong password** for `ADMIN_PASSWORD`
- **Never commit** `.env.local` to git
- Consider using environment variables in your hosting platform (Vercel, etc.)

## Routes

- `/admin/login` - Admin login page
- `/admin` - Admin dashboard (protected, requires login)

## API Endpoints

- `POST /api/admin/login` - Authenticate admin
- `POST /api/admin/logout` - Logout admin
- `GET /api/admin/check-auth` - Check if admin is authenticated
- `GET /api/admin/applications` - Get all applications (protected)
- `POST /api/admin/admit` - Admit an applicant and send email (protected)

## Troubleshooting

**Can't login?**
- Check that `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set in `.env.local`
- Restart your dev server after changing `.env.local`
- Make sure you're using the exact email and password from `.env.local`

**Emails not sending?**
- Check the terminal/console for email logs
- Set up Resend or another email service (see Email Setup above)
- Check that the applicant's email address is valid

**Applications not showing?**
- Check that Supabase is configured correctly
- Verify that applications exist in the `applicants` table
- Check browser console for errors

