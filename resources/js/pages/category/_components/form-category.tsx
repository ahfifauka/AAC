import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Category } from '@/types'
import { useForm } from '@inertiajs/react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import InputError from '@/components/input-error'
import { toast } from 'sonner'

interface FormCategoryProps {
  category?: Category
}

const FormCategory = ({ category }: FormCategoryProps) => {
  const [open, setOpen] = useState<boolean>(false)
  const { data, setData, errors, processing, post, put, reset } = useForm({
    id: category?.id,
    category: category?.category
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const url = category ? `/category/${category.id}` : '/category'
      const method = category ? put : post
      method(url, {
        onSuccess: () => {
          setOpen(false)
          reset()
        }
      })
    } catch (error) {
      toast.error('Something went wrong')
    }
  }

  useEffect(() => {
    if (open) {
      setData({
        id: category?.id,
        category: category?.category
      })
    }
  }, [category, open])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={category ? 'secondary' : 'default'}>
          {category ? 'Edit' : 'New Category'}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Form Category</DialogTitle>
          <DialogDescription asChild>
            <div>
              <form onSubmit={handleSubmit} className='space-y-2'>
                <div className='flex flex-col gap-y-2'>
                  <Label>Category Name</Label>
                  <Input
                    type="text"
                    name="category"
                    value={data.category}
                    onChange={(e) => setData('category', e.target.value)}
                  />
                  <InputError message={errors.category} />
                </div>
                <div>
                  <Button className='w-full' >Save Category</Button>
                </div>
              </form>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default FormCategory