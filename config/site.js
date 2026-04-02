// config/site.js
// Central configuration file for your portfolio

export const siteConfig = {
  // Basic Site Info
  name: 'Your Name',
  title: 'My Portfolio | Full-Stack Developer',
  description: 'Welcome to my portfolio. I create beautiful and functional web experiences.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop',

  // Navigation Links
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  // Social Links
  social: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
    email: 'your.email@example.com',
  },

  // Contact Info
  contact: {
    email: 'your.email@example.com',
    phone: '+1 (555) 123-4567',
    location: 'Your City, Country',
  },

  // About Section
  about: {
    bio: `I'm a passionate full-stack developer with 5+ years of experience building web applications. 
          I combine creative design with robust development to create digital experiences that users love.`,
    skills: [
      {
        category: 'Frontend',
        items: ['React', 'Next.js', 'CSS', 'JavaScript'],
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
      },
      {
        category: 'Tools',
        items: ['Git', 'Docker', 'AWS', 'Firebase'],
      },
      {
        category: 'Design',
        items: ['UI/UX', 'Figma', 'Responsive Design'],
      },
    ],
  },

  // Hero Section
  hero: {
    heading: 'Welcome to My Portfolio',
    subheading: `I'm a passionate full-stack developer creating beautiful and functional web experiences. 
                 Let's build something amazing together!`,
    cta1: 'View My Work',
    cta2: 'Get in Touch',
  },

  // Color Scheme
  colors: {
    primary: '#6366f1',
    primaryDark: '#4f46e5',
    secondary: '#ec4899',
    textDark: '#1f2937',
    textLight: '#6b7280',
    bgLight: '#f9fafb',
    bgWhite: '#ffffff',
  },

  // SEO
  seo: {
    searchConsoleId: process.env.NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_ID,
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID,
    keywords: [
      'full-stack developer',
      'web development',
      'portfolio',
      'React',
      'Next.js',
      'JavaScript',
    ],
  },

  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} Your Name. All rights reserved.`,
    credits: 'Designed and developed with ❤️ using Next.js',
  },

  // Social sharing
  social_meta: {
    ogType: 'website',
    twitterHandle: '@yourusername',
  },
};

export default siteConfig;
