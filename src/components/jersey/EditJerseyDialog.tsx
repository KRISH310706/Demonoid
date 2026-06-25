import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Edit2, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import type { Jersey, SizeInventory, JerseyCategory } from '@/types'

const jerseySchema = z.object({
  jerseyName: z.string().min(1, 'Jersey name is required'),
  category: z.string().min(1, 'Category is required'),
  league: z.string().min(1, 'League is required'),
  season: z.string().min(1, 'Season is required'),
  playerName: z.string().optional(),
  imageUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  costPrice: z.string().min(1, 'Cost price is required'),
  sellingPrice: z.string().min(1, 'Selling price is required'),
  alertLevel: z.string().min(1, 'Alert level is required'),
  XS: z.string().min(0),
  S: z.string().min(0),
  M: z.string().min(0),
  L: z.string().min(0),
  XL: z.string().min(0),
  XXL: z.string().min(0),
  '3XL': z.string().min(0),
  '4XL': z.string().min(0),
  '5XL': z.string().min(0),
})

type JerseyFormData = z.infer<typeof jerseySchema>

const JERSEY_CATEGORIES: JerseyCategory[] = ['Player Version', 'Set', 'Retro Kit']

interface EditJerseyDialogProps {
  jersey: Jersey
}

export function EditJerseyDialog({ jersey }: EditJerseyDialogProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<JerseyCategory | ''>(jersey.category || '')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<JerseyFormData>({
    resolver: zodResolver(jerseySchema),
    defaultValues: {
      jerseyName: jersey.jerseyName,
      category: jersey.category || '',
      league: jersey.league,
      season: jersey.season,
      playerName: jersey.playerName || '',
      imageUrl: jersey.imageUrl?.includes('placeholder') ? '' : jersey.imageUrl || '',
      costPrice: jersey.costPrice.toString(),
      sellingPrice: jersey.sellingPrice.toString(),
      alertLevel: jersey.alertLevel.toString(),
      XS: (jersey.inventory?.XS || 0).toString(),
      S: (jersey.inventory?.S || 0).toString(),
      M: (jersey.inventory?.M || 0).toString(),
      L: (jersey.inventory?.L || 0).toString(),
      XL: (jersey.inventory?.XL || 0).toString(),
      XXL: (jersey.inventory?.XXL || 0).toString(),
      '3XL': (jersey.inventory?.['3XL'] || 0).toString(),
      '4XL': (jersey.inventory?.['4XL'] || 0).toString(),
      '5XL': (jersey.inventory?.['5XL'] || 0).toString(),
    },
  })

  const onSubmit = async (data: JerseyFormData) => {
    try {
      setIsSubmitting(true)

      const inventory: SizeInventory = {
        XS: parseInt(data.XS) || 0,
        S: parseInt(data.S) || 0,
        M: parseInt(data.M) || 0,
        L: parseInt(data.L) || 0,
        XL: parseInt(data.XL) || 0,
        XXL: parseInt(data.XXL) || 0,
        '3XL': parseInt(data['3XL']) || 0,
        '4XL': parseInt(data['4XL']) || 0,
        '5XL': parseInt(data['5XL']) || 0,
      }

      const jerseyRef = doc(db, 'jerseys', jersey.id)
      await updateDoc(jerseyRef, {
        jerseyName: data.jerseyName,
        teamName: data.jerseyName,
        category: data.category as JerseyCategory,
        league: data.league,
        season: data.season,
        playerName: data.playerName || '',
        imageUrl: data.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image',
        costPrice: parseFloat(data.costPrice),
        sellingPrice: parseFloat(data.sellingPrice),
        description: `${data.jerseyName} - ${data.league} ${data.season}`,
        inventory,
        alertLevel: parseInt(data.alertLevel),
        updatedAt: new Date(),
      })

      toast.success('Jersey updated successfully!')
      setOpen(false)
    } catch (error) {
      console.error('Error updating jersey:', error)
      toast.error('Failed to update jersey')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          <Edit2 className="h-4 w-4 mr-2" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Jersey</DialogTitle>
          <DialogDescription>
            Update jersey details and inventory
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Basic Info */}
          <div className="space-y-2">
            <Label htmlFor="jerseyName">Jersey Name *</Label>
            <Input
              id="jerseyName"
              placeholder="Real Madrid Home Jersey 2024"
              {...register('jerseyName')}
            />
            {errors.jerseyName && (
              <p className="text-sm text-destructive">{errors.jerseyName.message}</p>
            )}
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => {
                setSelectedCategory(value as JerseyCategory)
                setValue('category', value)
              }}
            >
              <SelectTrigger className="bg-secondary/50">
                <SelectValue placeholder="Select jersey category" />
              </SelectTrigger>
              <SelectContent>
                {JERSEY_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-sm text-destructive">{errors.category.message}</p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="league">League *</Label>
              <Input
                id="league"
                placeholder="La Liga"
                {...register('league')}
              />
              {errors.league && (
                <p className="text-sm text-destructive">{errors.league.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="season">Season *</Label>
              <Input
                id="season"
                placeholder="2024/25"
                {...register('season')}
              />
              {errors.season && (
                <p className="text-sm text-destructive">{errors.season.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="playerName">Player Name</Label>
              <Input
                id="playerName"
                placeholder="Optional"
                {...register('playerName')}
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL (Optional)</Label>
            <Input
              id="imageUrl"
              type="url"
              placeholder="https://i.imgur.com/example.jpg"
              {...register('imageUrl')}
            />
            {errors.imageUrl && (
              <p className="text-sm text-destructive">{errors.imageUrl.message}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Upload image to Imgur/Cloudinary and paste URL here. If empty, a placeholder will be used.
            </p>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="costPrice">Cost Price *</Label>
              <Input
                id="costPrice"
                type="number"
                step="0.01"
                placeholder="50.00"
                {...register('costPrice')}
              />
              {errors.costPrice && (
                <p className="text-sm text-destructive">{errors.costPrice.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="sellingPrice">Selling Price *</Label>
              <Input
                id="sellingPrice"
                type="number"
                step="0.01"
                placeholder="89.99"
                {...register('sellingPrice')}
              />
              {errors.sellingPrice && (
                <p className="text-sm text-destructive">{errors.sellingPrice.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="alertLevel">Alert Level *</Label>
              <Input
                id="alertLevel"
                type="number"
                placeholder="5"
                {...register('alertLevel')}
              />
              {errors.alertLevel && (
                <p className="text-sm text-destructive">{errors.alertLevel.message}</p>
              )}
            </div>
          </div>

          {/* Size Inventory */}
          <div className="space-y-2">
            <Label>Size Inventory</Label>
            <div className="grid grid-cols-5 gap-2">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <div key={size}>
                  <Label htmlFor={size} className="text-xs">
                    {size}
                  </Label>
                  <Input
                    id={size}
                    type="number"
                    min="0"
                    placeholder="0"
                    {...register(size as any)}
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['XXL', '3XL', '4XL', '5XL'].map((size) => (
                <div key={size}>
                  <Label htmlFor={size} className="text-xs">
                    {size}
                  </Label>
                  <Input
                    id={size}
                    type="number"
                    min="0"
                    placeholder="0"
                    {...register(size as any)}
                  />
                </div>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90 text-black"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Jersey'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
