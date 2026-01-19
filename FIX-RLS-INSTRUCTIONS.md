# Fix RLS Policy Error

You're getting this error: **"new row violates row-level security policy for table 'applicants'"**

This happens because the service role doesn't have permission to INSERT into the applicants table.

## Quick Fix:

1. **Go to your Supabase Dashboard**
2. **Click on "SQL Editor"** (in the left sidebar)
3. **Copy and paste this SQL:**

```sql
-- Allow service role to insert applicants
CREATE POLICY "Allow service role to insert applicants"
  ON applicants FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Allow service role to update applicants  
CREATE POLICY "Allow service role to update applicants"
  ON applicants FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);
```

4. **Click "Run"** to execute the SQL
5. **Try creating the test application again**

## Alternative: Check Service Role Key

Also make sure your `.env.local` has:
```env
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

You can find this in: Supabase Dashboard → Settings → API → service_role key

After adding the policies, the "Create Test Application" button should work!

