import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Action, Category } from '@/types'
import { Button } from '@/components/ui/button'
import { useForm, usePage } from '@inertiajs/react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import InputError from '@/components/input-error'
import { Image, NotebookPen } from 'lucide-react'
import { toast } from 'sonner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
interface FormActionProps {
  action?: Action
}

const FormAction = ({ action }: FormActionProps) => {
  const { categories } = usePage<{ categories: Category[] }>().props
  const [audioKey, setAudioKey] = useState(0)
  const [open, setOpen] = useState<boolean>(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [audioPreview, setAudioPreview] = useState<string | null>(null)

  const imageSrc = imagePreview
    ? imagePreview
    : action?.image
      ? `${action.image}`
      : null

  const audioSrc = audioPreview
    ? audioPreview
    : action?.audio
      ? `${action.audio}`
      : null


  const { data, setData, errors, processing, post, put, reset } = useForm({
    id: action?.id ?? '',
    text: action?.text ?? '',
    category_id: action?.category_id ?? '',
    audio: null as File | null,
    image: null as File | null
  })


  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setData('image', file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleUploadAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setData('audio', file)

    const url = URL.createObjectURL(file)
    setAudioPreview(url)

    // force re-render input
    setAudioKey((prev) => prev + 1)
  }

  useEffect(() => {
    return () => {
      if (audioPreview) URL.revokeObjectURL(audioPreview)
    }
  }, [audioPreview])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const isEdit = !!action
    const url = isEdit ? `/action/${action.id}` : '/action'

    post(url, {
      forceFormData: true,
      ...(isEdit && { _method: 'put' }), // ⭐ KUNCI UTAMA
      onSuccess: () => {
        setOpen(false)
        reset()
        setImagePreview(null)
        setAudioPreview(null)
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='default'>
          {action ? 'Edit' : 'New Action'}
        </Button>
      </DialogTrigger>
      <DialogContent className='min-w-4xl'>
        <DialogHeader>
          <DialogTitle className='flex gap-x-1 items-end'>
            <NotebookPen />
            Form Action
          </DialogTitle>
          <DialogDescription asChild>
            <div className='pt-5'>
              <form onSubmit={handleSubmit} className='space-y-3'>
                <div className="grid grid-cols-3 gap-5">
                  <div className="space-y-3">
                    {/* IMAGE PREVIEW */}
                    {/* IMAGE PREVIEW */}
                    {imageSrc ? (
                      <div className="relative">
                        <img
                          src={imageSrc}
                          alt="Preview"
                          className="shadow-sm w-60 aspect-square object-cover rounded-md"
                        />

                        {imagePreview && (
                          <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
                            New Image
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="shadow-sm w-60 aspect-square flex items-center justify-center bg-secondary rounded-md">
                        <div className="flex flex-col items-center">
                          <Image size={100} />
                          <p className="text-sm text-muted-foreground">No image selected</p>
                        </div>
                      </div>
                    )}


                    {/* AUDIO PREVIEW */}
                    {/* AUDIO PREVIEW */}
                    {audioSrc && (
                      <div className="w-60">
                        <audio controls className="w-full" key={audioSrc}>
                          <source src={audioSrc} />
                          Browser kamu tidak mendukung audio preview
                        </audio>

                        {audioPreview && (
                          <p className="text-xs text-primary mt-1">New audio uploaded</p>
                        )}
                      </div>
                    )}

                  </div>

                  <div className='col-span-2 space-y-3'>
                    <div>
                      <Label>Aksi</Label>
                      <Input
                        type="text"
                        name="text"
                        value={data.text}
                        onChange={(e) => setData('text', e.target.value)}
                      />
                      <InputError message={errors.text} />
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Select value={action?.category_id.toString()} onValueChange={(v) => setData('category_id', v)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih Kategory" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((c) => (
                            <SelectItem value={c.id.toString()}>{c.category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <InputError message={errors.category_id} />
                    </div>
                    <div>
                      <Label>Audio</Label>
                      <Input
                        key={audioKey}
                        type="file"
                        name="audio"
                        onChange={handleUploadAudio}
                      />
                      <InputError message={errors.audio} />
                    </div>
                    <div>
                      <Label>Image</Label>
                      <Input
                        type="file"
                        name="image"
                        onChange={handleUploadImage}
                      />
                      <InputError message={errors.image} />
                    </div>
                    <div>
                      <Button className='w-full' disabled={processing}>Save</Button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default FormAction