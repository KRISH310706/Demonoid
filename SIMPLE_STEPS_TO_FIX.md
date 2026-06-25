# 🔧 Simple Steps to Fix Jerseys Not Showing

## Problem
Your jerseys exist in Firebase but don't show in Sales page.

## Cause
Existing jerseys don't have the new `category` field.

---

## Fix in 3 Simple Steps

### Step 1️⃣: Start App
```bash
npm run dev
```

### Step 2️⃣: Add Category to Jerseys

**Go to Firebase Console:**

1. Open: https://console.firebase.google.com
2. Select: `demonoid-bb478`
3. Click: **Firestore Database**
4. Click: **jerseys** collection
5. Click: First jersey document

**Edit the document:**

6. Click: **Edit** button
7. Click: **Add Field**
8. Enter:
   - Field name: `category`
   - Type: `string`
   - Value: `Player Version`
9. Click: **Save**

**Repeat for ALL your jerseys** ← Important!

---

### Step 3️⃣: Refresh & Test

1. Go back to your app
2. Press: `F5` (refresh)
3. Click: **Sales** in sidebar
4. Select: `Player Version` dropdown
5. **You should see your jerseys now!** ✅

---

## Test the Complete Flow

After jerseys show:

1. ✅ Select a **category** → `Player Version`
2. ✅ Select a **jersey** → Any jersey
3. ✅ Click a **size** → Should turn GOLD
4. ✅ Enter **quantity** → Type `2`
5. ✅ Click **Complete Sale** → Should work!

---

## How It Should Look

### In Firebase (after update):

```
Document: jersey-abc123
┌──────────────────┐
│ jerseyName       │ "Real Madrid Home"
│ category         │ "Player Version"  ← ADDED
│ league           │ "La Liga"
│ season           │ "2024/25"
│ sellingPrice     │ 1500
│ inventory: {     │
│   M: 10,         │
│   L: 12          │
│ }                │
└──────────────────┘
```

### In Sales App (after refresh):

```
Select Category: [Player Version ▼]
                  ↓
Select Jersey: [Real Madrid Home ▼]
               (Other jerseys from Player Version)
                  ↓
Size Grid: [XS] [S] [M] [L] [XL] ...
                  ↓
(Everything works!)
```

---

## Checklist

- [ ] Open Firebase Console
- [ ] Go to demonoid-bb478 project
- [ ] Open jerseys collection
- [ ] For EACH jersey:
  - [ ] Click document
  - [ ] Click Edit
  - [ ] Add field: `category`
  - [ ] Set value: `Player Version` (or `Set` or `Retro Kit`)
  - [ ] Click Save
- [ ] Refresh app (F5)
- [ ] Go to Sales
- [ ] Select category
- [ ] See jerseys appear ✅

---

## What Each Category Means

| Category | Use For |
|----------|---------|
| **Player Version** | Match-authentic player jerseys |
| **Set** | Complete kits (jersey + shorts) |
| **Retro Kit** | Vintage/throwback jerseys |

**For existing jerseys:** Use `Player Version` for most jerseys.

---

## If You Have Questions

See detailed guide: `FIX_JERSEYS_NOT_SHOWING.md`

---

## Summary

✅ **Add `category` field to each jersey in Firebase**  
✅ **Set value to `Player Version` (or appropriate category)**  
✅ **Refresh app**  
✅ **Jerseys now show in Sales!**

**Time needed:** 10-15 minutes (depending on how many jerseys you have)

**That's it!** 🎉
