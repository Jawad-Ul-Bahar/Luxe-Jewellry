# OPAL & STONE

Premium luxury jewelry website featuring exquisite hand-crafted collections with a modern, elegant black and gold aesthetic.

## Features

- **Luxury Design** - Black and gold theme with premium typography and sophisticated aesthetics
- **Responsive Design** - Works seamlessly on all devices
- **Fast Performance** - Built with Vite and optimized with SWC compiler
- **Component-Based** - Modular React components for maintainability
- **Custom Routing** - Simple state-based navigation without external routing libraries
- **Smooth Animations** - CSS-only animations for premium feel (fade-in, slide-up, hover effects)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Create an optimized production build
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── component/         # React components
│   ├── Navbar.jsx    # Navigation bar
│   ├── Hero.jsx      # Hero section
│   ├── Cards.jsx     # Featured products
│   ├── Footer.jsx    # Footer
│   ├── layout/
│   │   └── Home.jsx  # Home page composition
│   └── pages/        # Page components
│       ├── Products.jsx  # Luxury jewelry collection
│       ├── About.jsx     # About LUXE
│       └── Contact.jsx   # Contact form
├── App.jsx           # Root component with routing logic
├── App.css           # Styles (black/gold theme + animations)
├── main.jsx          # Application entry point
└── index.css         # Global styles
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Build for production: `npm run build`

## Design System

### Color Palette
- **Primary Gold**: #d4af37 - Luxury accent color
- **Deep Black**: #1a1a1a - Premium background
- **Off-White**: #f5f5f5 - Light accent for contrast
- **Dark Gray**: #2a2a2a - Secondary background surfaces

### Typography
- **Font Family**: Georgia, Garamond (elegant serif) with system font fallback
- **Premium Feel**: Increased letter-spacing, generous whitespace, elegant proportions

### Animations
- **Fade-In**: Smooth opacity transitions for sections and content
- **Slide-Up**: Elements slide up with fade for premium entrance effects
- **Hover Effects**: Subtle card lift (+8px), gold glow, and image scaling
- **Smooth Transitions**: 0.3-0.4s ease timing for natural motion
- **No Heavy Libraries**: Pure CSS animations for optimal performance

## Technologies Used

- **React 19** - JavaScript library for building user interfaces
- **Vite 7** - Next generation frontend build tool
- **SWC** - Fast JavaScript/TypeScript compiler
- **ESLint** - JavaScript linter for code quality
- **Custom Routing** - Simple state-based routing (no React Router)

## Pages & Features

### Home Page
- Elegant hero section with jewelry tagline
- Featured jewelry pieces carousel
- Call-to-action to explore collection

### Products Page
- Full luxury jewelry collection (6 premium items)
- Product grid with images, descriptions, and prices
- Smooth hover animations on product cards
- High-quality product imagery

### About Page
- LUXE brand story and vision
- Company mission, values, and craftsmanship philosophy
- Founded 2015, luxury jewelry heritage
- Professional layout with elegant card design

### Contact Page
- Professional contact form with validation
- Company contact information (email, phone, address)
- Form submission success feedback
- Responsive two-column layout

## Responsive Breakpoints

- **Desktop (1200px+)**: Full layout with optimal spacing
- **Tablet (768px)**: Adjusted padding and responsive grid
- **Mobile (480px)**: Single column layout, optimized typography

## Deployment

Configured for Netlify deployment:
- Build command: `npm run build`
- Publish directory: `dist/`
- SPA routing support with proper redirects

## Performance Optimizations

- Lightweight CSS-only animations (no animation libraries)
- Fast Vite build with SWC compiler
- Optimized bundle size
- High Lighthouse scores
- Production-ready build

## Portfolio Features

This project demonstrates professional web development practices:
- Clean, maintainable component architecture
- Sophisticated design system implementation
- Professional animation and interaction design
- Responsive design across all breakpoints
- Performance optimization
- Accessibility considerations with good color contrast
- Production-ready code quality

## Future Enhancement Opportunities

Potential additions without architectural changes:
- Product filtering and search
- Shopping cart functionality
- Customer testimonials section
- Jewelry customization feature
- Blog or lookbook section
- Email newsletter signup
- Customer account system
- Order tracking
