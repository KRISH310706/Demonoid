# DEMONOID - Quick Start Guide

Get your DEMONOID Football Jersey Store up and running in **10 minutes**!

## Prerequisites

- [Node.js 18+](https://nodejs.org/) installed
- [Git](https://git-scm.com/) installed
- A [Firebase account](https://firebase.google.com/) (free)
- A [Vercel account](https://vercel.com/) (free)

## 5-Step Setup

### Step 1: Install Dependencies (1 minute)

```bash
npm install
```

### Step 2: Firebase Setup (3 minutes)

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add Project"
   - Name it "demonoid"
   - Click through the setup

2. **Enable Authentication**
   - Go to Authentication → Get Started
   - Enable "Email/Password"
   - Add a user (your admin email + password)

3. **Create Firestore Database**
   - Go to Firestore Database → Create Database
   - Select "Production mode"
   - Choose your region

4. **Enable Storage**
   - Go to Storage → Get Started
   - Use production mode

5. **Get Your Config**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps"
   - Click the web icon (</>)
   - Copy your config

### Step 3: Configure Environment (1 minute)

1. **Copy the template**
```bash
cp .env.example .env
```

2. **Edit `.env` file** and paste your Firebase config:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Step 4: Set Firebase Rules (2 minutes)

**Firestore Rules** (Firestore → Rules):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Storage Rules** (Storage → Rules):
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Click "Publish" for both.

### Step 5: Run the App (1 minute)

```bash
npm run dev
```

Open http://localhost:5173 🎉

**Login with your Firebase admin credentials!**

## What's Working Right Now

✅ **Authentication**
- Admin login
- Password reset
- Protected routes

✅ **Layout**
- Premium dark theme
- Responsive sidebar
- Dashboard layout

✅ **Navigation**
- All route structure
- Page templates ready

## What's Coming Next

The following pages are templated and ready for development:

🚧 **Phase 3: Dashboard** - Real-time stats & charts
🚧 **Phase 4: Jersey Management** - Full CRUD operations
🚧 **Phase 5: Sales Module** - Quick sales interface
🚧 **Phase 6: Analytics** - Advanced insights
🚧 **Phase 7: Additional Features** - Reports, restock, settings

## Common Issues

### Issue: "Firebase not configured"
**Fix:** Check your `.env` file has all variables set correctly.

### Issue: Can't login
**Fix:** 
1. Make sure you created a user in Firebase Console
2. Check Firebase → Authentication → Users
3. Verify email/password are correct

### Issue: "Module not found"
**Fix:** Run `npm install` again.

### Issue: Port 5173 already in use
**Fix:** Kill the process or use a different port:
```bash
npm run dev -- --port 3000
```

## Deploy to Vercel (Optional)

### One-Command Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Follow the prompts. Add your Firebase env variables in Vercel dashboard.

## Project Commands

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Create production build
npm run preview      # Preview production build

# Code Quality
npm run lint         # Check for errors
```

## Folder Structure (Simplified)

```
demonoid/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components (routes)
│   ├── contexts/       # React contexts (Auth)
│   ├── lib/            # Firebase config & utilities
│   └── types/          # TypeScript types
├── .env                # Your Firebase config (create this!)
└── package.json        # Dependencies
```

## Next Steps

1. **Explore the App**: Navigate through all pages
2. **Customize Branding**: Update colors in `tailwind.config.js`
3. **Read Documentation**:
   - `ARCHITECTURE.md` - How it's built
   - `FIRESTORE_SCHEMA.md` - Database structure
   - `DEPLOYMENT.md` - Full deployment guide
4. **Start Phase 2**: Begin building features!

## Need Help?

- **Firebase Docs**: https://firebase.google.com/docs
- **Vite Docs**: https://vitejs.dev/
- **Tailwind Docs**: https://tailwindcss.com/
- **React Router Docs**: https://reactrouter.com/

## Testing Login

**Default Test Credentials:**
- Email: Whatever you set in Firebase Console
- Password: Whatever you set

If you forgot, go to Firebase Console → Authentication → Users → Add User

---

## Summary

You now have:
✅ A production-ready project structure
✅ Complete authentication system
✅ Premium dark UI with DEMONOID branding
✅ Protected routing
✅ Firebase integration
✅ Ready for feature development

**Time to build Phase 2!** 🚀

---

**DEMONOID** - *Make Your Own Rules*
