# DEMONOID - Football Jersey Store Management System

**Make Your Own Rules**

A premium, production-ready football jersey inventory, sales, profit tracking, and analytics dashboard.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Shadcn UI
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Charts:** Recharts
- **Deployment:** Vercel

## Features

- 🔐 Admin Authentication
- 📊 Real-time Analytics Dashboard
- 👕 Jersey Management (Size-based Inventory)
- 💰 Sales & Profit Tracking
- 📈 Advanced Charts & Reports
- 🔔 Smart Stock Alerts
- 📦 Restock Module
- 🎨 Premium Dark Theme UI

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase account

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd demonoid
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

4. Add your Firebase configuration to `.env`

5. Run development server
```bash
npm run dev
```

### Firebase Setup

1. Create a new Firebase project at https://console.firebase.google.com
2. Enable Authentication (Email/Password)
3. Create Firestore Database
4. Enable Firebase Storage
5. Copy your Firebase config to `.env`

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Project Structure

```
demonoid/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── lib/            # Utilities & Firebase config
│   ├── hooks/          # Custom React hooks
│   ├── types/          # TypeScript types
│   └── App.tsx         # Main app component
├── public/             # Static assets
└── ...config files
```

## License

All rights reserved.
