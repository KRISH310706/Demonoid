import { useRestockHistory } from '@/hooks/useRestockHistory'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, Package } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

export function RestockHistory() {
  const { restockHistory, loading, error } = useRestockHistory()

  if (loading) {
    return (
      <Card className="glass border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Package className="h-5 w-5 text-primary" />
            Restock History
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="glass border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Package className="h-5 w-5 text-primary" />
            Restock History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive text-xs sm:text-sm">{error}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
          <Package className="h-5 w-5 text-primary" />
          Recent Restocks
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm">Latest inventory additions</CardDescription>
      </CardHeader>

      <CardContent>
        {restockHistory.length === 0 ? (
          <p className="text-muted-foreground text-xs sm:text-sm text-center py-8">
            No restocks yet. Start adding inventory!
          </p>
        ) : (
          <div className="space-y-2 sm:space-y-3 max-h-[600px] overflow-y-auto">
            {restockHistory.map((restock) => (
              <div
                key={restock.id}
                className="p-2 sm:p-3 rounded-lg bg-secondary/30 border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 sm:gap-3 mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-xs sm:text-sm truncate">{restock.jerseyName}</p>
                    <p className="text-xs text-muted-foreground truncate">{restock.supplierName}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-xs sm:text-sm text-foreground">
                      {formatCurrency(restock.purchaseCost * restock.quantityAdded)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {restock.quantityAdded}x {restock.size}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-1 sm:gap-2 flex-wrap">
                  <div className="flex items-center gap-1 sm:gap-2">
                    {restock.category && (
                      <Badge variant="outline" className="text-xs">
                        {restock.category}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      ₹{restock.purchaseCost}/unit
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(restock.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
