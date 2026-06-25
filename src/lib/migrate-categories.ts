import { collection, getDocs, doc, updateDoc } from 'firebase/firestore'
import { db } from './firebase'

/**
 * Migrate all jerseys to have a category field
 * Run this ONCE in the browser console to add missing categories
 * 
 * Usage in browser console:
 * (async () => {
 *   const { migrateCategories } = await import('/src/lib/migrate-categories.ts');
 *   await migrateCategories();
 * })()
 */

export async function migrateCategories() {
  console.log('🔄 Starting category migration...\n')
  
  try {
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    console.log(`Found ${snapshot.docs.length} jerseys\n`)
    
    let updated = 0
    let skipped = 0
    
    for (const docSnapshot of snapshot.docs) {
      const data = docSnapshot.data()
      const jerseyName = data.jerseyName || 'Unknown'
      
      // Check if category already exists
      if (data.category) {
        console.log(`✅ "${jerseyName}" - Already has category: "${data.category}"`)
        skipped++
        continue
      }
      
      // Assign default category
      const defaultCategory = 'Player Version'
      
      try {
        await updateDoc(doc(db, 'jerseys', docSnapshot.id), {
          category: defaultCategory
        })
        console.log(`✏️  "${jerseyName}" - Added category: "${defaultCategory}"`)
        updated++
      } catch (error) {
        console.error(`❌ "${jerseyName}" - Failed to update:`, error)
      }
    }
    
    console.log(`\n✅ Migration complete!`)
    console.log(`📊 Updated: ${updated} jerseys`)
    console.log(`⏭️  Skipped: ${skipped} jerseys`)
    console.log(`\n🎉 All jerseys now have categories!`)
    console.log(`\n💡 Tip: Refresh the page (F5) to see the changes in the app`)
    
  } catch (error) {
    console.error('❌ Migration failed:', error)
  }
}

/**
 * Alternative: Manually set category for a specific jersey
 * 
 * Usage:
 * (async () => {
 *   const { setJerseyCategory } = await import('/src/lib/migrate-categories.ts');
 *   await setJerseyCategory('Jersey Name', 'Player Version');
 * })()
 */

export async function setJerseyCategory(jerseyName: string, category: 'Player Version' | 'Set' | 'Retro Kit') {
  try {
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    const jersey = snapshot.docs.find(doc => doc.data().jerseyName === jerseyName)
    
    if (!jersey) {
      console.log(`❌ Jersey "${jerseyName}" not found`)
      return
    }
    
    await updateDoc(doc(db, 'jerseys', jersey.id), {
      category
    })
    
    console.log(`✅ Updated "${jerseyName}" category to "${category}"`)
  } catch (error) {
    console.error('Error:', error)
  }
}

/**
 * View all jerseys and their categories
 * 
 * Usage:
 * (async () => {
 *   const { viewAllJerseys } = await import('/src/lib/migrate-categories.ts');
 *   await viewAllJerseys();
 * })()
 */

export async function viewAllJerseys() {
  try {
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    console.log('📋 All Jerseys:\n')
    
    snapshot.docs.forEach((doc, index) => {
      const data = doc.data()
      const category = data.category || '❌ NO CATEGORY'
      console.log(`${index + 1}. ${data.jerseyName} (ID: ${doc.id})`)
      console.log(`   Category: ${category}`)
      console.log(`   League: ${data.league}`)
      console.log(`   Season: ${data.season}\n`)
    })
    
  } catch (error) {
    console.error('Error:', error)
  }
}

/**
 * Find and remove duplicate jerseys
 * 
 * Usage:
 * (async () => {
 *   const { findDuplicates } = await import('/src/lib/migrate-categories.ts');
 *   await findDuplicates();
 * })()
 */

export async function findDuplicates() {
  try {
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    const jerseyMap = new Map<string, any[]>()
    
    snapshot.docs.forEach(doc => {
      const data = doc.data()
      const key = `${data.jerseyName}`.toLowerCase()
      
      if (!jerseyMap.has(key)) {
        jerseyMap.set(key, [])
      }
      jerseyMap.get(key)!.push({ id: doc.id, ...data })
    })
    
    console.log('🔍 Checking for duplicates...\n')
    
    let duplicateCount = 0
    jerseyMap.forEach((jerseys, name) => {
      if (jerseys.length > 1) {
        duplicateCount++
        console.log(`⚠️  Found ${jerseys.length} entries for "${name}":`)
        jerseys.forEach((jersey, index) => {
          console.log(`   ${index + 1}. ID: ${jersey.id}`)
          console.log(`      Category: ${jersey.category}`)
          console.log(`      League: ${jersey.league}`)
          console.log(`      Season: ${jersey.season}`)
        })
        console.log('')
      }
    })
    
    if (duplicateCount === 0) {
      console.log('✅ No duplicates found!')
    } else {
      console.log(`\n⚠️  Found ${duplicateCount} jerseys with duplicates`)
      console.log('💡 Use deleteDuplicateJersey(jerseyId) to remove duplicates')
    }
    
  } catch (error) {
    console.error('Error:', error)
  }
}

/**
 * Delete a specific jersey by ID
 * 
 * Usage:
 * (async () => {
 *   const { deleteDuplicateJersey } = await import('/src/lib/migrate-categories.ts');
 *   await deleteDuplicateJersey('jersey-id-here');
 * })()
 */

export async function deleteDuplicateJersey(jerseyId: string) {
  try {
    const { deleteDoc } = await import('firebase/firestore')
    await deleteDoc(doc(db, 'jerseys', jerseyId))
    console.log(`✅ Deleted jersey with ID: ${jerseyId}`)
  } catch (error) {
    console.error('Error deleting jersey:', error)
  }
}
