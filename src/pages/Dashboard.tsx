import { StatCard } from '@/components/dashboard/StatCard'
import { RecentSales } from '@/components/dashboard/RecentSales'
import { useDashboardStats } from '@/hooks/useDashboardStats'
import { formatCurrency } from '@/lib/utils'
import {
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Package,
  ShoppingCart,
  Trophy,
  Warehouse,
  Activity,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

export default function Dashboard() {
  const stats = useDashboardStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Activity className="h-8 w-8 text-primary" />
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Real-time overview of your store performance
        </p>
      </div>

      {/* Error Alert */}
      {stats.error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{stats.error}</AlertDescription>
        </Alert>
      )}

      {/* Stats Grid - Row 1 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(stats.todayRevenue)}
          icon={DollarSign}
          description="Total sales today"
          loading={stats.loading}
        />
        <StatCard
          title="Today's Profit"
          value={formatCurrency(stats.todayProfit)}
          icon={TrendingUp}
          description="Net profit today"
          loading={stats.loading}
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(stats.monthlyRevenue)}
          icon={ShoppingBag}
          description="This month's sales"
          loading={stats.loading}
        />
        <StatCard
          title="Monthly Profit"
          value={formatCurrency(stats.monthlyProfit)}
          icon={TrendingUp}
          description="This month's profit"
          loading={stats.loading}
        />
      </div>

      {/* Stats Grid - Row 2 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Jerseys"
          value={stats.totalJerseys}
          icon={Package}
          description="Unique products"
          loading={stats.loading}
        />
        <StatCard
          title="Total Stock"
          value={stats.totalStock}
          icon={Warehouse}
          description="Items in inventory"
          loading={stats.loading}
        />
        <StatCard
          title="Total Sales"
          value={stats.totalSales}
          icon={ShoppingCart}
          description="All-time transactions"
          loading={stats.loading}
        />
        <StatCard
          title="Best Seller"
          value={stats.bestSellingJersey || 'No sales yet'}
          icon={Trophy}
          description="Top jersey this month"
          loading={stats.loading}
          className={stats.bestSellingJersey ? '' : 'opacity-60'}
        />
      </div>

      {/* Charts and Recent Sales */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Recent Sales */}
        <RecentSales />

        {/* Quick Stats Card */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Quick Overview
            </CardTitle>
            <CardDescription>Key metrics at a glance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
              <span className="text-sm font-medium text-muted-foreground">
                Average Sale Value
              </span>
              <span className="text-lg font-bold text-foreground">
                {stats.totalSales > 0
                  ? formatCurrency(stats.monthlyRevenue / stats.totalSales)
                  : formatCurrency(0)}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
              <span className="text-sm font-medium text-muted-foreground">
                Profit Margin
              </span>
              <span className="text-lg font-bold text-success">
                {stats.monthlyRevenue > 0
                  ? ((stats.monthlyProfit / stats.monthlyRevenue) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
              <span className="text-sm font-medium text-muted-foreground">
                Stock Value
              </span>
              <span className="text-lg font-bold text-foreground">
                {formatCurrency(stats.totalStock * 50)} {/* Avg estimate */}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
              <span className="text-sm font-medium text-muted-foreground">
                Avg. Stock per Jersey
              </span>
              <span className="text-lg font-bold text-foreground">
                {stats.totalJerseys > 0
                  ? Math.round(stats.totalStock / stats.totalJerseys)
                  : 0} units
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Coming Soon Banner */}
      <Card className="glass border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Charts & Analytics Coming Soon
              </h3>
              <p className="text-sm text-muted-foreground">
                Revenue trends, top sellers, and performance charts will be added in the next update
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
