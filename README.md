# InkTouched - Handcrafted Personalized Gifts

A high-fidelity boutique e-commerce platform for artisan-crafted personalized gifts. Built with React, TypeScript, and Tailwind CSS, featuring a minimalist, organic aesthetic with warm earth tones.

## 🎨 Design Philosophy

InkTouched embodies an **artisanal, premium, and emotional** aesthetic rather than mass-market e-commerce:

- **Minimalist & Organic**: Clean layouts, generous white space, subtle organic details
- **Warm Earth Tones**: Off-white (cream, ivory), clay (terracotta, warm beige), soft wood (natural oak, walnut)
- **Premium Typography**: Cormorant Garamond (headings), Lora (body), Italiana (script accents)
- **Emotional Connection**: Storytelling, personal touches, authentic imagery

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ or Bun

### Installation

```bash
# Install dependencies
npm install
# or
bun install
```

### Development

```bash
# Start development server
npm run dev
# or
bun run dev
```

The app will run on `http://localhost:5173`

### Build

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Cormorant Garamond, Lora, Italiana, Inter)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Navbar.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   └── ProductCard.tsx # Product card component
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── Shop.tsx        # Product catalog
│   ├── About.tsx       # About page
│   ├── Gallery.tsx     # Portfolio gallery
│   ├── CustomOrders.tsx # Custom order form
│   └── Contact.tsx     # Contact page
├── assets/             # Images and static assets
├── index.css           # Global styles & design system
└── App.tsx             # Root component

## 🎨 Design System

The design system is defined in `src/index.css` with custom CSS variables:

- **Colors**: Organic earth tones (clay, wood, cream)
- **Typography**: Premium serif and script fonts
- **Shadows**: Soft, natural depth
- **Animations**: Smooth, organic transitions
- **Spacing**: Generous breathing room

## 📱 Mobile Responsive

Fully responsive design optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🌟 Key Features

- Boutique storytelling homepage
- Curated product collections
- Custom order system
- Portfolio gallery
- Contact integration (WhatsApp, Email, Instagram)
- Smooth animations and transitions
- Premium UI/UX design

## 📄 License

Private project for InkTouched Sri Lanka

## 💫 Credits

Designed and developed with love for artisan craftsmanship
