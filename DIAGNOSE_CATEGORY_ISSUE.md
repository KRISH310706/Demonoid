# 🔍 Diagnose: Why Jerseys Not Showing

Since category field already exists, let's find out what's wrong.

---

## Quick Diagnosis (2 minutes)

### Step 1: Start App
```bash
npm run dev
```

### Step 2: Open Console
1. Press `F12`
2. Click **Console** tab

### Step 3: Run Diagnostic Command

Copy and paste this:

```javascript
// View ALL your jerseys and their categories
(async () => {
  const { diagnoseJerseyData } = await import('/src/lib/diagnostics.ts');
  await diagnoseJerseyData();
})()
```

Press Enter and look at the output.

---

## What to Look For

### Good Output (All jerseys have category):
```
📊 Total Jerseys: 3

1. Real Madrid Home
   ID: abc123
   Category: "Player Version" ✅
   League: La Liga
   Season: 2024/25
   Stock: 45
---

2. Barcelona Away
   ID: def456
   Category: "Player Version" ✅
   League: La Liga
   Season: 2024/25
   Stock: 32
---

📈 Category Summary:
====================
Player Version: 3 jerseys
  - Real Madrid Home, Barcelona Away, ...
```

**If this looks good → Go to Step 4**

### Bad Output (Empty or Invalid Categories):
```
1. Real Madrid Home
   ID: abc123
   Category: "" ❌ (EMPTY!)
   League: La Liga
   ...

⚠️  1 jerseys with EMPTY category:
   - Real Madrid Home (abc123)
```

**If this is the issue → See "Fix Empty Categories" below**

---

## Step 4: If All Categories Exist

If output shows all jerseys have proper categories but still not showing in Sales:

Run this to check what the app sees:

```javascript
// Check if app is filtering correctly
(async () => {
  const { checkInvalidCategories } = await import('/src/lib/diagnostics.ts');
  await checkInvalidCategories();
})()
```

Should output:
```
✅ All jerseys have valid categories!
```

---

## Fix: Empty Categories

If you see `Category: "" ❌`, the category is empty. Fix it:

### Option A: Firebase Console

1. Go to https://console.firebase.google.com
2. Select: `demonoid-bb478`
3. Firestore → jerseys
4. Click each jersey with empty category
5. Edit the `category` field
6. Set value: `"Player Version"` (or `"Set"` or `"Retro Kit"`)
7. Click Save

### Option B: Fix in App

Create a file `fix-categories.ts` in `/src/lib/`:

```typescript
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore'
import { db } from './firebase'

export async function fixEmptyCategories(defaultCategory = 'Player Version') {
  const jerseysRef = collection(db, 'jerseys')
  const snapshot = await getDocs(jerseysRef)
  
  let fixed = 0
  for (const docSnapshot of snapshot.docs) {
    const data = docSnapshot.data()
    if (!data.category || data.category === '') {
      await updateDoc(doc(db, 'jerseys', docSnapshot.id), {
        category: defaultCategory
      })
      console.log(`✅ Fixed: ${data.jerseyName}`)
      fixed++
    }
  }
  
  console.log(`✅ Fixed ${fixed} jerseys`)
  return fixed
}
```

Then run in console:
```javascript
(async () => {
  const { fixEmptyCategories } = await import('/src/lib/fix-categories.ts');
  await fixEmptyCategories('Player Version');
})()
```

---

## Check What's in Firebase

### See ALL jerseys with full details:

```javascript
(async () => {
  const { compareAppVsFirebase } = await import('/src/lib/diagnostics.ts');
  await compareAppVsFirebase();
})()
```

This shows a table with:
- Jersey name
- Category value
- League
- Stock status

---

## Possible Issues & Fixes

| Issue | What to Check | Fix |
|-------|---------------|-----|
| Category is empty `""` | Run diagnostic | Fill in category value |
| Category has typo | Check output | Must be exactly: `"Player Version"`, `"Set"`, or `"Retro Kit"` |
| Category is NULL | Check output | Set to valid value |
| Category has spaces | Check output | Remove extra spaces |
| Only 1 category type in Firebase | Check diagnostic | Add more jerseys with different categories |

---

## Complete Diagnostic Flow

```javascript
// 1. See all jerseys
(async () => {
  const { diagnoseJerseyData } = await import('/src/lib/diagnostics.ts');
  await diagnoseJerseyData();
})()

// 2. Check for problems
(async () => {
  const { checkInvalidCategories } = await import('/src/lib/diagnostics.ts');
  await checkInvalidCategories();
})()

// 3. See as a table
(async () => {
  const { compareAppVsFirebase } = await import('/src/lib/diagnostics.ts');
  await compareAppVsFirebase();
})()
```

Run all three commands and screenshot the output.

---

## After Fixing

1. Refresh page (F5)
2. Go to Sales
3. Click category dropdown
4. Select "Player Version" 
5. **Jerseys should appear!** ✅

---

## Commands Quick Reference

| Command | Purpose |
|---------|---------|
| `diagnoseJerseyData()` | See all jerseys and their categories |
| `checkInvalidCategories()` | Find empty or invalid categories |
| `compareAppVsFirebase()` | See data as table |
| `fixEmptyCategories()` | Auto-fix empty categories |

---

## Common Issues

### "I see empty categories"
→ See "Fix: Empty Categories" section above

### "Categories have typos"
→ Check exact spelling: `"Player Version"`, `"Set"`, `"Retro Kit"`

### "Only seeing one category type"
→ Normal - you probably only added jerseys to one category

### "Still not showing after fix"
→ Refresh page (F5) and check Sales again

---

## Need Help?

Run diagnostic commands in this order:

1. `diagnoseJerseyData()` - See what's in Firebase
2. `checkInvalidCategories()` - Find problems
3. `compareAppVsFirebase()` - See data format

Share output if still having issues.

---

**Once diagnosis is done, let me know what you see!** 🔍
