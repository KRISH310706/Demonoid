import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Loader2, ShoppingCart, CheckCircle2, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import { formatCurrency } from '@/lib/utils'
import { useJerseys } from '@/hooks/useJerseys'
import type { Jersey, JerseySize, JerseyCategory } from '@/types'

const saleSchema = z.object({
  category: z.string().optional(),
  jerseyId: z.string().min(1, 'Please select a jersey'),
  size: z.string().min(1, 'Please select a size'),
  quantity: z.string().min(1, 'Quantity is required').refine((val) => parseInt(val) > 0, {
    message: 'Quantity must be greater than 0',
  }),
})

type SaleFormData = z.infer<typeof saleSchema>

const JERSEY_CATEGORIES: JerseyCategory[] = ['Player Version', 'Set', 'Retro Kit']

export function QuickSaleForm() {
  const { jerseys: allJerseys } = useJerseys()
  const [selectedJersey, setSelectedJersey] = useState<Jersey | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saleSuccess, setSaleSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SaleFormData>({
    resolver: zodResolver(saleSchema),
    defaultValues: {
      category: '',
      jerseyId: '',
      size: '',
      quantity: '1',
    },
  })

  const watchCategory = watch('category')
  const watchJerseyId = watch('jerseyId')
  const watchSize = watch('size')
  const watchQuantity = watch('quantity')

  // Filter jerseys by selected category - show all if no category selected
  const filteredJerseys = allJerseys
  
  // Group jerseys by category for display (if category is selected)
  const jerseysInCategory = watchCategory
    ? allJerseys.filter(jersey => jersey.category === watchCategory)
    : allJerseys

  // Update selected jersey when jersey selection changes
  useEffect(() => {
    if (watchJerseyId && filteredJerseys.length > 0) {
      const jersey = filteredJerseys.find((j) => j.id === watchJerseyId)
      if (jersey) {
        setSelectedJersey(jersey)
        setValue('size', '')
      }
    } else {
      setSelectedJersey(null)
      setValue('size', '')
    }
  }, [watchJerseyId, filteredJerseys, setValue])

  // Reset jersey selection when category changes
  useEffect(() => {
    // Clear jersey and size when category changes
    setValue('jerseyId', '')
    setValue('size', '')
    setSelectedJersey(null)
  }, [watchCategory, setValue])

  const onSubmit = async (data: SaleFormData) => {
    if (!selectedJersey) return

    try {
      setIsSubmitting(true)
      setSaleSuccess(false)

      const quantity = parseInt(data.quantity)
      const size = data.size as JerseySize

      // Validate stock availability
      if (selectedJersey.inventory[size] < quantity) {
        toast.error(`Insufficient stock! Only ${selectedJersey.inventory[size]} units available in size ${size}`)
        return
      }

      // Calculate totals
      const totalRevenue = selectedJersey.sellingPrice * quantity
      const totalProfit = (selectedJersey.sellingPrice - selectedJersey.costPrice) * quantity

      // Create sale record
      await addDoc(collection(db, 'sales'), {
        jerseyId: selectedJersey.id,
        jerseyName: selectedJersey.jerseyName,
        teamName: selectedJersey.teamName,
        category: selectedJersey.category,
        size,
        quantity,
        costPrice: selectedJersey.costPrice,
        sellingPrice: selectedJersey.sellingPrice,
        totalRevenue,
        totalProfit,
        saleDate: new Date(),
        createdAt: serverTimestamp(),
      })

      // Update inventory
      const jerseyRef = doc(db, 'jerseys', selectedJersey.id)
      const updatedInventory = {
        ...selectedJersey.inventory,
        [size]: selectedJersey.inventory[size] - quantity,
      }

      await updateDoc(jerseyRef, {
        inventory: updatedInventory,
        updatedAt: serverTimestamp(),
      })

      toast.success('Sale recorded successfully!', {
        description: `${quantity}x ${selectedJersey.jerseyName} (${size}) - ${formatCurrency(totalRevenue)}`,
      })

      setSaleSuccess(true)
      reset()
      setSelectedJersey(null)

      // Reset success message after 3 seconds
      setTimeout(() => setSaleSuccess(false), 3000)
    } catch (error) {
      console.error('Error recording sale:', error)
      toast.error('Failed to record sale')
    } finally {
      setIsSubmitting(false)
    }
  }

  const calculateTotal = () => {
    if (!selectedJersey || !watchQuantity) return 0
    return selectedJersey.sellingPrice * parseInt(watchQuantity || '0')
  }

  const calculateProfit = () => {
    if (!selectedJersey || !watchQuantity) return 0
    return (selectedJersey.sellingPrice - selectedJersey.costPrice) * parseInt(watchQuantity || '0')
  }

  return (
    <Card className="glass border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-primary" />
          Quick Sale
        </CardTitle>
        <CardDescription>Select category, jersey, size and complete sale</CardDescription>
      </CardHeader>

      <CardContent>
        {saleSuccess && (
          <Alert className="mb-4 bg-success/10 border-success/50">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertDescription className="text-success">
              Sale recorded successfully! Inventory updated.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Step 1: Select Category (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="category">Step 1: Select Category (Optional)</Label>
            <Select value={watchCategory} onValueChange={(value) => setValue('category', value)} disabled={isSubmitting}>
              <SelectTrigger className="bg-secondary/50">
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
          <div className="space-y-2">
            <Label htmlFor="jerseyId">Step 2: Select Jersey *</Label>
            <Select value={watchJerseyId} onValueChange={(value) => setValue('jerseyId', value)} disabled={isSubmitting}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue placeholder="Choose a jersey" />
              </SelectTrigger>
              <SelectContent>
                {jerseysInCategory.length === 0 ? (
                  <div className="p-2 text-sm text-muted-foreground text-center">
                    No jerseys available
                  </div>
                ) : (
                  jerseysInCategory.map((jersey) => {
                    const totalStock = Object.values(jersey.inventory).reduce((a, b) => a + b, 0)
                    return (
                      <SelectItem key={jersey.id} value={jersey.id} disabled={totalStock === 0}>
                        {jersey.jerseyName} {jersey.category ? `(${jersey.category})` : ''} - {formatCurrency(jersey.sellingPrice)}
                        {totalStock === 0 && ' (Out of stock)'}
                      </SelectItem>
                    )
                  })
                )}
              </SelectContent>
            </Select>
            {errors.jerseyId && (
              <p className="text-sm text-destructive">{errors.jerseyId.message}</p>
            )}
          </div>

          {/* Jersey Details */}
          {selectedJersey && (
            <div className="p-4 rounded-lg bg-secondary/30 space-y-2">
              {selectedJersey.category && (
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Category:</span>
                  <Badge variant="outline" className="font-medium">{selectedJersey.category}</Badge>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">League:</span>
                <span className="font-medium">{selectedJersey.league}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Season:</span>
                <span className="font-medium">{selectedJersey.season}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price:</span>
                <span className="font-medium">{formatCurrency(selectedJersey.sellingPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Profit per unit:</span>
                <span className="font-medium text-success">
                  {formatCurrency(selectedJersey.sellingPrice - selectedJersey.costPrice)}
                </span>
              </div>
            </div>
          )}

          {/* Step 3: Select Size - Show ALL sizes */}
          {selectedJersey && (
            <div className="space-y-2">
              <Label htmlFor="size">Step 3: Select Size *</Label>
              <Select value={watchSize} onValueChange={(value) => setValue('size', value)} disabled={isSubmitting}>
                <SelectTrigger className="bg-secondary/50">
                  <SelectValue placeholder="Choose a size" />
                </SelectTrigger>
                <SelectContent>
                  {(['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'] as JerseySize[]).map((size) => {
                    const stock = selectedJersey.inventory?.[size] || 0
                    const isInStock = stock > 0
                    return (
                      <SelectItem key={size} value={size} disabled={!isInStock}>
                        {size} {isInStock ? `(${stock} in stock)` : '(Out of stock)'}
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
              {errors.size && (
                <p className="text-sm text-destructive">{errors.size.message}</p>
              )}
            </div>
          )}

          {/* Step 4: Quantity (only visible after size selected) */}
          {watchSize && selectedJersey && (
            <div className="space-y-2">
              <Label htmlFor="quantity">Step 4: Enter Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                max={selectedJersey.inventory[watchSize as JerseySize]}
                placeholder="1"
                className="bg-secondary/50"
                disabled={isSubmitting}
                {...register('quantity')}
              />
              {errors.quantity && (
                <p className="text-sm text-destructive">{errors.quantity.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Available: {selectedJersey.inventory[watchSize as JerseySize]} units
              </p>
            </div>
          )}

          {/* Sale Summary */}
          {selectedJersey && watchQuantity && parseInt(watchQuantity) > 0 && (
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Total Revenue:</span>
                <span className="text-lg font-bold text-foreground">
                  {formatCurrency(calculateTotal())}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Total Profit:</span>
                <span className="text-lg font-bold text-success">
                  +{formatCurrency(calculateProfit())}
                </span>
              </div>
            </div>
          )}

          {/* Stock Warning */}
          {watchSize && selectedJersey && parseInt(watchQuantity || '0') > selectedJersey.inventory[watchSize as JerseySize] && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Insufficient stock! Only {selectedJersey.inventory[watchSize as JerseySize]} units available in size {watchSize}
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-black font-semibold"
            disabled={isSubmitting || !selectedJersey || !watchSize}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Recording Sale...
              </>
            ) : (
              <>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Complete Sale
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
