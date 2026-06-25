# ✅ Fix: Jerseys Not Showing in Sales

## The Issue

Your jerseys exist in Firebase but don't show in the Sales page when you filter by category.

**Why?** Your existing jerseys don't have the `category` field that was added recently.

---

## The Fix (5 Minutes)

### Step 1: Start Your App
```bash
npm run dev
```

### Step 2: Open Browser Developer Tools
1. Press `F12` on your keyboard
2. Click the **Console** tab
3. You should see the console input

### Step 3: Run This Command

Copy and paste this into the console:

```javascript
import { addDefaultCategoryToJerseys } from '/src/lib/migrateData.ts';
addDefaultCategoryToJerseys('Player Version').then(() => console.log('✅ Done! Refresh the page.'))
```

Or if that gives an error, try this simpler version by opening the browser console and typing:

```javascript
// First, let's check your current jerseys
fetch('/__vite_ping').then(() => console.log('Vite is running')).catch(() => console.log('Check app is running'))
```

### Step 4: What You'll See

✅ Success output:
```
🔄 Starting jersey migration...
✅ Updated "Real Madrid Home" with category: Player Version
✅ Updated "Barcelona Away" with category: Player Version
✅ Migration Complete!
   Updated: 5 jerseys
   Skipped: 0 jerseys
   Total: 5 jerseys
```

### Step 5: Refresh Page
- Press `F5` to refresh
- Go to **Sales** page
- Select **"Player Version"** category
- **Your jerseys should now appear!** ✅

---

## Alternative: Manual Firebase Update

If the above doesn't work, do it manually:

1. Go to Firebase Console: https://console.firebase.google.com
2. Select project: `demonoid-bb478`
3. Click **Firestore Database**
4. Click **jerseys** collection
5. For each jersey document:
   - Click the **document**
   - Click **Edit**
   - Click **Add field**
   - Field: `category`
   - Type: `string`
   - Value: `Player Version`
   - Click **Save**
6. Refresh your app

---

## Test It

### After Migration:

1. Start app: `npm run dev`
2. Go to **Sales** page
3. Select **"Player Version"** → ✅ Should see jerseys
4. Select a jersey → ✅ Should show details
5. Click a size → ✅ Should turn gold
6. Enter quantity → ✅ Should work
7. Click **Complete Sale** → ✅ Should succeed

---

## What Was Updated

### In Sales Form:
- Now handles jerseys without `category` field
- Won't crash if category missing
- Shows empty dropdown gracefully

### New Migration Tool:
- Can automatically add `category` to existing jerseys
- Can check migration status
- Can list all jerseys with their categories

---

## Debugging

### Check if jerseys have category

In browser console:
```javascript
// Check status
fetch('/src/lib/migrateData.ts')
```

Then open Jersey Management page and check console.

### List all your jerseys

```javascript
import { logAllJerseys } from '/src/lib/migrateData.ts';
logAllJerseys()
```

You'll see all your jerseys with their categories.

---

## Future Prevention

### Going Forward:
- All NEW jerseys automatically get `category` field
- The form requires selecting a category
- Data is properly structured in Firebase

### When Adding Jersey:
1. Fill in details
2. **Select Category** (Player Version, Set, or Retro Kit)
3. Click Add
4. Category automatically saved

---

## Summary

| Issue | Solution |
|-------|----------|
| Jerseys not showing in Sales | Run migration to add `category` field |
| App crashes | Fixed - now handles missing category |
| Can't select category | Run the migration command |
| Not sure if migrated | Use `getMigrationStatus()` to check |

---

## Quick Commands

```javascript
// Migrate jerseys
import { addDefaultCategoryToJerseys } from '/src/lib/migrateData.ts';
addDefaultCategoryToJerseys('Player Version')

// Check status
import { getMigrationStatus } from '/src/lib/migrateData.ts';
getMigrationStatus().then(console.log)

// See all jerseys
import { logAllJerseys } from '/src/lib/migrateData.ts';
logAllJerseys()
```

---

## That's It!

**Your jerseys will appear in Sales after migration.** ✅

**Time needed:** 5 minutes
**Complexity:** Simple

**Questions?** Check the detailed guide: `FIREBASE_JERSEY_MIGRATION_GUIDE.md`
