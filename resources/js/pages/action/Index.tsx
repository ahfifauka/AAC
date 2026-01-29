import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import AppLayout from '@/layouts/app-layout'
import { Head, usePage } from '@inertiajs/react'
import FormAction from './_components/form-action'
import { Action } from '@/types'
import { Play, Speaker } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import ConfirmDelete from '@/components/confirm-delete'

const Index = () => {
  const { actions }: any = usePage().props
  const actionsData: Action[] = actions.data

  const handleClick = (action: Action) => {
    const audio = new Audio(action.audio)
    audio.play()
  }

  return (
    <AppLayout>
      <Head title="Data Action" />
      <Card>
        <CardHeader className='flex flex-row justify-between items-center'>
          <div>
            <CardTitle>Data Action</CardTitle>
            <CardDescription>Manajemen Data Action</CardDescription>
          </div>
          <FormAction />
        </CardHeader>
        <CardContent>
          {actionsData.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
              {actionsData.map((a, i) => (
                <Card className={`overflow-hidden group transition hover:shadow-lg ${i % 2 === 0 ? 'bg-secondary' : 'bg-sidebar-accent'}`}>
                  {/* IMAGE + OVERLAY */}
                  <div className='flex gap-x-3 justify-end px-5'>
                    <FormAction action={a} />
                    <ConfirmDelete handleClick={() => { }} />
                  </div>
                  <div className="relative">
                    <div className='overflow-hidden'>
                      <img
                        src={a.image}
                        alt={a.text}
                        className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* OVERLAY */}
                    <div
                      onClick={() => handleClick(a)}
                      className="
                        absolute inset-0
                        flex items-center justify-center
                        bg-gradient-to-t from-black/70 via-black/40 to-transparent
                        opacity-0
                        group-hover:opacity-100
                        transition
                        cursor-pointer
                      "
                    >
                      <div className="flex flex-col items-center gap-2 text-white">
                        <Play className="h-10 w-10 animate-pulse" />
                        <span className="text-sm font-medium tracking-wide">
                          Tap to hear
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <CardHeader className="space-y-2">
                    <Badge className="w-fit capitalize">
                      {a.category}
                    </Badge>

                    <h3 className="text-2xl font-bold leading-tight capitalize">
                      Aksi :
                      {a.text}
                    </h3>
                  </CardHeader>
                </Card>

              ))}
            </div>
          ) : (
            <div className='h-26 text-center'>
              <p className='text-muted-foreground'>Tidak ada data</p>
            </div>
          )}
        </CardContent>
      </Card>
    </AppLayout >
  )
}

export default Index