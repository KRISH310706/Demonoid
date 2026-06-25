import { useState } from 'react'
import { AddJerseyDialog } from '@/components/jersey/AddJerseyDialog'
import { JerseyCard } from '@/components/jersey/JerseyCard'
import { useJerseys } from '@/hooks/useJerseys'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ShirtIcon, AlertCircle, Package } from 'lucide-react'
import type { JerseyCategory } from '@/types'

export default function JerseyManagement() {
  const { jerseys, loading, error } = useJerseys()
  const [activeTab, setActiveTab] = useState<'all' | JerseyCategory>('all')

  // Filter jerseys based on active tab
  const filteredJerseys = activeTab === 'all' 
    ? jerseys 
    : jerseys.filter(jersey => jersey.category === activeTab)

  const getCategoryCount = (category: 'all' | JerseyCategory) => {
    if (category === 'all') return jerseys.length
    return jerseys.filter(jersey => jersey.category === category).length
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2 sm:gap-3">
            <ShirtIcon className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
            Jersey Management
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Manage your jersey inventory with size-based stock
          </p>
        </div>
        <AddJerseyDialog />
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Category Tabs */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'all' | JerseyCategory)}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:w-auto">
          <TabsTrigger value="all" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-black">
            All ({getCategoryCount('all')})
          </TabsTrigger>
          <TabsTrigger value="Player Version" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-black">
            <span className="hidden sm:inline">Player Version</span>
            <span className="sm:hidden">Player</span> ({getCategoryCount('Player Version')})
          </TabsTrigger>
          <TabsTrigger value="Set" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-black">
            Set ({getCategoryCount('Set')})
          </TabsTrigger>
          <TabsTrigger value="Retro Kit" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-black">
            <span className="hidden sm:inline">Retro Kit</span>
            <span className="sm:hidden">Retro</span> ({getCategoryCount('Retro Kit')})
          </TabsTrigger>
        </TabsList>

        {/* Tab Content - All Categories */}
        <TabsContent value="all">
          {renderContent()}
        </TabsContent>

        <TabsContent value="Player Version">
          {renderContent()}
        </TabsContent>

        <TabsContent value="Set">
          {renderContent()}
        </TabsContent>

        <TabsContent value="Retro Kit">
          {renderContent()}
        </TabsContent>
      </Tabs>
    </div>
  )

  function renderContent() {
    // Loading State
    if (loading) {
      return (
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      )
    }

    // Empty State
    if (filteredJerseys.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-20 sm:h-24 w-20 sm:w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4 sm:mb-6">
            <Package className="h-10 sm:h-12 w-10 sm:w-12 text-primary" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
            {activeTab === 'all' ? 'No Jerseys Yet' : `No ${activeTab} Jerseys`}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground mb-6 max-w-sm">
            {activeTab === 'all' 
              ? 'Start by adding your first jersey to the inventory. Click the "Add Jersey" button above.'
              : `No jerseys found in the ${activeTab} category. Add one using the "Add Jersey" button above.`
            }
          </p>
          <AddJerseyDialog />
        </div>
      )
    }

    // Jersey Grid
    return (
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredJerseys.map((jersey) => (
          <JerseyCard key={jersey.id} jersey={jersey} />
        ))}
      </div>
    )
  }
}
