import { useState, useEffect } from 'react'
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Sale } from '@/types'

type TimeRange = '7days' | '30days' | '90days' | 'all'

interface RevenueData {
  date: string
  revenue: number
  profit: number
}

interface TopTeam {
  team: string
  sales: number
}

interface TopPlayer {
  player: string
  sales: number
}

interface TopSize {
  size: string
  sales: number
}

interface TopJersey {
  name: string
  sales: number
  revenue: number
}

export function useSalesAnalytics(timeRange: TimeRange) {
  const [revenueData, setRevenueData] = useState<RevenueData[]>([])
  const [topTeams, setTopTeams] = useState<TopTeam[]>([])
  const [topPlayers, setTopPlayers] = useState<TopPlayer[]>([])
  const [topSizes, setTopSizes] = useState<TopSize[]>([])
  const [bestSellingJerseys, setBestSellingJerseys] = useState<TopJersey[]>([])
  const [worstSellingJerseys, setWorstSellingJerseys] = useState<TopJersey[]>([])

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        // Calculate date range
        const now = new Date()
        let startDate = new Date()

        switch (timeRange) {
          case '7days':
            startDate.setDate(now.getDate() - 7)
            break
          case '30days':
            startDate.setDate(now.getDate() - 30)
            break
          case '90days':
            startDate.setDate(now.getDate() - 90)
            break
          case 'all':
            startDate = new Date('2000-01-01')
            break
        }

        // Fetch sales
        const salesQuery = query(collection(db, 'sales'), where('createdAt', '>=', Timestamp.fromDate(startDate)))

        const salesSnapshot = await getDocs(salesQuery)
        const sales: Sale[] = salesSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        } as Sale))

        // Process revenue data by date
        const revenueByDate: Record<string, { revenue: number; profit: number }> = {}

        sales.forEach((sale) => {
          const saleDate = sale.createdAt?.toDate?.() || new Date(sale.saleDate)
          const dateKey = saleDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

          if (!revenueByDate[dateKey]) {
            revenueByDate[dateKey] = { revenue: 0, profit: 0 }
          }

          revenueByDate[dateKey].revenue += sale.totalRevenue || 0
          revenueByDate[dateKey].profit += sale.totalProfit || 0
        })

        const sortedRevenueData = Object.entries(revenueByDate)
          .map(([date, data]) => ({
            date,
            revenue: data.revenue,
            profit: data.profit,
          }))
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

        setRevenueData(sortedRevenueData)

        // Top teams
        const teamMap = new Map<string, number>()
        sales.forEach((sale) => {
          teamMap.set(sale.teamName, (teamMap.get(sale.teamName) || 0) + sale.quantity)
        })

        const topTeamsData = Array.from(teamMap.entries())
          .map(([team, sales]) => ({ team, sales }))
          .sort((a, b) => b.sales - a.sales)
          .slice(0, 5)

        setTopTeams(topTeamsData)

        // Top players
        const playerMap = new Map<string, number>()
        sales.forEach((sale) => {
          // Assuming sale has a player name - adjust based on your data structure
          playerMap.set(sale.jerseyName, (playerMap.get(sale.jerseyName) || 0) + sale.quantity)
        })

        const topPlayersData = Array.from(playerMap.entries())
          .map(([player, sales]) => ({ player, sales }))
          .sort((a, b) => b.sales - a.sales)
          .slice(0, 5)

        setTopPlayers(topPlayersData)

        // Top sizes
        const sizeMap = new Map<string, number>()
        sales.forEach((sale) => {
          sizeMap.set(sale.size, (sizeMap.get(sale.size) || 0) + sale.quantity)
        })

        const topSizesData = Array.from(sizeMap.entries())
          .map(([size, sales]) => ({ size, sales }))
          .sort((a, b) => b.sales - a.sales)

        setTopSizes(topSizesData)

        // Best and worst selling jerseys
        const jerseyMap = new Map<string, { sales: number; revenue: number }>()

        sales.forEach((sale) => {
          const existing = jerseyMap.get(sale.jerseyName) || { sales: 0, revenue: 0 }
          jerseyMap.set(sale.jerseyName, {
            sales: existing.sales + sale.quantity,
            revenue: existing.revenue + sale.totalRevenue,
          })
        })

        const jerseyData = Array.from(jerseyMap.entries()).map(([name, data]) => ({
          name,
          ...data,
        }))

        const bestJerseys = jerseyData.sort((a, b) => b.revenue - a.revenue).slice(0, 5)
        const worstJerseys = jerseyData.sort((a, b) => a.revenue - b.revenue).slice(0, 5)

        setBestSellingJerseys(bestJerseys)
        setWorstSellingJerseys(worstJerseys)
      } catch (error) {
        console.error('Error fetching analytics:', error)
      }
    }

    fetchAnalytics()
  }, [timeRange])

  return {
    revenueData,
    topTeams,
    topPlayers,
    topSizes,
    bestSellingJerseys,
    worstSellingJerseys,
  }
}
