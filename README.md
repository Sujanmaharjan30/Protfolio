# Animated Developer Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark/light mode toggle, and an interactive project showcase with filtering capabilities.

## Features

✨ **Smooth Animations**
- Scroll fade-in animations for all sections
- Typing effect in hero section
- Hover effects on interactive elements
- Page transition animations
- Floating and glowing effects

🌓 **Dark/Light Mode**
- Toggle between themes with one click
- Seamless theme switching with `next-themes`
- Persistent theme preference

📱 **Fully Responsive**
- Mobile-first design approach
- Optimized for all screen sizes
- Touch-friendly navigation

🎨 **Modern Design**
- Beautiful gradient accents
- Clean and professional UI
- Accessible color contrast

🔧 **Interactive Project Showcase**
- Filter projects by type (React, TypeScript)
- GitHub links for each project
- Technology tags for each project
- Featured project badges

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── globals.css         # Global styles and animations
│   └── page.tsx            # Main portfolio page
├── components/
│   ├── sections/           # Major portfolio sections
│   │   ├── navbar.tsx      # Navigation bar
│   │   ├── hero.tsx        # Hero section with typing effect
│   │   ├── about.tsx       # About section with timeline
│   │   ├── projects.tsx    # Projects with filtering
│   │   ├── contact.tsx     # Contact form section
│   │   └── footer.tsx      # Footer
│   └── providers/
│       └── theme-provider.tsx  # Theme provider configuration
├── lib/
│   ├── animations.ts       # Animation variants
│   ├── projects-data.ts    # Projects configuration
│   └── utils.ts            # Utility functions
├── hooks/
│   └── use-scroll-animation.ts  # Scroll animation hook
└── public/                 # Static assets
```

## Customization Guide

### 1. Update Your Personal Information

**In `components/sections/hero.tsx`:**
- Update the greeting message and tagline
- Change social links (GitHub, LinkedIn, Email)
- Modify the skills preview

**In `components/sections/contact.tsx`:**
- Update email, phone, and location
- Modify social media URLs

**In `components/sections/footer.tsx`:**
- Update footer description
- Add/remove social links as needed

### 2. Add Your Projects

Edit `lib/projects-data.ts` to add your 5 projects:

```typescript
{
  id: '1',
  title: 'Project Name',
  description: 'Project description',
  type: 'react', // or 'typescript'
  technologies: ['React', 'TypeScript', 'Tailwind CSS'],
  githubUrl: 'https://github.com/yourusername/project',
  liveUrl: 'https://project-demo.com', // optional
  featured: true,
}
```

### 3. Add Your GitHub Links

Replace `https://github.com` placeholders with your actual GitHub links:

- Hero section social links
- Project cards GitHub buttons
- Footer social links

### 4. Customize Colors

Edit `app/globals.css` to change the color theme:

```css
:root {
  --primary: #0066cc;      /* Main brand color */
  --accent: #00d9ff;       /* Accent color */
  --background: #f5f5f5;   /* Light mode background */
  --foreground: #1a1a1a;   /* Light mode text */
}

.dark {
  --background: #0a0e27;   /* Dark mode background */
  --foreground: #f5f5f5;   /* Dark mode text */
  --primary: #00d9ff;      /* Primary in dark mode */
  --accent: #00d9ff;       /* Accent in dark mode */
}
```

### 5. Update Skills Section

In `components/sections/about.tsx`, modify the skills array:

```typescript
const skills = [
  {
    category: 'Your Category',
    items: ['Skill 1', 'Skill 2', 'Skill 3'],
  },
]
```

### 6. Update Timeline

In `components/sections/about.tsx`, customize your learning journey:

```typescript
const timeline = [
  {
    period: 'Jan - Mar 2026',
    title: 'Your Experience',
    description: 'Your description',
    icon: BookOpen,
  },
]
```

## Getting Started

### Installation

1. Clone or download this project
2. Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
```

### Development

Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Click "New Project" and select your repository
4. Vercel will automatically detect Next.js and deploy

### Other Platforms

This portfolio can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- Fly.io

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **next-themes** - Dark/light mode
- **lucide-react** - Icons
- **Intersection Observer** - Scroll animations

## Animation Classes

The portfolio includes custom animation classes:

- `animate-fade-in-up` - Fade in with upward movement
- `animate-slide-in-left` - Slide in from left
- `animate-slide-in-right` - Slide in from right
- `animate-glow` - Glowing effect
- `animate-float` - Floating effect

## Tips for Best Results

1. **Use High-Quality Images** - Add hero images or project screenshots
2. **Write Compelling Descriptions** - Clear, concise project descriptions
3. **Keep Links Updated** - Ensure all GitHub and social links are correct
4. **Test on Mobile** - Check the mobile experience thoroughly
5. **Optimize Performance** - Compress images and lazy load heavy content

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, feel free to create an issue or contact through the portfolio contact form.

---

**Happy coding! Make this portfolio your own! 🚀**
