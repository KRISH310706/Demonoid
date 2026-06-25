// Jersey Types
export type JerseySize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL' | '4XL' | '5XL'
export type JerseyCategory = 'Player Version' | 'Set' | 'Retro Kit'

export interface SizeInventory {
  XS: number
  S: number
  M: number
  L: number
  XL: number
  XXL: number
  '3XL': number
  '4XL': number
  '5XL': number
}

export interface Jersey {
  id: string
  jerseyName: string
  teamName: string
  category: JerseyCategory
  league: string
  season: string
  playerName?: string
  imageUrl: string
  costPrice: number
  sellingPrice: number
  description: string
  inventory: SizeInventory
  alertLevel: number
  createdAt: Date | any // Firestore Timestamp
  updatedAt: Date | any // Firestore Timestamp
}

// Sale Types
export interface Sale {
  id: string
  jerseyId: string
  jerseyName: string
  teamName: string
  size: JerseySize
  quantity: number
  costPrice: number
  sellingPrice: number
  totalRevenue: number
  totalProfit: number
  saleDate: Date | any // Firestore Timestamp
  createdAt: Date | any // Firestore Timestamp
}

// Restock Types
export interface Restock {
  id: string
  jerseyId: string
  jerseyName: string
  category?: JerseyCategory
  size: JerseySize
  quantityAdded: number
  purchaseCost: number
  supplierName: string
  restockDate: Date | any // Firestore Timestamp
  createdAt: Date | any // Firestore Timestamp
}

// Analytics Types
export interface DashboardStats {
  todayRevenue: number
  todayProfit: number
  monthlyRevenue: number
  monthlyProfit: number
  totalJerseys: number
  totalStock: number
  totalSales: number
  bestSellingJersey: string
}

export interface RevenueData {
  date: string
  revenue: number
  profit: number
}

export interface TopSellingTeam {
  team: string
  sales: number
}

export interface TopSellingPlayer {
  player: string
  sales: number
}

export interface TopSellingSize {
  size: JerseySize
  sales: number
}

// Settings Types
export interface StoreSettings {
  storeName: string
  logoUrl: string
  currency: string
  theme: 'dark' | 'light'
  contactNumber: string
  email: string
  address: string
}

// User Types
export interface User {
  uid: string
  email: string
  role: 'admin'
}
