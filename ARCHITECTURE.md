# DEMONOID - Application Architecture

## Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS
- **Shadcn UI** - Component library
- **React Router** - Client-side routing
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Sonner** - Toast notifications

### Backend
- **Firebase Authentication** - User authentication
- **Firebase Firestore** - NoSQL database
- **Firebase Storage** - File storage

### Deployment
- **Vercel** - Hosting platform

## Project Structure

```
demonoid/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── layout/        # Layout components
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Header.tsx
│   │   └── ui/            # Shadcn UI components
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       └── card.tsx
│   ├── contexts/          # React contexts
│   │   └── AuthContext.tsx
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilities & configs
│   │   ├── firebase.ts    # Firebase configuration
│   │   └── utils.ts       # Helper functions
│   ├── pages/             # Page components
│   │   ├── Login.tsx
│   │   ├── ForgotPassword.tsx
│   │   ├── Dashboard.tsx
│   │   ├── JerseyManagement.tsx
│   │   ├── Sales.tsx
│   │   ├── Analytics.tsx
│   │   ├── Reports.tsx
│   │   ├── Restock.tsx
│   │   └── Settings.tsx
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── FIRESTORE_SCHEMA.md    # Database schema
├── ARCHITECTURE.md        # This file
├── README.md              # Project documentation
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.js     # Tailwind config
└── vite.config.ts         # Vite config
```

## Design Patterns

### 1. Authentication Pattern
- Context API for auth state management
- Protected routes using HOC
- Firebase Auth integration
- Automatic redirect on login/logout

### 2. Component Organization
- **Pages**: Top-level route components
- **Layout**: Shared layout components
- **UI**: Reusable atomic components
- **Contexts**: Global state management

### 3. Data Flow
```
Firebase Firestore → React Component → UI Update
User Action → React Component → Firebase Firestore → Real-time Update
```

### 4. State Management
- **Local State**: `useState` for component-specific state
- **Context**: `useContext` for auth and global settings
- **Server State**: Direct Firestore queries with real-time listeners

## Key Features Implementation

### Authentication Flow
1. User enters credentials on Login page
2. AuthContext validates with Firebase Auth
3. On success, user redirected to Dashboard
4. Protected routes check auth state
5. Unauthenticated users redirected to Login

### Jersey Management Flow
1. Admin creates jersey with size-based inventory
2. Data saved to Firestore `jerseys` collection
3. Images uploaded to Firebase Storage
4. Real-time updates reflect in UI

### Sales Flow
1. Admin selects jersey and size
2. System validates stock availability
3. Creates sale record in `sales` collection
4. Automatically updates inventory in `jerseys` collection
5. Calculates profit (selling price - cost price)
6. Updates dashboard analytics

### Analytics Calculation
- **Revenue**: Sum of all `totalRevenue` in sales
- **Profit**: Sum of all `totalProfit` in sales
- **Top Sellers**: Aggregate sales by team/player/size
- **Trends**: Time-series data from sale dates

## Security

### Firestore Rules
- All collections require authentication
- No public write access
- Read/write only for authenticated admins

### Storage Rules
- Public read for images (product display)
- Authenticated write only

### Environment Variables
- Firebase credentials stored in `.env`
- Never committed to version control
- Loaded via Vite's `import.meta.env`

## Performance Optimizations

### 1. Code Splitting
- React.lazy() for route-based splitting
- Dynamic imports for heavy components

### 2. Image Optimization
- Compress images before upload
- Use appropriate image formats (WebP)
- Lazy load images below fold

### 3. Firestore Optimization
- Limit queries with pagination
- Use indexes for complex queries
- Cache frequently accessed data

### 4. Build Optimization
- Tree shaking unused code
- Minification
- Gzip compression

## Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Layout Strategy
- Mobile-first approach
- Sidebar collapses on mobile
- Touch-friendly button sizes
- Responsive grid layouts

## Testing Strategy (Future)

### Unit Tests
- Component rendering
- Utility functions
- Form validation

### Integration Tests
- Auth flow
- CRUD operations
- Data flow

### E2E Tests
- Complete user journeys
- Sales process
- Report generation

## Deployment

### Vercel Configuration
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "VITE_FIREBASE_API_KEY": "@firebase_api_key",
    "VITE_FIREBASE_AUTH_DOMAIN": "@firebase_auth_domain",
    // ... other env vars
  }
}
```

### Build Process
1. Install dependencies: `npm install`
2. Build: `npm run build`
3. Preview: `npm run preview`
4. Deploy: `vercel --prod`

## Monitoring & Analytics

### Firebase Console
- Authentication logs
- Firestore usage
- Storage usage
- Performance metrics

### Vercel Analytics
- Page load times
- Core Web Vitals
- Visitor analytics

## Future Enhancements

1. **Multi-user Support**: Add staff roles
2. **Customer Portal**: Customer accounts and order tracking
3. **Payment Integration**: Stripe/PayPal
4. **Email Notifications**: Order confirmations
5. **Advanced Analytics**: ML-based predictions
6. **Mobile App**: React Native version
7. **Barcode Scanning**: Quick sales checkout
8. **Multi-store**: Support multiple locations
