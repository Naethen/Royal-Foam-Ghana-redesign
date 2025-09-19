# Deployment Guide

## Quick Deploy Options

### Vercel (Recommended)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy automatically

### Netlify
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect GitHub repository
4. Build command: `npm run build`
5. Publish directory: `.next`

## Local Development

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

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed.

## Performance

- ✅ Static Site Generation (SSG)
- ✅ Image Optimization
- ✅ Code Splitting
- ✅ Responsive Design
- ✅ SEO Optimized
