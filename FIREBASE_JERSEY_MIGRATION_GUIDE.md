# 🔄 Firebase Jersey Migration Guide

## Problem

You added a `category` field to jerseys, but your existing jerseys in Firebase don't have this field yet. That's why they're not showing in the Sales page when you filter by category.

---

## Solution: Quick Migration

### Option 1: Automatic Migration (Recommended)

This will automatically add the `category` field to all your existing jerseys.

#### Step 1: Open Browser Console
1. Go to your app: `http://localhost:5173`
2. Press `F12` to open Developer Tools
3. Click **Console** tab

#### Step 2: Run Migration Command
Copy and paste this in the console:

```javascript
import('./src/lib/migrateData.ts').then(m => m.addDefaultCategoryToJerseys('Player Version'))
```

**Or if that doesn't work, try:**

```javascript
// First check status
import('./src/lib/migrateData.ts').then(m => m.getMigrationStatus()).then(console.log)

// Then migrate
import('./src/lib/migrateData.ts').then(m => m.addDefaultCategoryToJerseys('Player Version'))
```

#### Step 3: Wait for Completion
You'll see output like:
```
🔄 Starting jersey migration...
✅ Updated "Real Madrid Home" with category: Player Version
✅ Updated "Barcelona Away" with category: Player Version
...
✅ Migration Complete!
   Updated: 5 jerseys
   Skipped: 0 jerseys
   Total: 5 jerseys
```

#### Step 4: Refresh Page
- Press `F5` to refresh
- Go to Sales page
- Select "Player Version" category
- **Your jerseys should now appear!** ✅

---

## Option 2: Manual Migration (Firebase Console)

If the automatic method doesn't work:

1. **Go to Firebase Console:**
   - Open: https://console.firebase.google.com
   - Select your project: `demonoid-bb478`

2. **Navigate to Firestore:**
   - Click **Firestore Database**
   - Click **Collections**
   - Click **jerseys**

3. **For Each Jersey Document:**
   - Click the document
   - Click **Edit**
   - Click **Add Field**
   - Field name: `category`
   - Type: `string`
   - Value: `Player Version` (or `Set` or `Retro Kit`)
   - Click **Save**

4. **Repeat for all jerseys**

5. **Refresh your app** - Jerseys should now show!

---

## Debugging

### Check Migration Status

In browser console:
```javascript
import('./src/lib/migrateData.ts').then(m => m.getMigrationStatus()).then(console.log)
```

You'll see:
```
{
  withCategory: 5,
  withoutCategory: 0,
  total: 5,
  percentMigrated: "100.0"
}
```

### View All Jerseys

See all your jerseys and their categories:
```javascript
import('./src/lib/migrateData.ts').then(m => m.logAllJerseys())
```

Output:
```
📋 All Jerseys in Database:
================================
1. Real Madrid Home
   ID: abc123
   Category: Player Version
   League: La Liga
   Season: 2024/25
---
2. Barcelona Away
   ID: def456
   Category: Player Version
   League: La Liga
   Season: 2024/25
---
```

---

## What the Migration Does

### Before Migration:
```javascript
{
  jerseyName: "Real Madrid Home",
  league: "La Liga",
  season: "2024/25",
  sellingPrice: 1500,
  // ❌ NO CATEGORY FIELD
}
```

### After Migration:
```javascript
{
  jerseyName: "Real Madrid Home",
  league: "La Liga",
  season: "2024/25",
  sellingPrice: 1500,
  category: "Player Version", // ✅ ADDED!
  updatedAt: [current timestamp] // ✅ UPDATED!
}
```

---

## Why This Matters

### For Sales Module:
The Sales page filters jerseys like this:
```typescript
const filteredJerseys = allJerseys.filter(jersey => {
  if (!jersey.category) return false // ❌ Jerseys without category are filtered out
  return jersey.category === selectedCategory
})
```

So if a jersey has NO `category` field:
- It won't appear in Sales dropdown
- Even though it exists in your database

### After Migration:
- All jerseys have `category`
- They appear when you filter
- You can complete sales successfully

---

## Complete Workflow After Migration

1. ✅ Jersey created with `category` field
2. ✅ Shows in Jersey Management
3. ✅ Shows in Sales page when filtered
4. ✅ Can complete sales
5. ✅ Inventory updates
6. ✅ Dashboard stats update

---

## Troubleshooting

### "Jersey still not showing after migration"

Check if migration actually ran:
```javascript
import('./src/lib/migrateData.ts').then(m => m.logAllJerseys())
```

Look for `Category: Player Version` in each jersey.

If still missing, run migration again with explicit category:
```javascript
import('./src/lib/migrateData.ts').then(m => m.addDefaultCategoryToJerseys('Player Version'))
```

### "Getting import errors"

The import might not work in console directly. Instead:

1. Open `http://localhost:5173/sales`
2. Open Developer Console (F12)
3. Paste this and press Enter:

```javascript
fetch('/src/lib/migrateData.ts')
  .then(r => r.text())
  .then(t => console.log('Migration tool loaded. Go to Jersey Management and check console.'))
```

Then go back to Jersey Management page, open console, and look for any errors.

### "I deleted my jerseys, how do I add new ones?"

Go to Jersey Management:
1. Click **Add Jersey**
2. Fill in all fields
3. **Select Category** - This is required now!
4. Click **Add Jersey**

New jerseys will automatically have the `category` field.

---

## Prevention for Future

### New Jerseys:
All new jerseys created through the Add Jersey form automatically include:
- ✅ `category` field (required)
- ✅ `createdAt` timestamp
- ✅ All other required fields

### Data Structure:
Every jersey now has this structure:
```javascript
{
  id: "uuid",
  jerseyName: "string",
  category: "Player Version" | "Set" | "Retro Kit", // ✅ REQUIRED
  league: "string",
  season: "string",
  sellingPrice: number,
  costPrice: number,
  inventory: { XS: 0, S: 0, ... },
  createdAt: timestamp,
  updatedAt: timestamp,
  // ... other fields
}
```

---

## Summary

**Problem:** Old jerseys don't have `category` field  
**Solution:** Run migration to add it automatically  
**Result:** Jerseys appear in Sales page  

**One-line fix:**
```javascript
import('./src/lib/migrateData.ts').then(m => m.addDefaultCategoryToJerseys('Player Version'))
```

---

## Quick Reference

| Command | Purpose |
|---------|---------|
| `addDefaultCategoryToJerseys('Player Version')` | Migrate all jerseys to Player Version category |
| `addDefaultCategoryToJerseys('Set')` | Migrate all jerseys to Set category |
| `addDefaultCategoryToJerseys('Retro Kit')` | Migrate all jerseys to Retro Kit category |
| `getMigrationStatus()` | Check how many jerseys are migrated |
| `logAllJerseys()` | See all jerseys and their categories |

---

**After migration, refresh and your jerseys should appear in Sales!** ✅
