import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { Head } from '@inertiajs/react';

export default function Index({ categories }) {
    return (
        <AdminLayout title="Kategorie jídelníčku" actions={<PrimaryLink href={route('admin.menu-categories.create')}>+ Nová kategorie</PrimaryLink>}>
            <Head title="Kategorie jídelníčku" />

            <Table>
                <THead>
                    <Th>Název</Th>
                    <Th>Popis</Th>
                    <Th>Položky</Th>
                    <Th>Pořadí</Th>
                    <Th>Stav</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {categories.length === 0 && <Empty colSpan={6} />}
                    {categories.map((c) => (
                        <TRow key={c.id}>
                            <Td className="font-medium text-slate-900">{c.name}</Td>
                            <Td className="text-slate-500">{c.description ?? '—'}</Td>
                            <Td>{c.items_count}</Td>
                            <Td>{c.sort_order}</Td>
                            <Td><BoolBadge value={c.is_active} /></Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.menu-categories.edit', c.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.menu-categories.destroy', c.id)} confirm="Smazat kategorii i všechny její položky?" />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
