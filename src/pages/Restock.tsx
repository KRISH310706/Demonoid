import { QuickRestockForm } from '@/components/restock/QuickRestockForm'
import { RestockHistory } from '@/components/restock/RestockHistory'
import { Package } from 'lucide-react'

export default function Restock() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2 sm:gap-3">
          <Package className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
          Restock
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">
          Add new inventory and track restocking history
        </p>
      </div>

      {/* Content */}
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <QuickRestockForm />
        <RestockHistory />
      </div>
    </div>
  )
}
