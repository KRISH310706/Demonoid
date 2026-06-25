import { useState, useEffect } from 'react'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { startOfDay, endOfDay, startOfMonth, endOfMonth } from 'date-fns'
import type { Sale, Jersey } from '@/types'

interface DashboardStats {
  todayRevenue: number
  todayProfit: number
  monthlyRevenue: number
  monthlyProfit: number
  totalJerseys: number
  totalStock: number
  totalSales: number
  bestSellingJersey: string | null
  loading: boolean
  error: string | null
}

export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats>({
    todayRevenue: 0,
    todayProfit: 0,
    monthlyRevenue: 0,
    monthlyProfit: 0,
    totalJerseys: 0,
    totalStock: 0,
    totalSales: 0,
    bestSellingJersey: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStats(prev => ({ ...prev, loading: true, error: null }))

        // Get today's date range
        const today = new Date()
        const todayStart = startOfDay(today)
        const todayEnd = endOfDay(today)

        // Get this month's date range
        const monthStart = startOfMonth(today)
        const monthEnd = endOfMonth(today)

        // Fetch today's sales
        const todaySalesQuery = query(
          collection(db, 'sales'),
          where('saleDate', '>=', todayStart),
          where('saleDate', '<=', todayEnd)
        )
        const todaySalesSnapshot = await getDocs(todaySalesQuery)
        const todaySales = todaySalesSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Sale))

        // Fetch this month's sales
        const monthlySalesQuery = query(
          collection(db, 'sales'),
          where('saleDate', '>=', monthStart),
          where('saleDate', '<=', monthEnd)
        )
        const monthlySalesSnapshot = await getDocs(monthlySalesQuery)
        const monthlySales = monthlySalesSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Sale))

        // Calculate today's stats
        const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.totalRevenue, 0)
        const todayProfit = todaySales.reduce((sum, sale) => sum + sale.totalProfit, 0)

        // Calculate monthly stats
        const monthlyRevenue = monthlySales.reduce((sum, sale) => sum + sale.totalRevenue, 0)
        const monthlyProfit = monthlySales.reduce((sum, sale) => sum + sale.totalProfit, 0)

        // Fetch all jerseys
        const jerseysSnapshot = await getDocs(collection(db, 'jerseys'))
        const jerseys = jerseysSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Jersey))

        // Calculate total stock
        const totalStock = jerseys.reduce((sum, jersey) => {
          return sum + Object.values(jersey.inventory).reduce((a, b) => a + b, 0)
        }, 0)

        // Fetch all sales for total count
        const allSalesSnapshot = await getDocs(collection(db, 'sales'))
        const totalSales = allSalesSnapshot.size

        // Find best selling jersey
        const salesByJersey = monthlySales.reduce((acc, sale) => {
          acc[sale.jerseyName] = (acc[sale.jerseyName] || 0) + sale.quantity
          return acc
        }, {} as Record<string, number>)

        const bestSellingJersey = Object.entries(salesByJersey).sort(
          ([, a], [, b]) => b - a
        )[0]?.[0] || null

        setStats({
          todayRevenue,
          todayProfit,
          monthlyRevenue,
          monthlyProfit,
          totalJerseys: jerseys.length,
          totalStock,
          totalSales,
          bestSellingJersey,
          loading: false,
          error: null,
        })
      } catch (error) {
        console.error('Error fetching dashboard stats:', error)
        setStats(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to load dashboard statistics',
        }))
      }
    }

    fetchStats()
  }, [])

  return stats
}
