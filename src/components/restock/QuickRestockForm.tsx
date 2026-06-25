import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Loader2, Package, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { formatCurrency } from '@/lib/utils'
import { addRestock } from '@/lib/restock'
import { useJerseys } from '@/hooks/useJerseys'
import type { Jersey, JerseySize, JerseyCategory } from '@/types'

const restockSchema = z.object({
  category: z.string().optional(),
  jerseyId: z.string().min(1, 'Please select a jersey'),
  size: z.string().min(1, 'Please select a size'),
  quantityAdded: z.string().min(1, 'Quantity is required').refine((val) => parseInt(val) > 0, {
    message: 'Quantity must be greater than 0',
  }),
  purchaseCost: z.string().min(1, 'Purchase cost is required').refine((val) => parseFloat(val) > 0, {
    message: 'Purchase cost must be greater than 0',
  }),
  supplierName: z.string().optional(),
})

type RestockFormData = z.infer<typeof restockSchema>

const JERSEY_CATEGORIES: JerseyCategory[] = ['Player Version', 'Set', 'Retro Kit']

export function QuickRestockForm() {
  const { jerseys: allJerseys } = useJerseys()
  const [selectedJersey, setSelectedJersey] = useState<Jersey | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [restockSuccess, setRestockSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RestockFormData>({
    resolver: zodResolver(restockSchema),
    defaultValues: {
      category: '',
      jerseyId: '',
      size: '',
      quantityAdded: '1',
      purchaseCost: '',
      supplierName: '',
    },
  })

  const watchCategory = watch('category')
  const watchJerseyId = watch('jerseyId')
  const watchSize = watch('size')
  const watchQuantityAdded = watch('quantityAdded')
  const watchPurchaseCost = watch('purchaseCost')

  // Group jerseys by category for display (if category is selected)
  const jerseysInCategory = watchCategory
    ? allJerseys.filter(jersey => jersey.category === watchCategory)
    : allJerseys

  // Update selected jersey when jersey selection changes
  useEffect(() => {
    if (watchJerseyId && allJerseys.length > 0) {
      const jersey = allJerseys.find((j) => j.id === watchJerseyId)
      if (jersey) {
        setSelectedJersey(jersey)
        setValue('size', '')
      }
    } else {
      setSelectedJersey(null)
      setValue('size', '')
    }
  }, [watchJerseyId, allJerseys, setValue])

  // Reset jersey selection when category changes
  useEffect(() => {
    // Clear jersey and size when category changes
    setValue('jerseyId', '')
    setValue('size', '')
    setSelectedJersey(null)
  }, [watchCategory, setValue])

  const onSubmit = async (data: RestockFormData) => {
    if (!selectedJersey) return

    try {
      setIsSubmitting(true)
      setRestockSuccess(false)

      const quantity = parseInt(data.quantityAdded)
      const size = data.size as JerseySize
      const cost = parseFloat(data.purchaseCost)

      // Add restock record
      await addRestock({
        jerseyId: selectedJersey.id,
        jerseyName: selectedJersey.jerseyName,
        category: selectedJersey.category,
        size,
        quantityAdded: quantity,
        purchaseCost: cost,
        supplierName: data.supplierName || 'Not specified',
      })

      toast.success('Restock added successfully!', {
        description: `${quantity}x ${selectedJersey.jerseyName} (${size}) - ${formatCurrency(cost * quantity)}`,
      })

      setRestockSuccess(true)
      reset()
      setSelectedJersey(null)

      // Reset success message after 3 seconds
      setTimeout(() => setRestockSuccess(false), 3000)
    } catch (error) {
      console.error('Error adding restock:', error)
      toast.error('Failed to add restock')
    } finally {
      setIsSubmitting(false)
    }
  }

  const calculateTotalCost = () => {
    if (!watchQuantityAdded || !watchPurchaseCost) return 0
    return parseFloat(watchPurchaseCost) * parseInt(watchQuantityAdded || '0')
  }

  return (
    <Card className="glass border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
          <Package className="h-5 w-5 text-primary" />
          Quick Restock
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm">Add new inventory by selecting category, jersey, size and details</CardDescription>
      </CardHeader>

      <CardContent>
        {restockSuccess && (
          <Alert className="mb-4 bg-success/10 border-success/50">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertDescription className="text-xs sm:text-sm text-success">
              Restock added successfully! Inventory updated.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
          {/* Step 1: Select Category */}
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="category" className="text-xs sm:text-sm">Step 1: Select Category (Optional)</Label>
            <Select value={watchCategory} onValueChange={(value) => setValue('category', value)} disabled={isSubmitting}>
              <SelectTrigger className="bg-secondary/50 text-xs sm:text-sm">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Jerseys</SelectItem>
                {JERSEY_CATEGORIES.map((category) => {
                  const count = allJerseys.filter(j => j.category === category).length
                  return (
                    <SelectItem key={category} value={category}>
                      {category} ({count})
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Step 2: Select Jersey */}
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="jerseyId" className="text-xs sm:text-sm">Step 2: Select Jersey *</Label>
            <Select value={watchJerseyId} onValueChange={(value) => setValue('jerseyId', value)} disabled={isSubmitting}>
              <SelectTrigger className="bg-secondary/50 text-xs sm:text-sm">
                <SelectValue placeholder="Choose a jersey" />
              </SelectTrigger>
              <SelectContent>
                {jerseysInCategory.length === 0 ? (
                  <div className="p-2 text-xs sm:text-sm text-muted-foreground text-center">
                    No jerseys available
                  </div>
                ) : (
                  jerseysInCategory.map((jersey) => {
                    const totalStock = Object.values(jersey.inventory).reduce((a, b) => a + b, 0)
                    return (
                      <SelectItem key={jersey.id} value={jersey.id}>
                        {jersey.jerseyName} {jersey.category ? `(${jersey.category})` : ''} - {formatCurrency(jersey.costPrice)}/unit
                        {totalStock === 0 && ' (No stock)'}
                      </SelectItem>
                    )
                  })
                )}
              </SelectContent>
            </Select>
            {errors.jerseyId && (
              <p className="text-xs sm:text-sm text-destructive">{errors.jerseyId.message}</p>
            )}
          </div>

          {/* Jersey Details */}
          {selectedJersey && (
            <div className="p-3 sm:p-4 rounded-lg bg-secondary/30 space-y-1.5 sm:space-y-2">
              {selectedJersey.category && (
                <div className="flex justify-between items-center text-xs sm:text-sm">
                  <span className="text-muted-foreground">Category:</span>
                  <Badge variant="outline" className="font-medium text-xs">{selectedJersey.category}</Badge>
                </div>
              )}
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">League:</span>
                <span className="font-medium">{selectedJersey.league}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Season:</span>
                <span className="font-medium">{selectedJersey.season}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Cost Price:</span>
                <span className="font-medium">{formatCurrency(selectedJersey.costPrice)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Selling Price:</span>
                <span className="font-medium">{formatCurrency(selectedJersey.sellingPrice)}</span>
              </div>
            </div>
          )}

          {/* Step 3: Select Size */}
          {selectedJersey && (
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="size" className="text-xs sm:text-sm">Step 3: Select Size *</Label>
              <Select value={watchSize} onValueChange={(value) => setValue('size', value)} disabled={isSubmitting}>
                <SelectTrigger className="bg-secondary/50 text-xs sm:text-sm">
                  <SelectValue placeholder="Choose a size" />
                </SelectTrigger>
                <SelectContent>
                  {(['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'] as JerseySize[]).map((size) => {
                    const stock = selectedJersey.inventory?.[size] || 0
                    return (
                      <SelectItem key={size} value={size}>
                        {size} ({stock} currently in stock)
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
              {errors.size && (
                <p className="text-xs sm:text-sm text-destructive">{errors.size.message}</p>
              )}
            </div>
          )}

          {/* Step 4: Quantity (only visible after size selected) */}
          {watchSize && selectedJersey && (
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="quantityAdded" className="text-xs sm:text-sm">Step 4: Enter Quantity to Add *</Label>
              <Input
                id="quantityAdded"
                type="number"
                min="1"
                placeholder="1"
                className="bg-secondary/50 text-xs sm:text-sm"
                disabled={isSubmitting}
                {...register('quantityAdded')}
              />
              {errors.quantityAdded && (
                <p className="text-xs sm:text-sm text-destructive">{errors.quantityAdded.message}</p>
              )}
            </div>
          )}

          {/* Step 5: Purchase Cost (only visible after quantity) */}
          {watchQuantityAdded && parseInt(watchQuantityAdded) > 0 && selectedJersey && (
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="purchaseCost" className="text-xs sm:text-sm">Step 5: Purchase Cost Per Unit (₹) *</Label>
              <Input
                id="purchaseCost"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                className="bg-secondary/50 text-xs sm:text-sm"
                disabled={isSubmitting}
                {...register('purchaseCost')}
              />
              {errors.purchaseCost && (
                <p className="text-xs sm:text-sm text-destructive">{errors.purchaseCost.message}</p>
              )}
            </div>
          )}

          {/* Step 6: Supplier Name (only visible after cost) */}
          {watchPurchaseCost && parseFloat(watchPurchaseCost) > 0 && (
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="supplierName" className="text-xs sm:text-sm">Step 6: Supplier Name (Optional)</Label>
              <Input
                id="supplierName"
                type="text"
                placeholder="Enter supplier name (optional)"
                className="bg-secondary/50 text-xs sm:text-sm"
                disabled={isSubmitting}
                {...register('supplierName')}
              />
              {errors.supplierName && (
                <p className="text-xs sm:text-sm text-destructive">{errors.supplierName.message}</p>
              )}
            </div>
          )}

          {/* Restock Summary */}
          {selectedJersey && watchQuantityAdded && watchPurchaseCost && (
            <div className="p-3 sm:p-4 rounded-lg bg-primary/10 border border-primary/30 space-y-1.5 sm:space-y-2">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium">Quantity:</span>
                <span className="font-semibold">{watchQuantityAdded} units</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium">Unit Cost:</span>
                <span className="font-semibold">{formatCurrency(parseFloat(watchPurchaseCost))}</span>
              </div>
              <div className="flex justify-between border-t border-primary/20 pt-2 text-xs sm:text-sm">
                <span className="font-bold">Total Cost:</span>
                <span className="text-base sm:text-lg font-bold text-foreground">
                  {formatCurrency(calculateTotalCost())}
                </span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-black font-semibold text-xs sm:text-sm"
            disabled={isSubmitting || !selectedJersey || !watchSize || !watchQuantityAdded || !watchPurchaseCost}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-1 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4 animate-spin" />
                Adding Restock...
              </>
            ) : (
              <>
                <Package className="mr-1 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4" />
                Add Restock
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
