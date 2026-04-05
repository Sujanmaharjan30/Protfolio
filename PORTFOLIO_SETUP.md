# Portfolio Customization Guide

Your professional portfolio is now complete with premium animations and modern design! Follow these simple steps to personalize it with your information and GitHub links.

## 🚀 Quick Setup

### 1. Update Personal Information

#### Navbar Social Links
**File:** `components/sections/navbar.tsx` (Lines ~60-72)

```tsx
// Replace GitHub link
<a href="https://github.com/YOUR_GITHUB_USERNAME" ...>

// Replace LinkedIn link
<a href="https://linkedin.com/in/YOUR_LINKEDIN_PROFILE" ...>
```

#### Hero Section Links
**File:** `components/sections/hero.tsx` (Lines ~160-165)

```tsx
// Update social media links
<a href="https://github.com/YOUR_GITHUB_USERNAME" ...>
<a href="https://linkedin.com/in/YOUR_LINKEDIN_PROFILE" ...>
```

#### Contact Section
**File:** `components/sections/contact.tsx` (Lines ~6-38)

Update the contact information object:
```typescript
const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your.email@example.com',  // Update this
    href: 'mailto:your.email@example.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) XXX-XXXX',  // Update this
    href: 'tel:+15551234567',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Your City, Country',  // Update this
    href: '#',
  },
]

const socials = [
  {
    name: 'GitHub',
    url: 'https://github.com/YOUR_USERNAME',  // Update
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/YOUR_PROFILE',  // Update
  },
]
```

### 2. Update Your Projects

**File:** `lib/projects-data.ts`

Replace the sample projects with your 5 projects. Each project should include:

```typescript
{
  id: 'project-1',
  title: 'Global Time Bank Clone',
  description: 'A banking application clone built with React showcasing modern UI patterns.',
  type: 'react',  // or 'typescript'
  featured: true,  // Marks it with a star
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
  githubUrl: 'https://github.com/YOUR_USERNAME/project-name',
  liveUrl: 'https://project-demo.vercel.app',  // Optional: Add if deployed
},
```

### 3. Update About Section Content

**File:** `components/sections/about.tsx`

Modify the timeline to match your learning journey:
```typescript
const timeline = [
  {
    period: 'Jan - Mar 2026',
    title: 'Your Training Title',
    description: 'Describe your training experience...',
    icon: BookOpen,
  },
  // Add more timeline entries...
]
```

Update the skills array with your actual skills:
```typescript
const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Your Skill'],
  },
  // More categories...
]
```

### 4. Update Hero Section

**File:** `components/sections/hero.tsx` (Lines ~20-21)

```typescript
const roles = ['Frontend Developer', 'React Specialist', 'Your Role', 'Another Role']
```

Change the description to match your experience.

## 🎨 Customization Options

### Theme Colors
Edit `app/globals.css` to change the color scheme:

```css
:root {
  --accent: #00d9ff;  /* Change cyan to your brand color */
  /* Other colors... */
}

.dark {
  --accent: #00d9ff;  /* Dark mode accent */
  /* Other colors... */
}
```

### Animations
All animations are defined in `app/globals.css`. Modify animation durations or add new ones:

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out;  /* Adjust 0.8s duration */
}
```

## 📱 Responsive Design

The portfolio is fully responsive and mobile-optimized. Test on different devices using browser DevTools (F12).

## 🚢 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Next.js and deploys
5. Your portfolio goes live instantly!

### Deploy to Other Platforms
The project works with any Node.js hosting:
- Netlify
- GitHub Pages
- AWS Amplify
- Railway
- Render

## 📋 File Structure

```
/components
  /sections
    - navbar.tsx (Sticky navbar with animations)
    - hero.tsx (Typing effect, rotating roles)
    - about.tsx (Timeline, skills)
    - projects.tsx (Interactive filtering)
    - contact.tsx (Contact form, social links)
    - footer.tsx (Footer)
  /providers
    - theme-provider.tsx (Dark/Light mode)

/lib
  - projects-data.ts (Projects configuration)
  - animations.ts (Animation utilities)

/hooks
  - use-scroll-animation.ts (Scroll animation hook)

/app
  - page.tsx (Main page)
  - layout.tsx (Root layout)
  - globals.css (Global styles & animations)
```

## ✨ Features Overview

### Animations
- Fade in/up animations on scroll
- Typing effect in hero section
- Rotating role titles
- Glassmorphism hover effects
- Smooth page transitions
- Neon glow effects

### Components
- Sticky navbar with scroll detection
- Hero section with animated gradient text
- Projects grid with filter tabs
- About timeline with visual indicators
- Contact form with premium styling
- Dark/Light mode toggle

### Performance
- Next.js 15 optimization
- CSS animations (GPU accelerated)
- Responsive design
- Mobile-first approach
- Fast page load times

## 🐛 Troubleshooting

### Dark mode not working?
- Check if `next-themes` is installed: `npm list next-themes`
- Verify `ThemeProvider` is in `layout.tsx`
- Clear browser cache and reload

### Animations not showing?
- Check `app/globals.css` is imported in layout
- Verify animation classes are applied in components
- Check if `dangerously_disable_autofix` is enabled

### GitHub links not working?
- Verify URL format: `https://github.com/username`
- Check for typos in URLs
- Ensure profile is public

## 💡 Pro Tips

1. **Add custom fonts:** Import from Google Fonts in layout.tsx
2. **Change accent color:** Update `--accent` variable in globals.css
3. **Add more projects:** Duplicate a project entry in projects-data.ts
4. **Customize animations:** Modify keyframes in globals.css
5. **Add SEO metadata:** Update metadata in layout.tsx

## 🎯 Next Steps

1. Update all personal information
2. Add your 5 projects
3. Deploy to Vercel
4. Share your portfolio
5. Keep learning and update it regularly!

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ for your success!**
