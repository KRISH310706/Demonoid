# DEMONOID - Deployment Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase account
- Vercel account
- Git repository (GitHub, GitLab, or Bitbucket)

## Step 1: Firebase Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `demonoid-jersey-store`
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 1.2 Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable **Email/Password** sign-in method
4. Click "Save"

### 1.3 Create Admin User

1. Go to **Authentication** > **Users**
2. Click "Add User"
3. Enter email: `admin@demonoid.com` (or your email)
4. Enter password (remember this!)
5. Click "Add User"

### 1.4 Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create Database"
3. Select **Production mode**
4. Choose location closest to your users
5. Click "Enable"

### 1.5 Set Firestore Security Rules

1. Go to **Firestore Database** > **Rules**
2. Replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;
    }

    match /jerseys/{jerseyId} {
      allow read, write: if isAuthenticated();
    }

    match /sales/{saleId} {
      allow read, write: if isAuthenticated();
    }

    match /restocks/{restockId} {
      allow read, write: if isAuthenticated();
    }

    match /settings/{settingId} {
      allow read, write: if isAuthenticated();
    }
  }
}
```

3. Click "Publish"

### 1.6 Enable Firebase Storage

1. Go to **Storage**
2. Click "Get Started"
3. Select **Production mode**
4. Choose same location as Firestore
5. Click "Done"

### 1.7 Set Storage Security Rules

1. Go to **Storage** > **Rules**
2. Replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /jerseys/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    match /settings/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click "Publish"

### 1.8 Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click **Web** icon (</>)
4. Register app with nickname: "DEMONOID"
5. Copy the `firebaseConfig` object

## Step 2: Local Development Setup

### 2.1 Clone Repository

```bash
git clone <your-repo-url>
cd demonoid
```

### 2.2 Install Dependencies

```bash
npm install
```

### 2.3 Configure Environment Variables

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

2. Edit `.env` and add your Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 2.4 Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app!

### 2.5 Test Login

- Email: `admin@demonoid.com` (or what you set)
- Password: (your password)

## Step 3: Vercel Deployment

### 3.1 Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 3.2 Deploy via Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Configure project:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.3 Add Environment Variables in Vercel

1. In project settings, go to **Environment Variables**
2. Add each variable from your `.env`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

3. Set environment: **Production**, **Preview**, and **Development**

### 3.4 Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Visit your deployed URL!

### 3.5 Configure Custom Domain (Optional)

1. Go to **Settings** > **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions

## Step 4: Post-Deployment

### 4.1 Update Firebase Authorized Domains

1. Go to **Firebase Console** > **Authentication** > **Settings**
2. Under "Authorized domains", add your Vercel domain:
   - `your-app.vercel.app`
   - Your custom domain (if any)

### 4.2 Test Production App

1. Visit your Vercel URL
2. Test login
3. Try creating a jersey
4. Make a test sale
5. Check analytics

### 4.3 Monitor Performance

**Firebase Console:**
- Check Authentication logs
- Monitor Firestore usage
- Review Storage usage

**Vercel Dashboard:**
- Check deployment logs
- Monitor analytics
- Review performance metrics

## Step 5: Continuous Deployment

### Automatic Deployments

Every push to your main branch will automatically deploy to Vercel:

```bash
git add .
git commit -m "Update features"
git push origin main
```

### Preview Deployments

Every pull request gets a preview deployment:

1. Create a new branch
2. Make changes
3. Push and create PR
4. Vercel creates preview URL

## Troubleshooting

### Build Errors

**Issue**: `Module not found`
```bash
npm install
npm run build
```

**Issue**: TypeScript errors
```bash
npm run lint
```

### Firebase Connection Errors

**Issue**: "Firebase not configured"
- Check `.env` variables
- Verify Vercel environment variables
- Ensure all keys are correct

**Issue**: "Permission denied"
- Check Firestore security rules
- Verify user is authenticated
- Check Storage rules

### Deployment Failures

**Issue**: Vercel build fails
- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`
- Test build locally: `npm run build`

### Authentication Issues

**Issue**: Can't login
- Verify email/password in Firebase Console
- Check Firebase authorized domains
- Clear browser cache

## Maintenance

### Regular Updates

```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Backup Strategy

1. **Firestore**: Enable daily backups in Firebase Console
2. **Storage**: Regularly backup images
3. **Code**: Keep Git repository updated

### Monitoring

- Set up Firebase usage alerts
- Monitor Vercel analytics
- Check error logs weekly

## Cost Estimation

### Firebase Free Tier Limits
- **Authentication**: 50,000 MAU
- **Firestore**: 50,000 reads, 20,000 writes, 20,000 deletes per day
- **Storage**: 5 GB

### Vercel Free Tier Limits
- **Bandwidth**: 100 GB
- **Builds**: 6,000 minutes
- **Deployments**: Unlimited

**Expected Monthly Cost: $0** (within free tiers for small store)

## Support

For issues:
1. Check [Firebase Documentation](https://firebase.google.com/docs)
2. Check [Vercel Documentation](https://vercel.com/docs)
3. Review deployment logs
4. Contact support if needed

## Next Steps

1. **Customize Branding**: Update logo and colors
2. **Add Initial Data**: Create jersey entries
3. **Train Users**: Create user documentation
4. **Monitor Usage**: Track Firebase and Vercel metrics
5. **Iterate**: Collect feedback and improve

---

🎉 **Congratulations!** Your DEMONOID store is now live!
