import { useState } from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { Trash2, AlertTriangle, TrendingUp } from 'lucide-react'
import { useJerseys } from '@/hooks/useJerseys'
import { toast } from 'sonner'
import { EditJerseyDialog } from './EditJerseyDialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Jersey } from '@/types'

interface JerseyCardProps {
  jersey: Jersey
}

export function JerseyCard({ jersey }: JerseyCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const { deleteJersey } = useJerseys()

  const totalStock = Object.values(jersey.inventory).reduce((sum, qty) => sum + qty, 0)
  const profit = jersey.sellingPrice - jersey.costPrice
  const isLowStock = totalStock <= jersey.alertLevel

  const availableSizes = Object.entries(jersey.inventory)
    .filter(([, qty]) => qty > 0)
    .map(([size]) => size)

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      await deleteJersey(jersey.id)
      toast.success('Jersey deleted successfully')
      setShowDeleteDialog(false)
    } catch (error) {
      toast.error('Failed to delete jersey')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <Card className="glass border-border hover:border-primary/20 transition-all overflow-hidden group">
        {/* Image */}
        <div className="relative h-48 bg-secondary/50 overflow-hidden">
          <img
            src={jersey.imageUrl}
            alt={jersey.jerseyName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/400x300?text=No+Image'
            }}
          />
          {isLowStock && (
            <div className="absolute top-2 right-2">
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                Low Stock
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="p-4 space-y-3">
          {/* Title */}
          <div>
            <h3 className="font-semibold text-foreground text-lg line-clamp-1">
              {jersey.jerseyName}
            </h3>
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {jersey.league} • {jersey.season}
              </p>
              <Badge variant="outline" className="text-xs">
                {jersey.category}
              </Badge>
            </div>
          </div>

          {/* Details */}
          {jersey.playerName && (
            <div className="flex items-center justify-between text-sm">
              <Badge variant="outline">{jersey.playerName}</Badge>
            </div>
          )}

          {/* Pricing */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Selling Price</p>
              <p className="text-xl font-bold text-foreground">
                {formatCurrency(jersey.sellingPrice)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Profit</p>
              <p className="text-sm font-semibold text-success flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {formatCurrency(profit)}
              </p>
            </div>
          </div>

          {/* Stock Info */}
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Total Stock:</span>
              <span className={`text-sm font-bold ${isLowStock ? 'text-destructive' : 'text-foreground'}`}>
                {totalStock} units
              </span>
            </div>
            {availableSizes.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {availableSizes.map((size) => (
                  <Badge key={size} variant="secondary" className="text-xs">
                    {size}: {jersey.inventory[size as keyof typeof jersey.inventory]}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 flex gap-2">
          <EditJerseyDialog jersey={jersey} />
          <Button
            variant="destructive"
            size="sm"
            className="w-full"
            onClick={() => setShowDeleteDialog(true)}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </CardFooter>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{jersey.jerseyName}" from your inventory.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
