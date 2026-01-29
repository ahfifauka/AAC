import { Head, Link, usePage } from '@inertiajs/react'
import type { Action } from '@/types'
import {
    Card,
    CardContent,
    CardFooter,
} from '@/components/ui/card'
import { Volume2 } from 'lucide-react'
import { useRef } from 'react'

export default function Welcome() {
    const { actions } = usePage<{ actions: Action[] }>().props

    const audioRef = useRef<HTMLAudioElement | null>(null)

    const playAudio = (audioUrl?: string) => {
        if (!audioUrl) return

        // stop audio sebelumnya
        if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current.currentTime = 0
        }

        const audio = new Audio(audioUrl)
        audioRef.current = audio
        audio.play()
    }

    return (
        <>
            <Head title="Welcome" />

            <div className="min-h-screen bg-muted/30 px-6 py-10">
                {/* HEADER */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold">Selamat Datang 👋</h1>
                    <p className="text-muted-foreground mt-2">
                        Augmentative and Alternative Communication (AAC)
                    </p>
                </div>

                {/* GRID ACTIONS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {actions.map((action) => (
                        <Card
                            key={action.id}
                            onClick={() => playAudio(action.audio)}
                            className="cursor-pointer hover:shadow-lg active:scale-95 transition-all p-0"
                        >
                            {/* IMAGE */}
                            {action.image && (
                                <div className="aspect-square overflow-hidden rounded-t-lg">
                                    <img
                                        src={action.image}
                                        alt={action.text}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            )}
                        </Card>
                    ))}
                </div>

                {/* EMPTY STATE */}
                {actions.length === 0 && (
                    <Card className="text-center text-muted-foreground mt-20 flex flex-col max-w-5xl mx-auto">
                        Belum ada data action, silahkan tambahkan data action di halaman admin
                        <span>
                            <Link className='text-blue-600' href={'/login'}>Masuk Ke Dashboard</Link>
                        </span>
                    </Card>
                )}
            </div>
        </>
    )
}
