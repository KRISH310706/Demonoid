import { useState, useEffect } from 'react'
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Sale } from '@/types'

export function useRecentSales(limitCount: number = 5) {
  const [sales, setSales] = useState<Sale[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRecentSales = async () => {
      try {
        setLoading(true)
        setError(null)

        const salesQuery = query(
          collection(db, 'sales'),
          orderBy('saleDate', 'desc'),
          limit(limitCount)
        )

        const snapshot = await getDocs(salesQuery)
        const salesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Sale))

        setSales(salesData)
      } catch (err) {
        console.error('Error fetching recent sales:', err)
        setError('Failed to load recent sales')
      } finally {
        setLoading(false)
      }
    }

    fetchRecentSales()
  }, [limitCount])

  return { sales, loading, error }
}
