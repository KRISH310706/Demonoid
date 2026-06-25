import { useState, useEffect } from 'react'
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Sale } from '@/types'

type ReportType = 'daily' | 'weekly' | 'monthly'

interface ReportData {
  totalRevenue: number
  totalProfit: number
  totalSales: number
  topProducts: Array<{ name: string; sales: number }>
  topTeams: Array<{ name: string; sales: number }>
  sizeBreakdown: Record<string, number>
  categoryBreakdown: Record<string, { sales: number; revenue: number }>
}

export function useReportsData(reportType: ReportType, selectedDate: string) {
  const [dailyReport, setDailyReport] = useState<ReportData | null>(null)
  const [weeklyReport, setWeeklyReport] = useState<ReportData | null>(null)
  const [monthlyReport, setMonthlyReport] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchReportData = async () => {
      setLoading(true)
      try {
        const date = new Date(selectedDate)
        let startDate = new Date()
        let endDate = new Date()

        switch (reportType) {
          case 'daily':
            startDate = new Date(date)
            startDate.setHours(0, 0, 0, 0)
            endDate = new Date(date)
            endDate.setHours(23, 59, 59, 999)
            break

          case 'weekly':
            const weekStart = new Date(date)
            weekStart.setDate(date.getDate() - date.getDay())
            weekStart.setHours(0, 0, 0, 0)
            startDate = weekStart
            endDate = new Date(weekStart)
            endDate.setDate(weekStart.getDate() + 6)
            endDate.setHours(23, 59, 59, 999)
            break

          case 'monthly':
            startDate = new Date(date.getFullYear(), date.getMonth(), 1)
            startDate.setHours(0, 0, 0, 0)
            endDate = new Date(date.getFullYear(), date.getMonth() + 1, 0)
            endDate.setHours(23, 59, 59, 999)
            break
        }

        // Fetch sales data
        const salesQuery = query(
          collection(db, 'sales'),
          where('createdAt', '>=', Timestamp.fromDate(startDate)),
          where('createdAt', '<=', Timestamp.fromDate(endDate))
        )

        const salesSnapshot = await getDocs(salesQuery)
        const sales: Sale[] = salesSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        } as Sale))

        // Process data
        let totalRevenue = 0
        let totalProfit = 0
        const productMap = new Map<string, number>()
        const teamMap = new Map<string, number>()
        const sizeMap = new Map<string, number>()
        const categoryMap = new Map<string, { sales: number; revenue: number }>()

        sales.forEach((sale) => {
          totalRevenue += sale.totalRevenue || 0
          totalProfit += sale.totalProfit || 0

          // Products
          productMap.set(sale.jerseyName, (productMap.get(sale.jerseyName) || 0) + sale.quantity)

          // Teams
          teamMap.set(sale.teamName, (teamMap.get(sale.teamName) || 0) + sale.quantity)

          // Sizes
          sizeMap.set(sale.size, (sizeMap.get(sale.size) || 0) + sale.quantity)

          // Categories - if available in sale data
          const category = (sale as any).category || 'Uncategorized'
          const existing = categoryMap.get(category) || { sales: 0, revenue: 0 }
          categoryMap.set(category, {
            sales: existing.sales + sale.quantity,
            revenue: existing.revenue + sale.totalRevenue,
          })
        })

        const reportData: ReportData = {
          totalRevenue,
          totalProfit,
          totalSales: sales.length,
          topProducts: Array.from(productMap.entries())
            .map(([name, sales]) => ({ name, sales }))
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 5),
          topTeams: Array.from(teamMap.entries())
            .map(([name, sales]) => ({ name, sales }))
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 5),
          sizeBreakdown: Object.fromEntries(sizeMap),
          categoryBreakdown: Object.fromEntries(categoryMap),
        }

        if (reportType === 'daily') {
          setDailyReport(reportData)
        } else if (reportType === 'weekly') {
          setWeeklyReport(reportData)
        } else {
          setMonthlyReport(reportData)
        }
      } catch (error) {
        console.error('Error fetching report data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchReportData()
  }, [reportType, selectedDate])

  return {
    dailyReport,
    weeklyReport,
    monthlyReport,
    loading,
  }
}
