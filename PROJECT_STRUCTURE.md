# DEMONOID - Project Structure

```
demonoid/
│
├── 📁 public/                          # Static assets
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 layout/
│   │   │   ├── DashboardLayout.tsx    # Main layout wrapper
│   │   │   ├── Sidebar.tsx            # Navigation sidebar
│   │   │   └── Header.tsx             # Top header bar
│   │   │
│   │   └── 📁 ui/                      # Shadcn UI Components
│   │       ├── button.tsx             # Button component
│   │       ├── input.tsx              # Input field
│   │       ├── label.tsx              # Label component
│   │       └── card.tsx               # Card component
│   │
│   ├── 📁 contexts/
│   │   └── AuthContext.tsx            # Authentication state management
│   │
│   ├── 📁 hooks/                       # Custom React hooks (Phase 2+)
│   │
│   ├── 📁 lib/
│   │   ├── firebase.ts                # Firebase configuration
│   │   └── utils.ts                   # Helper utilities
│   │
│   ├── 📁 pages/
│   │   ├── Login.tsx                  # ✅ Login page
│   │   ├── ForgotPassword.tsx         # ✅ Password reset
│   │   ├── Dashboard.tsx              # 🚧 Main dashboard (Phase 3)
│   │   ├── JerseyManagement.tsx       # 🚧 Jersey CRUD (Phase 4)
│   │   ├── Sales.tsx                  # 🚧 Sales module (Phase 5)
│   │   ├── Analytics.tsx              # 🚧 Analytics (Phase 6)
│   │   ├── Reports.tsx                # 🚧 Reports (Phase 7)
│   │   ├── Restock.tsx                # 🚧 Restock (Phase 7)
│   │   └── Settings.tsx               # 🚧 Settings (Phase 7)
│   │
│   ├── 📁 types/
│   │   └── index.ts                   # TypeScript type definitions
│   │
│   ├── App.tsx                        # Main app component
│   ├── main.tsx                       # React entry point
│   ├── index.css                      # Global styles + DEMONOID theme
│   └── vite-env.d.ts                  # Vite type definitions
│
├── 📄 .env.example                     # Environment variables template
├── 📄 .gitignore                       # Git ignore rules
├── 📄 ARCHITECTURE.md                  # Application architecture
├── 📄 DEPLOYMENT.md                    # Deployment guide
├── 📄 FIRESTORE_SCHEMA.md              # Database schema
├── 📄 index.html                       # HTML entry point
├── 📄 package.json                     # Dependencies & scripts
├── 📄 PHASE1_SUMMARY.md                # Phase 1 completion summary
├── 📄 postcss.config.js                # PostCSS configuration
├── 📄 PROJECT_STRUCTURE.md             # This file
├── 📄 README.md                        # Project overview
├── 📄 tailwind.config.js               # Tailwind CSS configuration
├── 📄 tsconfig.json                    # TypeScript configuration
├── 📄 tsconfig.node.json               # TypeScript Node config
├── 📄 vercel.json                      # Vercel deployment config
└── 📄 vite.config.ts                   # Vite build configuration
```

## Component Hierarchy

```
App.tsx
├── AuthProvider (Context)
│   ├── Router
│   │   ├── Public Routes
│   │   │   ├── /login → Login.tsx
│   │   │   └── /forgot-password → ForgotPassword.tsx
│   │   │
│   │   └── Protected Routes (ProtectedRoute HOC)
│   │       └── DashboardLayout.tsx
│   │           ├── Sidebar.tsx
│   │           ├── Header.tsx
│   │           └── Outlet
│   │               ├── /dashboard → Dashboard.tsx
│   │               ├── /jerseys → JerseyManagement.tsx
│   │               ├── /sales → Sales.tsx
│   │               ├── /analytics → Analytics.tsx
│   │               ├── /reports → Reports.tsx
│   │               ├── /restock → Restock.tsx
│   │               └── /settings → Settings.tsx
│   │
│   └── Toaster (Toast Notifications)
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        Firebase Services                     │
├──────────────────┬──────────────────┬───────────────────────┤
│   Authentication │  Firestore DB    │   Storage             │
│   - User Auth    │  - jerseys       │   - Jersey Images     │
│   - Password     │  - sales         │   - Store Logo        │
│     Reset        │  - restocks      │                       │
│                  │  - settings      │                       │
└────────┬─────────┴────────┬─────────┴──────────┬────────────┘
         │                  │                    │
         ▼                  ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│                      React Application                       │
├─────────────────────────────────────────────────────────────┤
│  Contexts          Components         Pages                 │
│  - AuthContext     - Layout           - Dashboard           │
│                    - UI               - Jersey Management   │
│                                       - Sales               │
│                                       - Analytics           │
└─────────────────────────────────────────────────────────────┘
```

## File Size Summary

| Category | Files | Lines of Code |
|----------|-------|---------------|
| Components | 8 | ~600 |
| Pages | 8 | ~500 |
| Types | 1 | ~100 |
| Lib/Utils | 3 | ~150 |
| Config | 7 | ~250 |
| Documentation | 6 | ~1,500 |
| **Total** | **33+** | **~3,100+** |

## Phase Status

| Phase | Status | Files |
|-------|--------|-------|
| Phase 1: Foundation | ✅ Complete | 33+ files |
| Phase 2: Authentication | 🚧 Next | - |
| Phase 3: Dashboard | 📋 Planned | - |
| Phase 4: Jersey Management | 📋 Planned | - |
| Phase 5: Sales Module | 📋 Planned | - |
| Phase 6: Analytics | 📋 Planned | - |
| Phase 7: Features | 📋 Planned | - |
| Phase 8: Deployment | 📋 Planned | - |

## Key Features by File

### Authentication
- `src/contexts/AuthContext.tsx` - Auth state, login, logout
- `src/components/ProtectedRoute.tsx` - Route protection
- `src/pages/Login.tsx` - Login UI
- `src/pages/ForgotPassword.tsx` - Password reset UI

### Routing
- `src/App.tsx` - Route definitions
- `src/components/layout/DashboardLayout.tsx` - Protected layout

### Styling
- `src/index.css` - DEMONOID theme colors
- `tailwind.config.js` - Tailwind customization

### Firebase
- `src/lib/firebase.ts` - Firebase init
- `FIRESTORE_SCHEMA.md` - Database structure

### Deployment
- `vercel.json` - Vercel config
- `DEPLOYMENT.md` - Step-by-step guide

## Next Steps

1. **Install dependencies**: `npm install`
2. **Configure Firebase**: Copy `.env.example` to `.env`
3. **Run dev server**: `npm run dev`
4. **Start Phase 2**: Build authentication features

---

**Legend:**
- ✅ Complete
- 🚧 In Progress
- 📋 Planned
- 📁 Folder
- 📄 File
