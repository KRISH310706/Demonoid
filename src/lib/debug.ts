import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'

export async function debugFirestoreData() {
  console.log('=== FIRESTORE DIAGNOSTIC ===\n')
  
  try {
    // Get all jerseys
    const jerseysSnapshot = await getDocs(collection(db, 'jerseys'))
    
    console.log(`Found ${jerseysSnapshot.docs.length} jerseys in Firestore\n`)
    
    jerseysSnapshot.docs.forEach((doc, index) => {
      const data = doc.data()
      console.log(`\n[Jersey ${index + 1}]`)
      console.log('ID:', doc.id)
      console.log('Jersey Name:', data.jerseyName)
      console.log('Category:', data.category)
      console.log('League:', data.league)
      console.log('Season:', data.season)
      console.log('Inventory Object:', data.inventory)
      console.log('Inventory Type:', typeof data.inventory)
      console.log('Inventory Keys:', Object.keys(data.inventory || {}))
      
      if (data.inventory) {
        console.log('Inventory Values:')
        Object.entries(data.inventory).forEach(([size, stock]) => {
          console.log(`  ${size}: ${stock} (type: ${typeof stock})`)
        })
      }
      
      console.log('---')
    })
    
    console.log('\n=== END DIAGNOSTIC ===')
  } catch (error) {
    console.error('Error reading Firestore:', error)
  }
}

export async function debugCategoryFilter() {
  console.log('=== CATEGORY FILTER DIAGNOSTIC ===\n')
  
  try {
    const jerseysSnapshot = await getDocs(collection(db, 'jerseys'))
    
    const categories = new Map<string, number>()
    
    jerseysSnapshot.docs.forEach(doc => {
      const data = doc.data()
      const category = data.category || 'MISSING'
      categories.set(category, (categories.get(category) || 0) + 1)
    })
    
    console.log('Categories found:')
    categories.forEach((count, category) => {
      console.log(`  "${category}": ${count} jersey(ies)`)
    })
    
    console.log('\n=== END DIAGNOSTIC ===')
  } catch (error) {
    console.error('Error:', error)
  }
}

export async function debugSpecificJersey(jerseyName: string) {
  console.log(`=== DETAILED DIAGNOSTIC FOR: ${jerseyName} ===\n`)
  
  try {
    const jerseysSnapshot = await getDocs(collection(db, 'jerseys'))
    
    const jersey = jerseysSnapshot.docs.find(doc => 
      doc.data().jerseyName === jerseyName
    )
    
    if (!jersey) {
      console.log(`Jersey "${jerseyName}" not found`)
      return
    }
    
    const data = jersey.data()
    console.log('Full Jersey Data:')
    console.log(JSON.stringify(data, null, 2))
    
    console.log('\nInventory Structure:')
    if (data.inventory) {
      const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL']
      allSizes.forEach(size => {
        const stock = data.inventory[size]
        const available = typeof stock === 'number' && stock > 0
        console.log(`  ${size}: ${stock} ${available ? '✅' : '❌'}`)
      })
    } else {
      console.log('  NO INVENTORY OBJECT')
    }
    
    console.log('\n=== END DIAGNOSTIC ===')
  } catch (error) {
    console.error('Error:', error)
  }
}
