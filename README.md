# Indira Global Ventures (IGV) Website

A production-ready, accessible marketing and application site for IGV - a student-led nonprofit that teaches entrepreneurship to high-school students by high-school students.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom design system
- **shadcn/ui** components
- **Internationalization** (English & Arabic) with next-intl
- **Form Validation** with React Hook Form + Zod
- **Supabase** integration for data storage
- **SEO Optimized** with metadata, sitemap, and robots.txt
- **Accessible** (WCAG AA compliant)
- **Responsive Design** for all devices

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (for database)

## 🛠️ Setup

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Service role key (for PDF uploads to storage)
# Get this from Supabase Dashboard → Settings → API → service_role key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Email notifications (optional)
NOTIFICATION_EMAIL=your-email@example.com

# Google Sheets integration (optional - see README-GOOGLE-SHEETS-SETUP.md)
GOOGLE_SHEETS_WEBHOOK_URL=your_google_apps_script_webhook_url

# Admin credentials (for admin dashboard)
ADMIN_EMAIL=admin@igv.org
ADMIN_PASSWORD=your_secure_password_here
```
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
read_lints

3. **Set up Supabase database:**

**Option 1:** Copy the SQL from the `supabase-setup.sql` file in the project root and paste it into your Supabase SQL editor.

**Option 2:** Run these SQL commands in your Supabase SQL editor (copy ONLY the SQL code below, not the markdown):

```sql
-- Applicants table
CREATE TABLE IF NOT EXISTS applicants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  school TEXT NOT NULL,
  country TEXT NOT NULL,
  age INTEGER NOT NULL,
  guardian_email TEXT NOT NULL,
  track TEXT NOT NULL CHECK (track IN ('product', 'marketing', 'operations')),
  motivation TEXT NOT NULL,
  availability TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  inquiry_type TEXT NOT NULL CHECK (inquiry_type IN ('general', 'partnership', 'mentor')),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cohorts table (optional, if you want to manage via Supabase)
CREATE TABLE IF NOT EXISTS cohorts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'completed')),
  mentors TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table (optional)
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cohort_id UUID REFERENCES cohorts(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  one_liner TEXT NOT NULL,
  image TEXT,
  site_url TEXT,
  video_url TEXT,
  deck_url TEXT,
  category TEXT NOT NULL,
  badges TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE applicants ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public inserts (for forms)
-- Applicants: allow anyone to insert, but only admins can read
CREATE POLICY "Allow public inserts on applicants"
  ON applicants FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow service role to read applicants"
  ON applicants FOR SELECT
  TO service_role
  USING (true);

-- Inquiries: allow anyone to insert, but only admins can read
CREATE POLICY "Allow public inserts on inquiries"
  ON inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow service role to read inquiries"
  ON inquiries FOR SELECT
  TO service_role
  USING (true);

-- Cohorts: allow public reads, but only admins can write
CREATE POLICY "Allow public reads on cohorts"
  ON cohorts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow service role to manage cohorts"
  ON cohorts FOR ALL
  TO service_role
  USING (true);

-- Projects: allow public reads, but only admins can write
CREATE POLICY "Allow public reads on projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow service role to manage projects"
  ON projects FOR ALL
  TO service_role
  USING (true);
```

**Note:** The RLS policies allow anonymous users (from your website) to insert into `applicants` and `inquiries` tables, and read from `cohorts` and `projects`. To view/manage the data, you'll need to use the Supabase dashboard with your service role key, or create additional policies for authenticated admin users.

4. **Run the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── [locale]/          # Internationalized routes
│   │   ├── page.tsx       # Home page
│   │   ├── program/       # Program page
│   │   ├── apply/         # Application form
│   │   ├── cohorts/       # Cohorts listing & detail
│   │   ├── showcase/     # Student projects
│   │   ├── about/         # About page
│   │   └── contact/       # Contact form
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # SEO sitemap
│   └── robots.ts          # SEO robots.txt
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── navbar.tsx         # Navigation bar
│   ├── footer.tsx         # Footer
│   ├── hero.tsx           # Hero section
│   ├── timeline.tsx       # Timeline component
│   ├── value-cards.tsx    # Value proposition cards
│   ├── testimonials.tsx   # Testimonials carousel
│   ├── stats-grid.tsx    # Statistics grid
│   ├── apply-form.tsx    # Application form
│   ├── contact-form.tsx  # Contact form
│   └── ...
├── data/                  # Example data files
├── i18n/                  # Internationalization config
├── lib/                   # Utility functions
├── messages/              # Translation files
└── public/                # Static assets
```

## 🎨 Design System

### Colors

- **Primary:** #00D4FF (Cyan Blue - matches logo)
- **Secondary:** #4FC3F7 (Light Cyan)
- **Accent:** #81D4FA (Sky Cyan)
- **Navy Background:** #0A1628 (Dark Navy - matches logo)
- **Navy Light:** #0D1B2A (Medium Navy)
- **Navy Lighter:** #1B263B (Light Navy)
- **Background:** #FFFFFF (White)
- **Text:** #0F172A (Slate)
- **Muted:** #F3F4F6 (Light Gray)

The color scheme matches the Indira Global Ventures logo with dark navy backgrounds and bright cyan accents.

### Typography

- **Headings:** Plus Jakarta Sans (600, 700, 800)
- **Body:** Inter (400, 500, 600, 700)

## 🌍 Internationalization

The site supports English (en) and Arabic (ar). Translations are in the `messages/` directory.

To add a new language:

1. Create a new JSON file in `messages/`
2. Add the locale to `i18n/routing.ts`
3. Update the middleware if needed

## 📝 Forms

### Application Form (`/apply`)

- Validates all required fields
- Stores data in Supabase
- Includes honeypot spam protection
- Rate limiting (implement in API route if needed)

### Contact Form (`/contact`)

- Supports general, partnership, and mentor inquiries
- Stores data in Supabase
- Email notifications (implement via Supabase triggers or API route)

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

## 🧪 Development

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

### Type Checking

```bash
npx tsc --noEmit
```

## 📚 Key Pages

- **/** - Homepage with hero, timeline, stats, testimonials
- **/program** - Program details, modules, FAQ
- **/apply** - Application form
- **/cohorts** - List of all cohorts
- **/cohorts/[slug]** - Individual cohort details
- **/showcase** - Student projects showcase
- **/about** - Mission, story, team, values
- **/contact** - Contact form and social links

## 🔒 Security

- Form validation with Zod
- Honeypot fields for spam protection
- Rate limiting (recommended to implement in API routes)
- Environment variables for sensitive data
- Supabase Row Level Security (RLS) recommended

## 📄 License

This project is proprietary and confidential.

## 🤝 Contributing

This is a private project. For questions or issues, contact the IGV team.

---

Built with ❤️ by the IGV team
