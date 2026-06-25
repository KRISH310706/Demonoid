import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'

/**
 * Diagnose jersey data in Firebase
 * Check what categories exist and what values they have
 */
export async function diagnoseJerseyData() {
  try {
    console.log('🔍 Diagnosing Jersey Data...\n')
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    console.log(`📊 Total Jerseys: ${snapshot.docs.length}\n`)
    
    const categories = new Map<string, number>()
    const jerseysByCategory: { [key: string]: string[] } = {}
    
    snapshot.docs.forEach((doc, index) => {
      const data = doc.data()
      const category = data.category || 'NO CATEGORY'
      
      // Count categories
      categories.set(category, (categories.get(category) || 0) + 1)
      
      // Group by category
      if (!jerseysByCategory[category]) {
        jerseysByCategory[category] = []
      }
      jerseysByCategory[category].push(data.jerseyName || 'Unknown')
      
      console.log(`${index + 1}. ${data.jerseyName}`)
      console.log(`   ID: ${doc.id}`)
      console.log(`   Category: "${data.category}" ${data.category ? '✅' : '❌'}`)
      console.log(`   League: ${data.league}`)
      console.log(`   Season: ${data.season}`)
      console.log(`   Stock: ${Object.values(data.inventory || {}).reduce((a: number, b: any) => a + b, 0)}`)
      console.log('---\n')
    })
    
    console.log('\n📈 Category Summary:')
    console.log('====================')
    Array.from(categories.entries()).forEach(([cat, count]) => {
      console.log(`${cat}: ${count} jerseys`)
      console.log(`  - ${jerseysByCategory[cat].join(', ')}`)
    })
    
    return {
      total: snapshot.docs.length,
      categories: Object.fromEntries(categories),
      jerseysByCategory
    }
  } catch (error) {
    console.error('❌ Diagnostic error:', error)
    throw error
  }
}

/**
 * Check which jerseys are missing category or have invalid category
 */
export async function checkInvalidCategories() {
  try {
    console.log('🔎 Checking Invalid Categories...\n')
    
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    const validCategories = ['Player Version', 'Set', 'Retro Kit']
    const invalid: Array<{ name: string; id: string; category: string }> = []
    const empty: Array<{ name: string; id: string }> = []
    
    snapshot.docs.forEach(doc => {
      const data = doc.data()
      const category = data.category
      
      if (!category) {
        empty.push({ name: data.jerseyName, id: doc.id })
      } else if (!validCategories.includes(category)) {
        invalid.push({ name: data.jerseyName, id: doc.id, category })
      }
    })
    
    if (empty.length > 0) {
      console.log(`⚠️  ${empty.length} jerseys with EMPTY category:`)
      empty.forEach(j => console.log(`   - ${j.name} (${j.id})`))
    }
    
    if (invalid.length > 0) {
      console.log(`⚠️  ${invalid.length} jerseys with INVALID category:`)
      invalid.forEach(j => console.log(`   - ${j.name}: "${j.category}" (${j.id})`))
    }
    
    if (empty.length === 0 && invalid.length === 0) {
      console.log('✅ All jerseys have valid categories!')
    }
    
    return { empty, invalid }
  } catch (error) {
    console.error('❌ Error checking categories:', error)
    throw error
  }
}

/**
 * Compare what the app sees vs what's in Firebase
 */
export async function compareAppVsFirebase() {
  try {
    console.log('🔄 Comparing App Data vs Firebase...\n')
    
    // Get from Firebase
    const jerseysRef = collection(db, 'jerseys')
    const snapshot = await getDocs(jerseysRef)
    
    console.log('📦 Firebase Data:')
    console.log(`Total documents: ${snapshot.docs.length}`)
    
    const firebaseJerseys = snapshot.docs.map(doc => ({
      id: doc.id,
      name: doc.data().jerseyName,
      category: doc.data().category || 'EMPTY',
      league: doc.data().league,
      inventory: Object.keys(doc.data().inventory || {}).length > 0 ? 'Has stock' : 'No stock'
    }))
    
    console.table(firebaseJerseys)
    
    return firebaseJerseys
  } catch (error) {
    console.error('❌ Comparison error:', error)
    throw error
  }
}
