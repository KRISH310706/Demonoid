import { useState, useEffect } from 'react'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Restock } from '@/types'

export function useRestockHistory() {
  const [restockHistory, setRestockHistory] = useState<Restock[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const restockQuery = query(collection(db, 'restock'), orderBy('createdAt', 'desc'))

    const unsubscribe = onSnapshot(
      restockQuery,
      (snapshot) => {
        const restockData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        } as Restock))

        setRestockHistory(restockData)
        setLoading(false)
      },
      (err) => {
        console.error('Error fetching restock history:', err)
        setError('Failed to load restock history')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  return { restockHistory, loading, error }
}
