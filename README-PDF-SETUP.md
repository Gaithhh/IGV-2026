# PDF Application Setup

Each student application is automatically converted to a PDF and saved to Supabase Storage.

## How It Works

1. Student submits application form
2. Application is saved to Supabase database (`applicants` table)
3. PDF is automatically generated with all application details
4. PDF is uploaded to Supabase Storage in the `applications` bucket
5. Each PDF is named: `application_[StudentName]_[Timestamp].pdf`

## Setting Up Storage Bucket

The SQL in `supabase-setup.sql` already includes the storage bucket setup. If you need to create it manually:

1. Go to Supabase Dashboard → Storage
2. Click "New bucket"
3. Name it: `applications`
4. Make it **private** (not public)
5. The SQL policies will allow the service to upload files

## Viewing PDFs

### Option 1: Supabase Dashboard
1. Go to Supabase Dashboard → Storage
2. Click on the `applications` bucket
3. You'll see all PDF files listed
4. Click any PDF to download it

### Option 2: Supabase API
You can also access PDFs programmatically if needed.

## File Organization

All PDFs are stored in one folder (bucket) called `applications`. Each file is uniquely named:
- Format: `application_John_Doe_2024-01-15T10-30-00.pdf`
- Easy to search and organize
- Timestamp ensures no duplicates

## Benefits

✅ **No manual work** - PDFs are created automatically  
✅ **Organized** - All applications in one place  
✅ **Easy access** - View/download from Supabase Dashboard  
✅ **Backup** - Stored securely in Supabase  
✅ **Searchable** - Filenames include student names  

## Next Steps

1. Make sure the storage bucket is created (run the updated SQL)
2. Test by submitting a test application
3. Check Supabase Storage → `applications` bucket to see the PDF





