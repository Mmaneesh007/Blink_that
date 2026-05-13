# Blink_that ⚡

<div align="center">

**10-Minute Tech Delivery — Premium Gadgets & Electronics, Instantly.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange?logo=firebase)](https://firebase.google.com/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com/)

[🚀 **Live Demo**](https://blink-that.vercel.app) · [📱 **WhatsApp Support**](https://wa.me/917044436272)

</div>

---

## 📖 About

**Blink_that** is a high-performance, full-stack e-commerce web application built for lightning-fast tech delivery. Designed with premium aesthetics and enterprise-grade architecture, it delivers a seamless shopping experience from landing page to checkout.

### ✨ Key Features

- 🎯 **Stunning Landing Page** — Glassmorphism, floating 3D product animations, gradient typography, and smooth scroll effects.
- 🛒 **Full E-Commerce Storefront** — 29+ curated products across 5 categories with real-time search, filtering, and an interactive cart drawer.
- 📱 **Product Detail Modals** — Rich product pages with specifications, warranty info, and return policies.
- 💬 **WhatsApp Checkout** — One-tap order placement via WhatsApp with pre-formatted order summaries.
- 🔥 **Firebase Cloud Database** — Products stored in Firestore with automatic local fallback for zero-downtime resilience.
- ⚡ **Server-Side Rendering** — Next.js App Router for blazing-fast page loads and SEO optimization.
- 📱 **Fully Responsive** — Pixel-perfect on mobile, tablet, and desktop.

---

## 🏗️ Architecture

```
Blink_that/
├── app/
│   ├── layout.tsx          # Root layout (fonts, meta, FontAwesome CDN)
│   ├── page.tsx            # Landing page (marketing & conversion)
│   ├── globals.css         # Complete design system & animations
│   └── store/
│       └── page.tsx        # E-commerce storefront (products, cart, modals)
├── lib/
│   ├── firebase.js         # Firebase SDK initialization (Firestore + Auth)
│   └── products.js         # Product catalog (29 items with full metadata)
├── public/
│   └── Assets/             # Product images (product1.png - product29.png)
├── _legacy/                # Original vanilla JS codebase (archived)
└── next.config.ts          # Next.js configuration
```

### Data Flow

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Landing     │────▸│   Store      │────▸│  WhatsApp       │
│  Page (/)    │     │  (/store)    │     │  Checkout       │
└─────────────┘     └──────┬───────┘     └─────────────────┘
                           │
                    ┌──────┴───────┐
                    │   Firebase   │
                    │  Firestore   │
                    │  (fallback:  │
                    │  local data) │
                    └──────────────┘
```

---

## 🛠️ Tech Stack

| Layer            | Technology                                     |
| ---------------- | ---------------------------------------------- |
| **Framework**    | Next.js 16 (App Router, SSR)                   |
| **UI Library**   | React 19                                       |
| **Styling**      | Vanilla CSS (Custom Design System)             |
| **Database**     | Firebase Firestore (NoSQL Cloud DB)             |
| **Auth**         | Firebase Authentication (Google Sign-In)        |
| **Icons**        | FontAwesome 6.4                                |
| **Typography**   | Google Fonts (Inter)                           |
| **Deployment**   | Vercel (Edge Network)                          |
| **Checkout**     | WhatsApp Business API                          |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Mmaneesh007/Blink_that.git
cd Blink_that

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Environment Setup

The Firebase configuration is pre-configured in `lib/firebase.js`. To use your own Firebase project:

1. Create a project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Update the config in `lib/firebase.js`

---

## 📸 Screenshots

### Landing Page
- Hero section with floating 3D product animations
- Social proof metrics banner
- Bento-style feature grid

### Store
- Responsive product grid with discount badges
- Category filtering and real-time search
- Slide-over cart drawer with WhatsApp checkout

---

## 📬 Contact

- **Email**: maneeshsau2002@gmail.com
- **Phone**: +91-7044436272
- **WhatsApp**: [Chat with us](https://wa.me/917044436272)

---

<div align="center">

**Built with ❤️ by Maneesh**

© 2026 Blink_that. All rights reserved.

</div>
