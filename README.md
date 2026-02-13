# 🖕 MAINSNOTFLY(mainsnotfly.vercel.app)

**Infinite Luxury Flipbook Lookbook**

A digital fashion magazine experience where Vogue meets Pinterest. An infinitely scrollable fashion lookbook with realistic page-turning physics, visual search shopping, and algorithmic recommendations.

**Created by Moyosore Joseph Jobi**

---

## 🎯 Vision

MAINSNOTFLY reimagines how Gen Z discovers and shops fashion. Instead of endless scrolling, users flip through a digital magazine—holding their phones horizontally like a real book. Every page is a curated fashion moment. Every look is shoppable.

---

## ✨ Features

### Core Experience
- **Infinite Page Flip** — Realistic 3D page-turning animation with paper physics
- **Starting at Page 220,304** — Pages extend infinitely in both directions (forward to +∞, backward through 0 to -∞)
- **Deterministic Randomization** — Each user sees a unique but consistent arrangement of your 6,000 images
- **Forced Landscape on Mobile** — Users must rotate their phone horizontally, creating a unique "mini-book" experience

### Discovery
- **Visual Search (Shop Similar)** — Google Lens-style search to find similar items across all price points
- **Price Tier Filtering** — From thrift ($0-50) to luxury ($1000+)
- **Color & Size Filters** — Find exactly what you're looking for

### Personalization
- **Save Favorites** — Heart any look to save it to your collection
- **Collections** — Organize saved looks into custom collections
- **Algorithmic Recommendations** — The more you interact, the more personalized your pages become

### Details
- **Emoji Cursor** — 🖕 middle finger cursor throughout
- **Tracking Eyes** — Logo eyes follow your mouse
- **Animated Tab** — Browser tab title animates
- **Your Credit** — "Created by Moyosore Joseph Jobi" in footer

---

## 🏗️ Technical Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                          FRONTEND                                    │
│  Next.js 14 (App Router) + React + TypeScript + Tailwind CSS        │
│  Framer Motion for page flip animation                               │
│  Zustand for state management                                        │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          API LAYER                                   │
│  /api/images — Fetch page images                                     │
│  /api/search — Visual search & shopping                              │
│  /api/favorites — Save/retrieve favorites                            │
│  /api/recommendations — Personalized content                         │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          DATABASE                                    │
│  PostgreSQL (via Supabase/Neon)                                      │
│  Prisma ORM                                                          │
│  Tables: Users, Images, Favorites, Interactions, ShoppingLinks       │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       EXTERNAL SERVICES                              │
│  CDN (Cloudinary/Imgix) — Image optimization                         │
│  Visual Search API — Item detection                                  │
│  Affiliate APIs — Shopping links                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
mainsnotfly-app/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout with fonts & metadata
│   ├── page.tsx                  # Home page (main experience)
│   ├── favorites/                # Favorites page
│   ├── api/                      # API routes
│   │   ├── images/               # Image fetching
│   │   ├── search/               # Visual search
│   │   ├── favorites/            # Favorites CRUD
│   │   └── recommendations/      # Algorithm
│   └── (auth)/                   # Authentication pages
│       ├── login/
│       └── register/
│
├── components/                   # React components
│   ├── book/                     # The magazine/flipbook
│   │   └── Book.tsx              # Main book component with flip
│   ├── search/                   # Visual search
│   │   └── SearchPanel.tsx       # Shop similar panel
│   ├── auth/                     # Authentication
│   └── ui/                       # Reusable UI components
│
├── lib/                          # Core utilities
│   ├── store.ts                  # Zustand stores
│   ├── prisma.ts                 # Database client
│   └── utils.ts                  # Helper functions
│
├── hooks/                        # Custom React hooks
├── types/                        # TypeScript types
│   └── index.ts
│
├── styles/                       # Global styles
│   └── globals.css               # Tailwind + custom CSS
│
├── prisma/                       # Database
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data
│
├── public/                       # Static assets
│   ├── images/                   # Your 6,000 images go here
│   └── fonts/
│
├── tailwind.config.ts            # Tailwind configuration
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
└── .env.example                  # Environment variables template
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (or Supabase/Neon account)
- Your 6,000 fashion images

### 1. Clone & Install

```bash
cd mainsnotfly-app
npm install
```

### 2. Set Up Environment

```bash
cp .env.example .env.local
# Edit .env.local with your values
```

### 3. Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Seed with sample data
npm run db:seed
```

### 4. Add Your Images

Place your 6,000 images in the `public/images/` folder, numbered sequentially:
```
public/images/
├── 1.jpg
├── 2.jpg
├── 3.jpg
...
└── 6000.jpg
```

Then update the `getImageURL` function in `components/book/Book.tsx` to point to your images:

```typescript
function getImageURL(pageNumber: number, userSeed: number): string {
  const imageIndex = getImageIndexForPage(pageNumber, userSeed, 6000);
  return `/images/${imageIndex + 1}.jpg`;
}
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎨 Customization

### Change Starting Page
Edit `lib/store.ts`:
```typescript
currentPage: 220304, // Change this number
```

### Modify Categories
Edit `types/index.ts` and the corresponding arrays in `lib/store.ts`

### Adjust Page Flip Speed
Edit `components/book/Book.tsx`:
```typescript
const CONFIG = {
  FLIP_DURATION: 800, // milliseconds
};
```

### Change the Cursor
Edit `styles/globals.css` — replace the emoji in the cursor URL

---

## 📱 Mobile Experience

MAINSNOTFLY is designed for **landscape orientation on mobile**. When users open the site on their phone in portrait mode, they see a prompt to rotate their device. This creates the signature "mini-book" experience.

---

## 🛒 Shopping Integration

The visual search ("Shop Similar") feature is designed to connect to affiliate APIs:

### Supported Integrations
- **ShopStyle API** — Fashion product search
- **Rakuten Advertising** — Affiliate product feeds
- **Google Vision AI** — Item detection
- **AWS Rekognition** — Fashion attribute extraction

### Price Tiers
- **Thrift** ($0-50): Depop, Grailed, Poshmark
- **Budget** ($50-150): ASOS, Zara, H&M
- **Mid-Range** ($150-400): COS, Reiss, & Other Stories
- **Premium** ($400-1000): Net-a-Porter, SSENSE
- **Luxury** ($1000+): Mytheresa, Bergdorf Goodman

---

## 🔮 Roadmap

### Phase 1 (Current)
- [x] Realistic page flip animation
- [x] Infinite page system
- [x] User-specific deterministic randomization
- [x] Save favorites
- [x] Visual search UI

### Phase 2
- [ ] User authentication
- [ ] Actual visual search API integration
- [ ] Real affiliate shopping links
- [ ] Algorithm-based recommendations

### Phase 3
- [ ] Social features (share looks)
- [ ] Brand partnerships
- [ ] Native mobile apps
- [ ] Creator tools (upload looks)

---

## 📄 License

This project is proprietary. All rights reserved by Moyosore Joseph Jobi.

---

## 🙏 Acknowledgments

- Fashion imagery sourced ethically from licensed providers
- Built with Next.js, Tailwind CSS, Framer Motion, and Zustand
- Inspired by the tactile joy of flipping through a real magazine

---

**MAINSNOTFLY** — *Where every page is a look, and every look is a moment.*
