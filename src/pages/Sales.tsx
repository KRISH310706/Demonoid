import { QuickSaleForm } from '@/components/sales/QuickSaleForm'
import { RecentSales } from '@/components/dashboard/RecentSales'
import { ShoppingCart } from 'lucide-react'

export default function Sales() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <ShoppingCart className="h-8 w-8 text-primary" />
          Sales
        </h1>
        <p className="text-muted-foreground mt-1">
          Process sales and track transactions
        </p>
      </div>

      {/* Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        <QuickSaleForm />
        <RecentSales />
      </div>
    </div>
  )
}
