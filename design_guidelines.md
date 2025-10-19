# EdTech Partnership Platform - Design Guidelines

## Design Approach
**Reference-Based Approach**: Modern SaaS/B2B platform inspired by professional service websites like HubSpot, Salesforce partnerships, and LinkedIn - emphasizing trust, credibility, and clear value proposition.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Primary Red: 0 84% 60% (vibrant, professional red for CTAs and accents)
- Deep Navy/Dark Gray: 220 20% 20% (headings and important text)
- Neutral Gray: 220 10% 45% (body text and descriptions)

**Background Colors:**
- Pure White: 0 0% 100% (main backgrounds)
- Light Gray: 220 15% 97% (section separators, subtle backgrounds)
- Card White: 0 0% 100% with subtle shadows

**Accent Colors:**
- Success Green: 142 76% 36% (for stats, success indicators)
- Warning Orange: 25 95% 53% (for highlighting "Most Popular" badges)

### B. Typography

**Font Families:**
- Primary: Inter or DM Sans (modern, clean, professional)
- Headings: Same as primary (weight variation for hierarchy)

**Hierarchy:**
- Hero Heading: text-5xl/text-6xl, font-bold, tracking-tight
- Section Headings: text-3xl/text-4xl, font-bold
- Card Titles: text-xl/text-2xl, font-semibold
- Body Text: text-base/text-lg, font-normal, leading-relaxed
- Small Text/Stats: text-sm, font-medium

### C. Layout System

**Spacing Primitives:** Consistent use of 4, 6, 8, 12, 16, 20, 24, 32 units
- Section Padding: py-16 md:py-20 lg:py-24
- Card Padding: p-6 md:p-8
- Component Gaps: gap-4, gap-6, gap-8, gap-12
- Container: max-w-7xl mx-auto px-4 md:px-6 lg:px-8

**Grid Structures:**
- Stats Bar: 3-column grid (grid-cols-1 md:grid-cols-3)
- Feature Cards: 3-column grid (grid-cols-1 md:grid-cols-3)
- Portfolio Companies: 3-column grid
- Pricing Tiers: 3-column grid with center emphasis
- Testimonials: 2-column grid (grid-cols-1 md:grid-cols-2)

### D. Component Library

**Navigation:**
- Fixed header with white background, subtle shadow
- Logo on left, horizontal menu center-right, Login + CTA button on far right
- Mobile: Hamburger menu, drawer navigation
- Height: h-16 md:h-20

**Hero Section:**
- Center-aligned layout with circular profile image (w-32 h-32 md:w-40 md:h-40)
- Profile image with ring decoration (ring-4 ring-red-500/20)
- Two-button CTA group (solid red primary + outline secondary)
- Stats bar below with three metrics in cards (rounded-lg shadow-sm)
- Background: Clean white with optional subtle gradient overlay
- Vertical spacing: py-20 md:py-28

**Feature Cards (About Founder):**
- White background cards with rounded-lg and shadow-md
- Icon area at top (bg-red-50 rounded-full p-4)
- Title in text-xl font-semibold
- Description in text-gray-600
- Hover: subtle lift (hover:shadow-lg transition-shadow)

**Portfolio Company Cards:**
- White cards with border and rounded-lg
- Company icon/logo area (square or circular)
- Company name as heading
- Short description text
- "Visit Website" link in red with arrow icon
- Consistent aspect ratio across all cards

**Pricing Cards:**
- Three-tier layout with middle tier elevated (scale-105, shadow-xl)
- "Most Popular" badge on Growth tier (orange/amber background)
- Price display: Large ₹ symbol with number in text-4xl
- Feature list with checkmark icons (green checkmarks)
- CTA button at bottom (red for popular, outline for others)
- Card padding: p-8, rounded-xl

**Testimonial Cards:**
- Horizontal layout: circular profile image + quote text
- Quote marks or icon
- Name and title below quote
- Light background or white with border
- Rounded corners (rounded-lg)

**Partner Logo Grid:**
- Simple logo cards in grid layout
- Grayscale logos with hover color effect
- Equal-sized containers for visual consistency
- Grid: 4-5 columns on desktop, 2-3 on mobile

**Contact/CTA Section:**
- Two-column layout: Contact options left, form/action right
- Email, phone icons with details
- Large "Schedule a Meeting" or Typeform integration button
- Background: Light gray or subtle colored background

### E. Visual Elements

**Shadows:**
- Card Default: shadow-md
- Card Hover: shadow-lg
- Elevated Elements: shadow-xl
- Subtle: shadow-sm

**Borders:**
- Default: border border-gray-200
- Dividers: border-t border-gray-100
- Focus States: ring-2 ring-red-500

**Animations:**
- Minimal use - only for micro-interactions
- Button hover: subtle scale or color transition
- Card hover: shadow and slight lift (transform translate-y-1)
- Page transitions: Smooth scrolling behavior

## Images

**Hero Image:**
- Professional circular profile photo (headshot style)
- High-quality, well-lit, professional appearance
- Centered in hero section above the heading
- Size: 160-200px diameter on desktop, 120-140px on mobile
- Ring decoration around image in primary red color

**Company/Portfolio Icons:**
- Clean, modern logos or icon representations for each company
- Square or circular format (64x64px or similar)
- Consistent styling across all portfolio items
- Colorful but professional appearance

**Testimonial Photos:**
- Small circular headshots (48-64px diameter)
- Professional appearance
- Placed to left or top of testimonial text

**Partner Logos:**
- Grayscale treatment by default
- Original colors on hover
- Uniform sizing within grid
- SVG format preferred for scalability

## Accessibility & Responsiveness

- All interactive elements have clear focus states (ring-2 ring-red-500)
- Color contrast ratios meet WCAG AA standards minimum
- Text remains readable at all viewport sizes
- Touch targets minimum 44x44px on mobile
- Semantic HTML structure throughout
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## Special Notes

- Stats counter section uses cards with shadow for visual separation
- Pricing section middle tier should be visually prominent (larger, elevated, different shadow)
- All CTAs use consistent red color (#DC2626 or similar)
- Maintain generous whitespace throughout - don't crowd sections
- Section backgrounds alternate between white and very light gray for visual rhythm
- All external links (Visit Website, social links) should have arrow or external link icons