import { collection, getDocs, updateDoc, doc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { JerseyCategory } from '@/types'

/**
 * Migrate existing jerseys to add category field if missing
 * This function adds a default category to jerseys that don't have one
 * 
 * Usage: Call this once from browser console or on app startup
 * addDefaultCategoryToJerseys('Player Version')
 */
export async function addDefaultCategoryToJerseys(defaultCategory: JerseyCategory = 'Player Version') {
  try {
    console.log('🔄 Starting jersey migration...')
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    let updatedCount = 0
    let skippedCount = 0
    
    for (const docSnapshot of snapshot.docs) {
      const data = docSnapshot.data()
      
      // Check if jersey already has category
      if (data.category) {
        console.log(`✅ Skipping "${data.jerseyName}" - already has category: ${data.category}`)
        skippedCount++
        continue
      }
      
      // Update jersey with default category
      try {
        await updateDoc(doc(db, 'jerseys', docSnapshot.id), {
          category: defaultCategory,
          updatedAt: serverTimestamp(),
        })
        console.log(`✅ Updated "${data.jerseyName}" with category: ${defaultCategory}`)
        updatedCount++
      } catch (error) {
        console.error(`❌ Error updating "${data.jerseyName}":`, error)
      }
    }
    
    console.log(`
✅ Migration Complete!
   Updated: ${updatedCount} jerseys
   Skipped: ${skippedCount} jerseys
   Total: ${updatedCount + skippedCount} jerseys
    `)
    
    return { updatedCount, skippedCount, total: updatedCount + skippedCount }
  } catch (error) {
    console.error('❌ Migration failed:', error)
    throw error
  }
}

/**
 * Get migration status - show how many jerseys need updating
 */
export async function getMigrationStatus() {
  try {
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    let withoutCategory = 0
    let withCategory = 0
    
    snapshot.docs.forEach(doc => {
      if (doc.data().category) {
        withCategory++
      } else {
        withoutCategory++
      }
    })
    
    return {
      withCategory,
      withoutCategory,
      total: snapshot.docs.length,
      percentMigrated: ((withCategory / snapshot.docs.length) * 100).toFixed(1)
    }
  } catch (error) {
    console.error('❌ Error getting migration status:', error)
    throw error
  }
}

/**
 * Log all jerseys and their categories for debugging
 */
export async function logAllJerseys() {
  try {
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    console.log('📋 All Jerseys in Database:')
    console.log('================================')
    
    snapshot.docs.forEach((doc, index) => {
      const data = doc.data()
      console.log(`${index + 1}. ${data.jerseyName}`)
      console.log(`   ID: ${doc.id}`)
      console.log(`   Category: ${data.category || '❌ MISSING'}`)
      console.log(`   League: ${data.league}`)
      console.log(`   Season: ${data.season}`)
      console.log('---')
    })
    
    return snapshot.docs.length
  } catch (error) {
    console.error('❌ Error logging jerseys:', error)
    throw error
  }
}
