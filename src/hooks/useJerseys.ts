import { useState, useEffect } from 'react'
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Jersey } from '@/types'

export function useJerseys() {
  const [jerseys, setJerseys] = useState<Jersey[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const jerseysQuery = query(
      collection(db, 'jerseys'),
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(
      jerseysQuery,
      (snapshot) => {
        const jerseysData = snapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            ...data,
            // Ensure inventory is properly structured with all sizes
            inventory: {
              XS: data.inventory?.XS || 0,
              S: data.inventory?.S || 0,
              M: data.inventory?.M || 0,
              L: data.inventory?.L || 0,
              XL: data.inventory?.XL || 0,
              XXL: data.inventory?.XXL || 0,
              '3XL': data.inventory?.['3XL'] || 0,
              '4XL': data.inventory?.['4XL'] || 0,
              '5XL': data.inventory?.['5XL'] || 0,
            }
          } as Jersey
        })

        setJerseys(jerseysData)
        setLoading(false)
      },
      (err) => {
        console.error('Error fetching jerseys:', err)
        setError('Failed to load jerseys')
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  const deleteJersey = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'jerseys', id))
      return true
    } catch (error) {
      console.error('Error deleting jersey:', error)
      throw error
    }
  }

  return { jerseys, loading, error, deleteJersey }
}
