# DEMONOID - UI Preview & Component Guide

## 🎨 Visual Overview

### Color System

```
Primary Gold (#FFD700)     ████████  Buttons, Links, Accents
Deep Black (#0A0A0A)       ████████  Page Background
Dark Card (#111827)        ████████  Cards, Sidebar, Header
Slate (#1F2937)            ████████  Secondary Elements
Success Green (#22C55E)    ████████  Success Messages
Danger Red (#EF4444)       ████████  Errors, Warnings
Off White (#F9FAFB)        ████████  Text, Labels
```

---

## 📱 Pages Preview

### 1. Login Page (`/login`)

```
┌─────────────────────────────────────────────────┐
│                                                 │
│              ⭕ DEMONOID Shield Logo             │
│                   DEMONOID                      │
│            Make Your Own Rules                  │
│                                                 │
│    ┌─────────────────────────────────────┐    │
│    │    [Glass Card with Gold Border]    │    │
│    │                                       │    │
│    │         Admin Login                  │    │
│    │  Enter credentials to access...      │    │
│    │                                       │    │
│    │  Email                                │    │
│    │  ┌─────────────────────────────┐    │    │
│    │  │ admin@demonoid.com          │    │    │
│    │  └─────────────────────────────┘    │    │
│    │                                       │    │
│    │  Password                             │    │
│    │  ┌─────────────────────────────┐    │    │
│    │  │ ••••••••                    │    │    │
│    │  └─────────────────────────────┘    │    │
│    │                                       │    │
│    │        Forgot password? →            │    │
│    │                                       │    │
│    │  ┌─────────────────────────────┐    │    │
│    │  │   [GOLD] Sign In [BUTTON]   │    │    │
│    │  └─────────────────────────────┘    │    │
│    └─────────────────────────────────────┘    │
│                                                 │
│        © 2026 DEMONOID. All rights reserved.   │
└─────────────────────────────────────────────────┘
```

**Features:**
- ⭕ Shield logo with glow effect
- 🎴 Glass card with golden border
- 🔐 Email/password inputs
- 🔗 Forgot password link
- 💛 Golden "Sign In" button
- 📱 Fully responsive

---

### 2. Dashboard Layout (After Login)

```
┌───────────────┬────────────────────────────────────────────┐
│   SIDEBAR     │              MAIN CONTENT                  │
│               │                                            │
│  ⭕ DEMONOID   │  ┌──────────────────────────────────────┐ │
│  Make Your    │  │  Header                               │ │
│  Own Rules    │  │  Welcome back, Admin  👤 admin@...   │ │
│               │  │                          [Logout]     │ │
│ ━━━━━━━━━━━━  │  └──────────────────────────────────────┘ │
│               │                                            │
│ [🔷] Dashboard│  ┌────────────────────────────────────────┐│
│ [ ] Jerseys   │  │                                        ││
│ [ ] Sales     │  │         PAGE CONTENT AREA              ││
│ [ ] Analytics │  │                                        ││
│ [ ] Reports   │  │    Stats, Charts, Tables, Forms...    ││
│ [ ] Restock   │  │                                        ││
│ [ ] Settings  │  │                                        ││
│               │  │                                        ││
│ ━━━━━━━━━━━━  │  └────────────────────────────────────────┘│
│ © 2026        │                                            │
│ DEMONOID      │                                            │
└───────────────┴────────────────────────────────────────────┘
```

**Layout Features:**
- 📍 Fixed sidebar on desktop (64rem width)
- 🔝 Sticky header with user info
- 🎯 Active route highlighted in gold
- 🎨 Smooth hover animations
- 📱 Collapsible on mobile

---

### 3. Dashboard Page (`/dashboard`)

```
┌─────────────────────────────────────────────────────────────┐
│  Dashboard                                                  │
│  Overview of your store performance                         │
│                                                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────┐│
│  │ Today's      │ │ Today's      │ │ Total        │ │Tot.││
│  │ Revenue      │ │ Profit       │ │ Jerseys      │ │Sal.││
│  │              │ │              │ │              │ │    ││
│  │   $0.00      │ │   $0.00      │ │      0       │ │  0 ││
│  └──────────────┘ └──────────────┘ └──────────────┘ └────┘│
│                                                             │
│  [Charts will be added in Phase 3]                         │
│  [Recent sales will be added in Phase 3]                   │
└─────────────────────────────────────────────────────────────┘
```

**Will Include (Phase 3):**
- 📊 Real-time stats cards
- 📈 Interactive revenue charts
- 🏆 Best selling jersey
- 📋 Recent sales list
- ⚡ Live updates from Firestore

---

### 4. Sidebar Navigation

```
┌───────────────────┐
│                   │
│  ⭕ DEMONOID       │  ← Logo with glow
│  Make Your        │
│  Own Rules        │
│                   │
├───────────────────┤
│                   │
│ 🔷 Dashboard      │  ← Active (Gold)
│ 👕 Jerseys        │  ← Hover effect
│ 🛒 Sales          │
│ 📊 Analytics      │
│ 📄 Reports        │
│ 📦 Restock        │
│ ⚙️  Settings       │
│                   │
├───────────────────┤
│ © 2026 DEMONOID   │
│ All rights...     │
└───────────────────┘
```

**Navigation Icons:**
- LayoutDashboard - Dashboard
- ShirtIcon - Jersey Management
- ShoppingCart - Sales
- BarChart3 - Analytics
- FileText - Reports
- Package - Restock
- Settings - Settings

---

## 🎨 Component Library

### Button Variants

```jsx
// Primary (Gold)
<Button>Sign In</Button>

// Destructive (Red)
<Button variant="destructive">Delete</Button>

// Outline
<Button variant="outline">Cancel</Button>

// Ghost
<Button variant="ghost">Skip</Button>

// Secondary
<Button variant="secondary">Back</Button>
```

**Visual:**
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ [GOLD] Text  │  │ [RED] Delete │  │ [OUTLINE]    │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

### Card Component

```jsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

**Visual:**
```
┌─────────────────────────────────┐
│  Title                          │ ← CardTitle
│  Description text here          │ ← CardDescription
│  ─────────────────────────────  │
│                                 │
│  Card content area              │ ← CardContent
│  Lorem ipsum dolor sit amet     │
│                                 │
└─────────────────────────────────┘
   └─ Dark card (#111827) with border
```

---

### Input Component

```jsx
<Label htmlFor="email">Email</Label>
<Input 
  id="email" 
  type="email" 
  placeholder="admin@demonoid.com"
/>
```

**Visual:**
```
Email
┌──────────────────────────────────┐
│ admin@demonoid.com               │ ← Focus: Gold ring
└──────────────────────────────────┘
```

---

## 🎭 Special Effects

### Glow Border (Hover)

```css
.glow-border {
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
  border: 1px solid rgba(255, 215, 0, 0.5);
}

.glow-border:hover {
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
  border: 1px solid rgba(255, 215, 0, 0.8);
}
```

**Effect:**
```
Normal:  [───────] (subtle glow)
Hover:   [═══════] (intense glow) ✨
```

---

### Glassmorphism

```css
.glass {
  background: rgba(17, 24, 39, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

**Effect:**
```
┌────────────────────┐
│ ░░░░░░░░░░░░░░░░░ │ ← Frosted glass effect
│ ░ Content Here  ░ │    with blur
│ ░░░░░░░░░░░░░░░░░ │
└────────────────────┘
```

---

### Loading Shimmer

```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
```

**Effect:**
```
████████████████████  ← Shimmer animation →
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
████████████████████
```

---

## 📱 Responsive Breakpoints

```
Mobile:  < 640px   (1 column, stacked nav)
Tablet:  640-1024  (2 columns, collapsible sidebar)
Desktop: > 1024px  (Fixed sidebar, multi-column)
```

**Mobile Layout:**
```
┌──────────────┐
│ ☰  DEMONOID  │ ← Collapsed menu
├──────────────┤
│              │
│   Content    │
│   Stacked    │
│   Vertically │
│              │
└──────────────┘
```

**Desktop Layout:**
```
┌────────┬──────────────────┐
│ Sidebar│    Wide Content  │
│ Fixed  │    Area          │
│ 256px  │    Fluid         │
└────────┴──────────────────┘
```

---

## 🎯 Interactive States

### Button States

```
Normal:   [  Button  ]
Hover:    [  Button  ]  ← Slightly lighter
Active:   [  Button  ]  ← Pressed effect
Disabled: [  Button  ]  ← 50% opacity
Loading:  [ ⟳ Loading ]  ← Spinner
```

### Input States

```
Normal:   ┌─────────┐
          │         │
          └─────────┘

Focus:    ┌─────────┐  ← Gold ring
          │  [text] │
          └─────────┘

Error:    ┌─────────┐  ← Red ring
          │  [text] │  
          └─────────┘
          ⚠️ Error message
```

---

## 🔔 Toast Notifications

```
┌──────────────────────────────┐
│ ✅ Success!                   │ ← Green
│ Login successful             │
└──────────────────────────────┘

┌──────────────────────────────┐
│ ⚠️  Warning                   │ ← Yellow
│ Session expiring soon        │
└──────────────────────────────┘

┌──────────────────────────────┐
│ ❌ Error                      │ ← Red
│ Invalid credentials          │
└──────────────────────────────┘
```

**Position:** Top-right corner  
**Animation:** Slide in from right  
**Duration:** 3-5 seconds  

---

## 🎨 Typography Scale

```
h1: text-3xl (30px)  ← Page titles
h2: text-2xl (24px)  ← Section headers
h3: text-xl  (20px)  ← Card titles
p:  text-base (16px) ← Body text
sm: text-sm  (14px)  ← Labels, captions
xs: text-xs  (12px)  ← Meta info
```

---

## 🚀 Ready Components

✅ **Button** - 6 variants  
✅ **Card** - With header, content, footer  
✅ **Input** - Text, email, password types  
✅ **Label** - Form labels  
✅ **Layout** - Sidebar, header, main  
✅ **Toast** - Success, error, warning  

---

## 🎬 Next Phase Preview

**Phase 3 will add:**
- 📊 Recharts integration
- 📈 Line charts for revenue
- 🍩 Pie charts for sales
- 📊 Bar charts for comparisons
- 🎴 Enhanced card designs
- 🖼️ Image galleries
- 📋 Data tables
- 🔍 Search bars
- 🎛️ Filter controls

---

**DEMONOID** - *Make Your Own Rules* ⚡

**Current Phase**: ✅ Phase 1 Complete  
**UI Status**: Premium dark theme implemented  
**Next**: Phase 2 - Enhanced forms & validation
