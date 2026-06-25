# 🔧 DEMONOID - Troubleshooting Guide

## ❌ White Page / Blank Screen

### **Quick Fix:**

1. **Install Dependencies First:**
   ```bash
   npm install
   ```

2. **Configure Firebase (.env file):**
   ```bash
   # Copy the template
   cp .env.example .env
   
   # Then edit .env and add your Firebase config
   ```

3. **Run Dev Server:**
   ```bash
   npm run dev
   ```

4. **Open Browser:**
   ```
   http://localhost:5173
   ```

---

## 🔍 Common Issues

### **Issue 1: White Page**

**Symptoms:**
- Browser shows blank/white page
- Nothing loads

**Causes:**
1. Dependencies not installed
2. Missing .env file
3. Firebase not configured
4. Build errors

**Solutions:**

**A. Check if node_modules exists:**
```bash
# If missing, install:
npm install
```

**B. Check if .env exists:**
```bash
# If missing, create it:
cp .env.example .env

# Then add your Firebase config to .env
```

**C. Check browser console (F12):**
- Look for red errors
- Common errors:
  - "Firebase not initialized" → Add .env config
  - "Module not found" → Run npm install
  - "Cannot read property" → Check imports

---

### **Issue 2: Build Errors**

**Check for errors:**
```bash
npm run build
```

**Common errors:**
- TypeScript errors → Check file imports
- Missing modules → Run npm install
- Syntax errors → Check code

---

### **Issue 3: Firebase Errors**

**Error: "Firebase app not initialized"**

**Solution:**
1. Create `.env` file in project root
2. Add your Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

3. Restart dev server

---

### **Issue 4: Port Already in Use**

**Error: "Port 5173 is already in use"**

**Solution:**
```bash
# Use different port
npm run dev -- --port 3000

# Or kill the process
taskkill /F /IM node.exe
npm run dev
```

---

### **Issue 5: Module Not Found**

**Error: "Cannot find module '@/components/...'"**

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## ✅ Step-by-Step First Run

### **1. Verify Prerequisites**
```bash
node --version  # Should be 18+
npm --version   # Should be 9+
```

### **2. Install Dependencies**
```bash
npm install
```
Wait for it to complete (~2-3 minutes)

### **3. Create .env File**
```bash
cp .env.example .env
```

### **4. Add Firebase Config**

Get from Firebase Console:
1. Go to https://console.firebase.google.com/
2. Select your project
3. Click gear icon → Project settings
4. Scroll to "Your apps" → Web app
5. Copy the config values

Paste into `.env`:
```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456:web:abc123
```

### **5. Start Dev Server**
```bash
npm run dev
```

### **6. Open Browser**
```
http://localhost:5173
```

You should see the **Login Page**!

---

## 🐛 Debugging Steps

### **Check 1: Dependencies Installed?**
```bash
ls node_modules
# Should show many folders
```

### **Check 2: .env File Exists?**
```bash
cat .env
# Should show VITE_FIREBASE_* variables
```

### **Check 3: Build Works?**
```bash
npm run build
# Should complete without errors
```

### **Check 4: Dev Server Starts?**
```bash
npm run dev
# Should show:
# ➜  Local:   http://localhost:5173/
```

### **Check 5: Browser Console**
1. Open browser (Chrome/Edge)
2. Press F12
3. Go to Console tab
4. Look for errors (red text)

---

## 🔥 Quick Test

After starting dev server, you should see:

### **Login Page:**
```
┌─────────────────────────────┐
│   ⭕ DEMONOID                │
│   Make Your Own Rules       │
│                             │
│  ┌────────────────────────┐ │
│  │  Admin Login           │ │
│  │                        │ │
│  │  Email: [input]        │ │
│  │  Password: [input]     │ │
│  │  [Sign In Button]      │ │
│  └────────────────────────┘ │
└─────────────────────────────┘
```

**If you see this → Everything works! ✅**

**If you see white page → Follow fixes above ⬆️**

---

## 📞 Still Having Issues?

### **Check These Files Exist:**
```bash
# Core files
index.html          ✓
package.json        ✓
vite.config.ts      ✓
tsconfig.json       ✓

# Source files
src/main.tsx        ✓
src/App.tsx         ✓
src/index.css       ✓

# Config
.env                ✓ (you need to create this!)
```

### **Verify File Contents:**

**Check package.json has dependencies:**
```bash
cat package.json | grep "react"
# Should show react version
```

**Check .env has Firebase config:**
```bash
cat .env | grep "VITE_FIREBASE"
# Should show 6 variables
```

---

## 🎯 Most Common Fix

**90% of white page issues are:**

1. **Missing dependencies:**
   ```bash
   npm install
   ```

2. **Missing .env file:**
   ```bash
   cp .env.example .env
   # Then add Firebase config
   ```

3. **Not running dev server:**
   ```bash
   npm run dev
   ```

---

## ✅ Success Checklist

Before running:
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created with Firebase config
- [ ] Firebase project created
- [ ] Dev server running (`npm run dev`)
- [ ] Browser opened to http://localhost:5173

---

## 🚀 After Fixing

Once you see the login page:

1. **Create admin user in Firebase Console:**
   - Go to Authentication → Users
   - Click "Add User"
   - Enter email & password

2. **Login:**
   - Use the email/password you created
   - You'll be redirected to Dashboard

3. **Explore:**
   - Dashboard (with stats)
   - All navigation pages
   - Logout and login again

---

**Need more help?** Check:
- README.md
- QUICKSTART.md
- START_HERE.md

---

**DEMONOID** - *Make Your Own Rules* ⚡
