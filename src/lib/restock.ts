import { collection, addDoc, serverTimestamp, doc, updateDoc, getDoc } from 'firebase/firestore'
import { db } from './firebase'
import type { JerseySize, JerseyCategory } from '@/types'

interface RestockData {
  jerseyId: string
  jerseyName: string
  category: JerseyCategory
  size: JerseySize
  quantityAdded: number
  purchaseCost: number
  supplierName: string
}

export async function addRestock(data: RestockData) {
  try {
    // Add restock record
    const restockRef = await addDoc(collection(db, 'restock'), {
      ...data,
      restockDate: new Date(),
      createdAt: serverTimestamp(),
    })

    // Update jersey inventory
    const jerseyRef = doc(db, 'jerseys', data.jerseyId)
    
    const jerseyDoc = await getDoc(jerseyRef)
    
    if (jerseyDoc.exists()) {
      const currentInventory = jerseyDoc.data().inventory || {}
      const updatedInventory = {
        ...currentInventory,
        [data.size]: (currentInventory[data.size] || 0) + data.quantityAdded,
      }

      await updateDoc(jerseyRef, {
        inventory: updatedInventory,
        updatedAt: serverTimestamp(),
      })
    }

    return restockRef.id
  } catch (error) {
    console.error('Error adding restock:', error)
    throw error
  }
}
