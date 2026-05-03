# AdVantage Media - Next.js Website

A modern, high-performance LinkedIn advertising agency website built with Next.js 14, migrated from a static HTML/JavaScript single-page application.

## 🚀 Features

- **Next.js 14** with App Router for optimal performance and SEO
- **Server-Side Rendering (SSR)** for better search engine indexing
- **TypeScript** for type safety and better developer experience
- **Formspree Integration** for contact forms (maintained from original)
- **Google Analytics** tracking (G-NNK8S5N276)
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Fast Page Transitions** with built-in Next.js routing
- **Production-Ready** architecture with component separation

## 📦 Migration Details

### What Was Migrated

✅ **All Pages:**
- Home page with hero, stats, services overview, testimonials
- Services page with detailed service descriptions
- Contact page with forms and FAQ
- Story/About page with company mission and values
- Resources page with playbooks and case studies

✅ **All Features:**
- Header navigation with active state
- Footer with social links
- Contact forms with Formspree integration (https://formspree.io/f/xqeyajqo)
- Form redirect to Google Calendar booking
- Google Analytics tracking
- All original styling and animations
- Responsive breakpoints

✅ **All Integrations:**
- Formspree forms
- Google Analytics (G-NNK8S5N276)
- WhatsApp contact link
- Email contact links
- Calendar booking redirect

### Architecture Changes

**Before (HTML/JS):**
- Single `index.html` with dynamic page loading
- Manual routing with `showPage()` function
- Client-side form handling
- Pages loaded as HTML fragments

**After (Next.js):**
- Separate route pages (`/`, `/services`, `/contact`, etc.)
- Built-in Next.js App Router
- React components for reusable elements
- Server-side rendering for better SEO
- Automatic code splitting

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
advantage-nextjs/
├── app/
│   ├── layout.tsx          # Root layout with GA and Header
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles (migrated from styles.css)
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   ├── story/
│   │   └── page.tsx        # About/Story page
│   └── resources/
│       └── page.tsx        # Resources page
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer component
│   └── ContactForm.tsx     # Reusable form component
├── public/                 # Static assets
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Styling

All original styles from `styles.css` have been preserved in `app/globals.css`. The design system uses CSS custom properties:

```css
--primary: #0A66C2 (LinkedIn Blue)
--primary-dark: #004182
--surface-light: #F3F6F8
--text-main: #191919
--text-secondary: #5E666E
```

## 📝 Components

### Header
- Client component with `usePathname` for active state
- Responsive navigation
- CTA button linking to contact

### Footer
- Consistent across all pages
- Social media links
- Internal navigation

### ContactForm
- Reusable form component
- Formspree integration
- Success states
- Loading states
- Configurable fields (company, message)
- Redirect to Google Calendar on success

## 🔧 Configuration

### Google Analytics
Located in `app/layout.tsx`:
```typescript
<Script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-NNK8S5N276"
  strategy="afterInteractive"
/>
```

### Formspree
Endpoint: `https://formspree.io/f/xqeyajqo`

Forms redirect to:
`https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1dkXt5AzM0mty3jyZPJgmlfuQWJ9DOJrhsdpuYmuZa1QDrIDaWeYFZ_YGgq76zYaqzDlEPi07W`

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Build command
npm run build

# Publish directory
.next
```

### Traditional Hosting
```bash
# Build
npm run build

# The output will be in .next folder
# Requires Node.js server to run
npm start
```

## 📈 Performance Improvements

- **Automatic Code Splitting**: Each route only loads necessary code
- **Image Optimization**: Next.js automatic image optimization (when images added)
- **Built-in Caching**: Aggressive caching for static assets
- **Server Components**: Faster initial page loads
- **SEO**: Better crawlability with SSR

## 🔄 Future Enhancements

Potential improvements to consider:

- [ ] Add next/image for image optimization
- [ ] Implement ISR (Incremental Static Regeneration) for blog/resources
- [ ] Add animation library (Framer Motion)
- [ ] Implement middleware for analytics
- [ ] Add sitemap.xml generation
- [ ] Add robots.txt
- [ ] Implement schema.org structured data
- [ ] Add blog/CMS integration
- [ ] Optimize fonts with next/font
- [ ] Add error boundaries
- [ ] Implement loading states
- [ ] Add unit tests

## 📞 Contact Information

- **Email**: contact@advantage-media.in
- **WhatsApp**: +91 98456 59293
- **Office**: 411/A, B Block, Vinayaka Nagar, Bangalore - 560017

## 📄 License

Copyright © 2023 AdVantage Media. All rights reserved.
