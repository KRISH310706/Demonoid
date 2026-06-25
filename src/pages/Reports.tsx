import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { FileText, Download, Calendar } from 'lucide-react'
import { toast } from 'sonner'
import { formatCurrency } from '@/lib/utils'
import { useReportsData } from '@/hooks/useReportsData'

type ReportType = 'daily' | 'weekly' | 'monthly'
type ExportFormat = 'csv' | 'json'

export default function ReportsPage() {
  const [reportType, setReportType] = useState<ReportType>('daily')
  const [exportFormat, setExportFormat] = useState<ExportFormat>('csv')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  const { dailyReport, weeklyReport, monthlyReport, loading } = useReportsData(reportType, selectedDate)

  const currentReport = reportType === 'daily' ? dailyReport : reportType === 'weekly' ? weeklyReport : monthlyReport

  const handleExport = () => {
    if (!currentReport) {
      toast.error('No report data available')
      return
    }

    const reportData = {
      type: reportType,
      generatedAt: new Date().toISOString(),
      ...currentReport,
    }

    if (exportFormat === 'csv') {
      exportToCSV(reportData)
    } else {
      exportToJSON(reportData)
    }

    toast.success(`Report exported as ${exportFormat.toUpperCase()}`)
  }

  const exportToCSV = (data: any) => {
    const headers = Object.keys(data).join(',')
    const values = Object.values(data)
      .map((v) => (typeof v === 'object' ? JSON.stringify(v) : v))
      .join(',')

    const csv = `${headers}\n${values}`
    downloadFile(csv, `report-${reportType}-${selectedDate}.csv`, 'text/csv')
  }

  const exportToJSON = (data: any) => {
    const json = JSON.stringify(data, null, 2)
    downloadFile(json, `report-${reportType}-${selectedDate}.json`, 'application/json')
  }

  const downloadFile = (content: string, filename: string, type: string) => {
    const element = document.createElement('a')
    element.setAttribute('href', `data:${type};charset=utf-8,${encodeURIComponent(content)}`)
    element.setAttribute('download', filename)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Reports</h1>
        <p className="text-muted-foreground mt-1">Generate and export business reports</p>
      </div>

      {/* Report Generator */}
      <Card className="glass border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Report Generator
          </CardTitle>
          <CardDescription>Select report type and date</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Report Type */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Report Type</label>
              <Select value={reportType} onValueChange={(value) => setReportType(value as ReportType)}>
                <SelectTrigger className="bg-secondary/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily Report</SelectItem>
                  <SelectItem value="weekly">Weekly Report</SelectItem>
                  <SelectItem value="monthly">Monthly Report</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <div className="flex items-center gap-2 bg-secondary/50 rounded-md px-3 py-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-sm"
                />
              </div>
            </div>

            {/* Export Format */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Export Format</label>
              <Select value={exportFormat} onValueChange={(value) => setExportFormat(value as ExportFormat)}>
                <SelectTrigger className="bg-secondary/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="json">JSON</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Export Button */}
          <Button
            onClick={handleExport}
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-black font-semibold"
          >
            <Download className="mr-2 h-4 w-4" />
            {loading ? 'Generating...' : 'Export Report'}
          </Button>
        </CardContent>
      </Card>

      {/* Report Summary */}
      {currentReport && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="glass border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{formatCurrency(currentReport.totalRevenue)}</div>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Profit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">{formatCurrency(currentReport.totalProfit)}</div>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentReport.totalSales}</div>
              </CardContent>
            </Card>

            <Card className="glass border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Profit Margin</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {currentReport.totalRevenue > 0
                    ? ((currentReport.totalProfit / currentReport.totalRevenue) * 100).toFixed(2)
                    : '0'}
                  %
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Report */}
          <Card className="glass border-border">
            <CardHeader>
              <CardTitle>Report Details</CardTitle>
              <CardDescription>Complete {reportType} report summary</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Top Products */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm">Top Products</h3>
                  <div className="space-y-2 bg-secondary/30 rounded-lg p-4">
                    {currentReport.topProducts && currentReport.topProducts.length > 0 ? (
                      currentReport.topProducts.map((product: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{product.name}</span>
                          <span className="font-medium">{product.sales} units</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground">No sales data</p>
                    )}
                  </div>
                </div>

                {/* Top Teams */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm">Top Teams</h3>
                  <div className="space-y-2 bg-secondary/30 rounded-lg p-4">
                    {currentReport.topTeams && currentReport.topTeams.length > 0 ? (
                      currentReport.topTeams.map((team: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{team.name}</span>
                          <span className="font-medium">{team.sales} units</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground">No sales data</p>
                    )}
                  </div>
                </div>

                {/* Size Distribution */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm">Size Distribution</h3>
                  <div className="space-y-2 bg-secondary/30 rounded-lg p-4">
                    {currentReport.sizeBreakdown && Object.entries(currentReport.sizeBreakdown).length > 0 ? (
                      Object.entries(currentReport.sizeBreakdown).map(([size, count]: [string, any]) => (
                        <div key={size} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{size}</span>
                          <span className="font-medium">{count} units</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground">No size data</p>
                    )}
                  </div>
                </div>

                {/* Category Breakdown */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm">Category Breakdown</h3>
                  <div className="space-y-2 bg-secondary/30 rounded-lg p-4">
                    {currentReport.categoryBreakdown && Object.entries(currentReport.categoryBreakdown).length > 0 ? (
                      Object.entries(currentReport.categoryBreakdown).map(([category, data]: [string, any]) => (
                        <div key={category} className="text-sm">
                          <p className="text-muted-foreground">{category}</p>
                          <p className="font-medium">{data.sales} units - {formatCurrency(data.revenue)}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground">No category data</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Export Info */}
              <Alert>
                <AlertDescription className="text-sm">
                  💡 Export this report to CSV or JSON for use in spreadsheets or external analysis tools.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </>
      )}

      {loading && (
        <Alert>
          <AlertDescription>Loading report data...</AlertDescription>
        </Alert>
      )}

      {!currentReport && !loading && (
        <Alert>
          <AlertDescription>Select a report type and date to view data</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
