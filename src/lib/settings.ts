import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { StoreSettings } from '@/types'

const SETTINGS_DOC_ID = 'store_settings'

export async function getStoreSettings(): Promise<StoreSettings | null> {
  try {
    const settingsRef = doc(db, 'settings', SETTINGS_DOC_ID)
    const docSnap = await getDoc(settingsRef)

    if (docSnap.exists()) {
      return docSnap.data() as StoreSettings
    }

    return null
  } catch (error) {
    console.error('Error fetching settings:', error)
    throw error
  }
}

export async function saveStoreSettings(settings: StoreSettings): Promise<void> {
  try {
    const settingsRef = doc(db, 'settings', SETTINGS_DOC_ID)
    await setDoc(
      settingsRef,
      {
        ...settings,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    )
  } catch (error) {
    console.error('Error saving settings:', error)
    throw error
  }
}
