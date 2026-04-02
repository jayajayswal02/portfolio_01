# My Portfolio Website

A modern, fully responsive, and SEO-optimized portfolio website built with Next.js, featuring Supabase integration for dynamic content management.

## Features

✨ **Interactive & Responsive Design** - Works perfectly on all devices  
🎨 **Modern UI/UX** - Beautiful gradient colors and smooth animations  
📱 **Mobile-First** - Optimized for mobile, tablet, and desktop  
🔍 **SEO Optimized** - Built-in meta tags, sitemap, robots.txt, and structured data  
📊 **Google Search Console Integration** - Ready for search engine verification  
🗄️ **Supabase Database** - Dynamic project and message management  
⚡ **Fast Performance** - Optimized Next.js configuration  
🎯 **Contact Form** - Integrated message system with Supabase  

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **Styling**: CSS Modules (No Tailwind CSS)
- **Database**: Supabase (PostgreSQL)
- **SEO**: Native Next.js SEO, JSON-LD, Open Graph
- **Analytics**: Google Analytics support
- **Package Manager**: npm or yarn

## Prerequisites

- Node.js 16+ and npm/yarn
- Supabase account (free tier is sufficient)
- Git

## Installation

### 1. Clone or navigate to the project directory

```bash
cd portfolio
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Set up Supabase

#### Create Supabase Project:
1. Go to [Supabase](https://supabase.com) and sign up
2. Create a new project
3. Go to Settings > API to get your credentials

#### Create Database Tables:

**Projects Table:**
```sql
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
```

**Messages Table:**
```sql
CREATE TABLE messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Set up Row Level Security (RLS)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert messages
CREATE POLICY "Enable insert for all users"
ON messages FOR INSERT
WITH CHECK (true);
```

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Search Console
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID=your_verification_id

# Google Analytics (optional)
NEXT_PUBLIC_GA_ID=your_analytics_id

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Your Portfolio
```

### 5. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio/
├── components/          # React components
│   ├── Header.js
│   ├── Hero.js
│   ├── Projects.js
│   ├── About.js
│   ├── Footer.js
│   └── Layout.js
├── pages/              # Next.js pages
│   ├── _app.js
│   └── index.js
├── styles/             # CSS modules
│   ├── globals.css
│   ├── Layout.module.css
│   ├── Header.module.css
│   ├── Hero.module.css
│   ├── Projects.module.css
│   ├── About.module.css
│   └── Footer.module.css
├── lib/                # Utility files
│   └── supabaseClient.js
├── public/             # Static files
│   ├── sitemap.xml
│   ├── robots.txt
│   └── favicon.png
├── .env.local          # Environment variables
├── next.config.js      # Next.js configuration
├── package.json        # Dependencies
└── README.md           # This file
```

## Google Search Console Setup

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (your domain)
3. Choose HTML file verification method or Meta tag method
4. Use the verification ID in your `.env.local`:
   ```env
   NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID=your_verification_code
   ```
5. The meta tag is automatically added to all pages

## Customization

### Change Colors
Edit CSS variables in `styles/globals.css`:
```css
:root {
  --primary-color: #6366f1;
  --primary-dark: #4f46e5;
  --secondary-color: #ec4899;
  /* ... more variables */
}
```

### Update Content
- **Hero Section**: Edit `components/Hero.js`
- **Projects**: Add projects to Supabase `projects` table
- **About Section**: Edit `components/About.js`
- **Footer**: Edit `components/Footer.js`
- **Header**: Edit `components/Header.js`

### Add More Pages
Create new files in the `pages` directory:
```jsx
// pages/blog.js
import Layout from '@/components/Layout';

export default function Blog() {
  return (
    <Layout title="Blog | My Portfolio">
      {/* Your content */}
    </Layout>
  );
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard
5. Deploy

### Deploy to Other Platforms

```bash
npm run build
npm run start
```

## SEO Checklist

- ✅ Meta tags and Open Graph
- ✅ JSON-LD structured data
- ✅ Sitemap (sitemap.xml)
- ✅ Robots.txt
- ✅ Google Search Console meta tag
- ✅ Mobile responsive
- ✅ Fast page load
- ✅ Canonical URLs

To further improve SEO:
1. Add alt text to images
2. Create a blog section with keyword-rich content
3. Build quality backlinks
4. Monitor Search Console for issues

## Performance Optimization Tips

1. **Image Optimization**: Replace placeholder images with optimized versions
2. **Code Splitting**: Next.js handles this automatically
3. **Analytics**: Monitor performance in Google Search Console
4. **Mobile Friendly**: Test with Google Mobile-Friendly Test tool

## Troubleshooting

### Supabase Connection Issues
- Verify your API credentials are correct
- Check that your IP is allowed (or set to allow all)
- Ensure tables are created with correct schema

### Styling Issues
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for CSS errors

### Deployment Issues
- Ensure all environment variables are set
- Check build logs for errors
- Test locally before deploying

## Contributing

Feel free to fork and customize this template for your portfolio!

## License

This project is open source and available for personal use.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Supabase documentation: https://supabase.com/docs
3. Check Next.js documentation: https://nextjs.org/docs

---

**Happy coding! 🚀**
