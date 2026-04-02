# Portfolio Website - Quick Install Guide

## ⚡ Get Started in 5 Minutes

### Prerequisites
- Node.js 16+ installed
- npm or yarn
- A code editor (VS Code recommended)

### Step 1: Install Dependencies
Open terminal in the project folder and run:
```bash
npm install
```

### Step 2: Create Environment File
Create a file named `.env.local` in the root folder with:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID=your_id_here
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Your Portfolio
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open browser and go to: **http://localhost:3000**

---

## 📚 Full Documentation

### Project Structure
```
portfolio/
├── components/          # React components
├── pages/              # Next.js pages
├── styles/             # CSS modules
├── lib/                # Utilities
├── config/             # Configuration
├── public/             # Static files
├── scripts/            # Build scripts
└── SETUP_GUIDE.md      # Detailed setup
```

### Key Files to Edit
1. **components/Layout.js** - Meta tags, SEO
2. **components/About.js** - Your bio, skills
3. **components/Footer.js** - Contact info, social links
4. **config/site.js** - Central configuration
5. **styles/globals.css** - Colors and theme

---

## 🗄️ Database Setup (Supabase)

### Get Your Credentials
1. Sign up at [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings > API
4. Copy URL and Anon Key

### Create Tables
In Supabase SQL Editor, paste:
```sql
CREATE TABLE projects (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  github_url TEXT,
  demo_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable insert" ON messages FOR INSERT WITH CHECK (true);
```

---

## 🔍 Google Search Console

### Verify Your Site
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your domain
3. Choose Meta Tag verification
4. Copy the verification ID
5. Add to `.env.local`:
   ```env
   NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID=your_id
   ```

### Submit Sitemap
- In GSC, go to Sitemaps
- Submit: `yoursite.com/sitemap.xml`

---

## 🎨 Customization

### Change Colors
Edit `styles/globals.css`:
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
}
```

### Update Content
1. Edit `config/site.js` for main content
2. Update images in components
3. Edit Footer with your info
4. Create projects in Supabase

---

## 🚀 Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variables
5. Deploy!

### Alternative Hosting
```bash
npm run build
npm run start
```

Then deploy the `.next` folder.

---

## ✅ Checklist

- [ ] Dependencies installed
- [ ] `.env.local` created
- [ ] Supabase project created
- [ ] Database tables created
- [ ] Website running locally (http://localhost:3000)
- [ ] Google Search Console verified
- [ ] Content updated
- [ ] Deployed to production

---

## 📖 Need Help?

1. Check **SETUP_GUIDE.md** for detailed instructions
2. Review **README.md** for full documentation
3. Check browser console (F12) for errors
4. Visit Supabase docs: https://supabase.com/docs
5. Visit Next.js docs: https://nextjs.org/docs

---

## 🎯 Next Features to Add

- Blog section with dynamic posts
- Portfolio case studies
- Client testimonials
- Email subscription
- Contact form integration with email
- Dark mode toggle
- Multi-language support

---

**Happy building! Good luck with your portfolio! 🚀**
