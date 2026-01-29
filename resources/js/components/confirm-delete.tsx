import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from './ui/button'
import { RefreshCcw, Trash } from 'lucide-react'

interface ConfirmDeleteProps {
  handleClick: () => void
}

const ConfirmDelete = ({ handleClick }: ConfirmDeleteProps) => {
  const [open, setOpen] = useState<boolean>(false)

  const handleDelete = () => {
    handleClick()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={"destructive"}>
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Form Delete</DialogTitle>
          <DialogDescription asChild>
            <div className='flex flex-col gap-x-1'>
              <p>Are you sure you want to delete this data ?</p>
              <div className='flex gap-x-2 items-center mt-5'>
                <Button className='w-full' onClick={() => setOpen(false)}>
                  <RefreshCcw />
                  Cancel
                </Button>
                <Button className='w-full' variant={"destructive"} onClick={handleDelete}>
                  <Trash />
                  Delete
                </Button>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default ConfirmDelete