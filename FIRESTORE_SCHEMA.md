# Firestore Database Schema

## Collections

### jerseys
```
{
  id: string (auto-generated)
  jerseyName: string
  teamName: string
  league: string
  season: string
  playerName: string (optional)
  imageUrl: string
  costPrice: number
  sellingPrice: number
  description: string
  inventory: {
    XS: number
    S: number
    M: number
    L: number
    XL: number
    XXL: number
    3XL: number
    4XL: number
    5XL: number
  }
  alertLevel: number
  createdAt: timestamp
  updatedAt: timestamp
}
```

### sales
```
{
  id: string (auto-generated)
  jerseyId: string (reference to jerseys collection)
  jerseyName: string
  teamName: string
  size: string (XS, S, M, L, XL, XXL, 3XL, 4XL, 5XL)
  quantity: number
  costPrice: number
  sellingPrice: number
  totalRevenue: number (sellingPrice * quantity)
  totalProfit: number ((sellingPrice - costPrice) * quantity)
  saleDate: timestamp
  createdAt: timestamp
}
```

### restocks
```
{
  id: string (auto-generated)
  jerseyId: string (reference to jerseys collection)
  jerseyName: string
  size: string
  quantityAdded: number
  purchaseCost: number
  supplierName: string
  restockDate: timestamp
  createdAt: timestamp
}
```

### settings
```
{
  id: "store-settings" (fixed document ID)
  storeName: string
  logoUrl: string
  currency: string
  theme: string
  contactNumber: string
  email: string
  address: string
  updatedAt: timestamp
}
```

## Indexes Required

### sales collection
- Composite index: `saleDate` (Descending) + `createdAt` (Descending)
- Single field: `jerseyId` (Ascending)
- Single field: `saleDate` (Descending)

### jerseys collection
- Single field: `teamName` (Ascending)
- Single field: `league` (Ascending)
- Single field: `season` (Ascending)
- Single field: `createdAt` (Descending)

### restocks collection
- Single field: `jerseyId` (Ascending)
- Single field: `restockDate` (Descending)

## Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }

    // Jerseys - read/write only for authenticated users
    match /jerseys/{jerseyId} {
      allow read, write: if isAuthenticated();
    }

    // Sales - read/write only for authenticated users
    match /sales/{saleId} {
      allow read, write: if isAuthenticated();
    }

    // Restocks - read/write only for authenticated users
    match /restocks/{restockId} {
      allow read, write: if isAuthenticated();
    }

    // Settings - read/write only for authenticated users
    match /settings/{settingId} {
      allow read, write: if isAuthenticated();
    }
  }
}
```

## Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Jersey images
    match /jerseys/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // Store logo
    match /settings/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```
