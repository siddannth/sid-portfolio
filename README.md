# Siddhanth Erramaraju - Portfolio

A modern, dark-themed portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Dark Theme** - Elegant dark design with classic black and white contrast
- ✨ **Smooth Animations** - Framer Motion for page transitions and scroll effects
- 📱 **Fully Responsive** - Works on all devices
- 🚀 **Optimized Performance** - Built with Next.js App Router
- 🎯 **SEO Ready** - Meta tags and OpenGraph support

## Pages

- **Home** - Hero section with featured projects preview
- **About** - Bio, skills, and quick stats
- **Projects** - All projects with live demo and GitHub links
- **Experience** - Work history with timeline
- **Education** - Academic background with GPA highlight
- **Contact** - Contact form and social links

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)**

## Deployment

Deploy to Vercel in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/siddannth/portfolio)

Or deploy manually:

```bash
npm run build
npm start
```

## Customization

### Update Personal Info
Edit `lib/data.ts` to update:
- Personal information (name, email, phone, etc.)
- Education details
- Skills
- Work experience
- Projects (with live/GitHub links)

### Update Styling
- Colors: Edit `tailwind.config.ts` for custom colors
- Global styles: Edit `app/globals.css`

## Project Structure

```
portfolio/
├── app/
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── education/page.tsx
│   ├── experience/page.tsx
│   ├── projects/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CursorGlow.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── SectionHeader.tsx
├── lib/
│   └── data.ts
└── ...config files
```

## License

MIT License - Feel free to use this for your own portfolio!

---

Built with ❤️ by Siddhanth Erramaraju
