import { Head } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout'
import { dashboard } from '@/routes'
import type { BreadcrumbItem } from '@/types'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card'

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
]

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex items-center justify-center min-h-[30vh] px-4">
                <Card className="w-full max-w-2xl shadow-md">
                    {/* <img src="/dashboard.png" alt="" /> */}
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">
                            Selamat Datang 👋
                        </CardTitle>
                        <CardDescription>
                            Dashboard Aplikasi AAC
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="text-center text-muted-foreground">
                        Silakan gunakan menu di samping untuk mengelola data
                        dan fitur yang tersedia pada aplikasi ini.
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    )
}
