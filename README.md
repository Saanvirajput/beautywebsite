# BEAUTY — Premium Leisure Care

A premium, futurism-inspired leisure care brand for the Gen Z spirit. This platform blends high-gloss "Black Chrome" aesthetics with high-performance skincare rituals.

## 🥤 The Aesthetic: Diet Coke "Black Chrome"
The visual identity is modeled after the iconic Diet Coke can refined with a professional, darker "Gunmetal" silver polish.
- **Shiny Metallic Silver**: High-gloss, reflective gradients that simulate polished metal.
- **Bold Red Typography**: High-impact Coke Red (#73222a) for a striking, authoritative feel.
- **Liquid Quadrilateral UI**: Custom fluid shapes that bridge the gap between science and art.

## 🚀 Key Features
- **AI Beauty Assistant**: A personal ritual guide with a premium dark theme.
- **XOXO Bundles**: Curated skincare sets (e.g., The Midnight Bloom, Chrome Glow).
- **The Philosophy of CARE**: A dedicated section exploring our brand's manifesto.
- **Admin Dashboard**: Internal tooling for managing orders and inventory (located in `/beauty-admin`).
- **Ritual Quizzes**: Personalized logic to find your perfect care routine.

## 🛠 Tech Stack
- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS with custom Liquid Silver utilities.
- **Animations**: Framer Motion for smooth, high-end transitions.
- **Icons**: Lucide React.
- **Database**: MongoDB Atlas with Mongoose.
- **State Management**: React Context API for Cart, Wishlist, and Auth.

## 🔒 Security & Privacy
This repository is configured with security first:
- **Environment Isolation**: Sensitive credentials (MongoDB URIs, JWT Secrets) are handled via environment variables and are **not** committed to the repository.
- **Git Guardian**: `.gitignore` is strictly enforced to protect local `.env` files.
- **Private Access**: This project is intended to be used in a **Private** repository to protect the intellectual property and unique design tokens.

## 📦 Setup & Development

### 1. Prerequisites
- Node.js 18.x or higher
- MongoDB Atlas account (or local MongoDB instance)

### 2. Environment Configuration
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Locally
```bash
npm run dev
```

### 5. Admin Panel
The admin dashboard is a separate Next.js app located in `/beauty-admin`. To run it:
```bash
cd beauty-admin
npm install
npm run dev
```

---
*Created with intention. Curated for the futuristic standard.*
