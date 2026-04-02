# Complete Setup Guide - Portfolio Website

This guide will walk you through setting up your complete portfolio website with all features including Supabase, Google Search Console, and SEO optimization.

## Quick Start (5 Minutes)

### Step 1: Install Dependencies
```bash
cd portfolio
npm install
```

### Step 2: Set Up Environment Variables
Create `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxx
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID=your_verification_id
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Your Portfolio
```

### Step 3: Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Detailed Setup Guide

### Part 1: Supabase Setup (Database)

#### 1.1 Create Supabase Account
- Go to [supabase.com](https://supabase.com)
- Sign up with GitHub or email
- Create a new project in your preferred region

#### 1.2 Get Your Credentials
1. Go to your Supabase project dashboard
2. Click **Settings** (gear icon)
3. Click **API** in the sidebar
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon Key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### 1.3 Create Database Tables

**Option A: Using Supabase UI**

1. Go to **SQL Editor** in Supabase dashboard
2. Click **New Query**
3. Copy the SQL below and execute:

```sql
-- Create Projects Table
CREATE TABLE projects (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  github_url TEXT,
  demo_url TEXT,
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Messages Table
CREATE TABLE messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS for security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert messages
CREATE POLICY "Enable insert for all users"
ON messages FOR INSERT
WITH CHECK (true);

-- Create index for better performance
CREATE INDEX idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
```

#### 1.4 Add Sample Data

In Supabase **SQL Editor**, run:

```sql
-- Insert sample projects
INSERT INTO projects (title, description, tags, github_url, demo_url) VALUES
('E-Commerce Platform', 'Full-featured e-commerce with payment integration', ARRAY['Next.js', 'React', 'Stripe'], 'https://github.com/yourname/ecommerce', 'https://demo.com'),
('Task Management App', 'Collaborative task manager with real-time updates', ARRAY['React', 'Firebase'], 'https://github.com/yourname/tasks', 'https://tasks-demo.com'),
('Weather Dashboard', 'Real-time weather with forecasts and maps', ARRAY['Next.js', 'API'], 'https://github.com/yourname/weather', 'https://weather-demo.com');
```

---

### Part 2: Google Search Console Integration

#### 2.1 Set Up Google Search Console
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Click **+ Create Property**
3. Enter your website URL (e.g., `https://yourportfolio.com`)
4. Select **URL prefix** property type
5. Click **Continue**

#### 2.2 Verify Your Site
**Using Meta Tag (Easiest):**

1. In Google Search Console, select **Meta tag** verification method
2. Copy the verification ID (the part after `content="`)
3. Add to `.env.local`:
```env
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID=verification_id_here
```

4. Redeploy your website
5. Click **Verify** in Google Search Console

**Using HTML File Upload Alternative:**
1. Download the HTML file from Google Search Console
2. Place it in `/public` folder
3. Upload to your server

#### 2.3 Submit Sitemap
1. In Google Search Console, go to **Sitemaps**
2. Enter: `https://yourportfolio.com/sitemap.xml`
3. Click **Submit**

#### 2.4 Monitor Search Performance
1. Go to **Performance** tab
2. Check clicks, impressions, CTR
3. Monitor indexing status
4. Address any crawl errors

---

### Part 3: SEO Optimization

#### 3.1 Meta Tags
All meta tags are automatically handled in `components/Layout.js`:
- Title and description
- Open Graph tags (for social sharing)
- Twitter card tags
- Canonical URLs
- Structured data (JSON-LD)

#### 3.2 Update Your Information

Edit the following files with your actual information:

**In `components/Layout.js`:**
- Change author name
- Update social media links in JSON-LD
- Update default title and description

**In `components/Footer.js`:**
- Add your actual email
- Add your phone number
- Add your actual location
- Update social media links

**In `.env.local`:**
- Update `NEXT_PUBLIC_SITE_URL` to your actual domain
- Update `NEXT_PUBLIC_SITE_NAME`

#### 3.3 Add More Content
1. Add projects to Supabase
2. Write detailed descriptions
3. Use relevant keywords naturally
4. Create blog posts for better SEO

---

### Part 4: Google Analytics (Optional)

#### 4.1 Set Up Google Analytics
1. Go to [Google Analytics](https://analytics.google.com)
2. Sign in with your Google account
3. Click **Admin** (gear icon)
4. Click **Create Property**
5. Enter your website details
6. Get your Measurement ID (G-XXXXXXXXXX)

#### 4.2 Add to Environment Variables
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

#### 4.3 Verify Installation
1. Reload your website
2. Go to Google Analytics
3. Go to **Realtime** tab
4. You should see yourself as an active user

---

### Part 5: Customization

#### Update Hero Section
Edit `components/Hero.js`:
```jsx
<h1>Welcome to My Portfolio</h1>
// Change this to your name and headline
```

#### Update About Section
Edit `components/About.js`:
- Update your bio
- Update your skills
- Add your achievements

#### Update Colors
Edit `styles/globals.css`:
```css
:root {
  --primary-color: #6366f1;    /* Change these colors */
  --secondary-color: #ec4899;
  /* ... */
}
```

#### Add Profile Picture
Replace image URLs in:
- `components/Hero.js` - hero image
- `components/About.js` - profile image
- `components/Layout.js` - Open Graph image

---

### Part 6: Deployment

#### Option A: Vercel (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click **Import Git Repository**
   - Select your repository
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID`
     - `NEXT_PUBLIC_GA_ID`
   - Click **Deploy**

#### Option B: Other Platforms

**Build for production:**
```bash
npm run build
npm run start
```

---

### Part 7: Post-Launch SEO Check

After deploying, check these:

- [ ] Google Search Console shows verified site
- [ ] Sitemap is indexed (check Google Search Console)
- [ ] Pages appear in Google Search (search: `site:yoursite.com`)
- [ ] Mobile-friendly test passes
- [ ] Google Analytics tracking is working
- [ ] Core Web Vitals are good
- [ ] No crawl errors in Search Console
- [ ] Social media sharing looks good

---

### Part 8: Ongoing Maintenance

#### Regular Tasks:
- Monitor Search Console for issues
- Update projects regularly
- Track Analytics metrics
- Fix crawl errors
- Update meta descriptions for better CTR
- Add new blog posts/projects regularly

#### Monthly Checklist:
- [ ] Check Search Console performance
- [ ] Review Google Analytics
- [ ] Update contact information
- [ ] Add new projects if any
- [ ] Fix any broken links
- [ ] Check for 404 errors

---

## Troubleshooting

### Issue: "Cannot connect to Supabase"
**Solution:** 
- Verify API keys in `.env.local`
- Check your IP in Supabase settings
- Ensure tables exist in your database

### Issue: "Messages not saving"
**Solution:**
- Check Supabase RLS policies
- Verify `messages` table exists
- Check browser console for errors

### Issue: "Google Search Console not verifying"
**Solution:**
- Ensure meta tag is in `<head>` (it is by default)
- Wait 24-48 hours for verification
- Try HTML file upload method instead

### Issue: "Styling looks broken"
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check computed styles in browser DevTools

### Issue: "No images showing"
**Solution:**
- Replace Unsplash URLs with your images
- Optimize images before uploading
- Check image URL accessibility

---

## Next Steps

1. ✅ Install and run locally
2. ✅ Set up Supabase completely
3. ✅ Connect Google Search Console
4. ✅ Customize content and colors
5. ✅ Deploy to production
6. ✅ Monitor and maintain

---

## Useful Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Google Search Console Help**: https://support.google.com/webmasters
- **SEO Best Practices**: https://developers.google.com/search
- **Google Analytics Help**: https://support.google.com/analytics

---

## Support

If you encounter any issues:
1. Check the README.md
2. Review the error messages carefully
3. Check browser console (Press F12)
4. Check Supabase dashboard logs
5. Look at deployment logs in Vercel

Good luck with your portfolio! 🚀
