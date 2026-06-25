import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Calendar } from 'lucide-react'
import { useSalesAnalytics } from '@/hooks/useSalesAnalytics'
import { formatCurrency } from '@/lib/utils'

type TimeRange = '7days' | '30days' | '90days' | 'all'

const COLORS = ['#FFD700', '#22C55E', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6']

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('30days')
  const { revenueData, topTeams, topPlayers, topSizes, bestSellingJerseys, worstSellingJerseys } =
    useSalesAnalytics(timeRange)

  // Calculate additional metrics
  const avgSaleValue = revenueData.length > 0
    ? revenueData.reduce((sum, day) => sum + day.revenue, 0) / revenueData.length
    : 0

  const totalProfit = revenueData.reduce((sum, day) => sum + day.profit, 0)
  const totalRevenue = revenueData.reduce((sum, day) => sum + day.revenue, 0)
  const profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(2) : '0'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground mt-1">Track your business performance</p>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <Select value={timeRange} onValueChange={(value) => setTimeRange(value as TimeRange)}>
            <SelectTrigger className="w-40 bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground mt-1">In {timeRange}</p>
          </CardContent>
        </Card>

        <Card className="glass border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{formatCurrency(totalProfit)}</div>
            <p className="text-xs text-muted-foreground mt-1">In {timeRange}</p>
          </CardContent>
        </Card>

        <Card className="glass border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Profit Margin</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{profitMargin}%</div>
            <p className="text-xs text-muted-foreground mt-1">Profitability ratio</p>
          </CardContent>
        </Card>

        <Card className="glass border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Sale Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(avgSaleValue)}</div>
            <p className="text-xs text-muted-foreground mt-1">Per transaction</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Daily revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #FFD700' }}
                  formatter={(value) => formatCurrency(value as number)}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#FFD700"
                  strokeWidth={2}
                  dot={{ fill: '#FFD700', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Profit Trend */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Profit Trend</CardTitle>
            <CardDescription>Daily profit over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #22C55E' }}
                  formatter={(value) => formatCurrency(value as number)}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#22C55E"
                  strokeWidth={2}
                  dot={{ fill: '#22C55E', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Selling Teams */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Top Selling Teams</CardTitle>
            <CardDescription>Most popular teams by sales</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topTeams}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="team" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #FFD700' }} />
                <Bar dataKey="sales" fill="#FFD700" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Selling Players */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Top Selling Players</CardTitle>
            <CardDescription>Most requested player jerseys</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topPlayers}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="player" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #3B82F6' }} />
                <Bar dataKey="sales" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Size Distribution */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Size Distribution</CardTitle>
            <CardDescription>Sales by size</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={topSizes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, sales }) => `${name}: ${sales}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="sales"
                >
                  {topSizes.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => value} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Best Selling Jerseys */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Best Selling Jerseys</CardTitle>
            <CardDescription>Top 5 revenue generators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {bestSellingJerseys.map((jersey, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-secondary/30 rounded">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <div>
                      <p className="text-sm font-medium">{jersey.name}</p>
                      <p className="text-xs text-muted-foreground">{jersey.sales} sold</p>
                    </div>
                  </div>
                  <p className="font-semibold text-primary">{formatCurrency(jersey.revenue)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Worst Selling Jerseys */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Underperforming Jerseys</CardTitle>
            <CardDescription>Low performing products</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {worstSellingJerseys.map((jersey, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-secondary/30 rounded">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive/50" />
                    <div>
                      <p className="text-sm font-medium">{jersey.name}</p>
                      <p className="text-xs text-muted-foreground">{jersey.sales} sold</p>
                    </div>
                  </div>
                  <p className="font-semibold text-destructive">{formatCurrency(jersey.revenue)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
