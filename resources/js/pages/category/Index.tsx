import { Head, router, usePage } from '@inertiajs/react'
import AppLayout from '@/layouts/app-layout';
import { Category } from '@/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import FormCategory from './_components/form-category';
import ConfirmDelete from '@/components/confirm-delete';
import { ChartBarStacked } from 'lucide-react';
export default function Index() {
  const { categories } = usePage<{ categories: Category[] }>().props;

  const handleDelete = (id: number) => {
    router.delete(`/category/${id}`)
  }

  return (
    <AppLayout>
      <Head title="Index" />
      <Card>
        <CardHeader className='flex flex-row gap-x-1 items-start justify-between'>
          <div>
            <CardTitle className='flex gap-x-1 items-center'><ChartBarStacked /> Data Category</CardTitle>
            <CardDescription>Manajemen Data Category</CardDescription>
          </div>
          <FormCategory />
        </CardHeader>
        <CardContent className='space-y-3'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='w-10 text-center'>No</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className='w-32 text-center'>Opsi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.length > 0 ? (
                categories.map((c, i) => (
                  <TableRow key={i}>
                    <TableCell className='text-center'>{i + 1}</TableCell>
                    <TableCell>{c.category}</TableCell>
                    <TableCell>
                      <div className='flex justify-center items-center gap-x-3'>
                        <FormCategory category={c} />
                        <ConfirmDelete handleClick={() => handleDelete(c.id)} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className='text-center'>Data Kosong</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppLayout>
  )
}