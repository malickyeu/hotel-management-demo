import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { Head } from '@inertiajs/react';

export default function Index({ categories }) {
    return (
        <AdminLayout title="Kategorie služeb" actions={<PrimaryLink href={route('admin.service-categories.create')}>+ Nová kategorie</PrimaryLink>}>
            <Head title="Kategorie služeb" />

            <Table>
                <THead>
                    <Th>Náhled</Th>
                    <Th>Název</Th>
                    <Th>Ikona</Th>
                    <Th>Služby</Th>
                    <Th>Pořadí</Th>
                    <Th>Stav</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {categories.length === 0 && <Empty colSpan={7} />}
                    {categories.map((c) => (
                        <TRow key={c.id}>
                            <Td>
                                <div className="h-10 w-16 overflow-hidden rounded bg-slate-100">
                                    {c.thumbnail_url && <img src={c.thumbnail_url} alt="" className="h-full w-full object-cover" />}
                                </div>
                            </Td>
                            <Td className="font-medium text-slate-900">{c.name}</Td>
                            <Td><code className="text-xs text-slate-500">{c.icon ?? '—'}</code></Td>
                            <Td>{c.services_count}</Td>
                            <Td>{c.sort_order}</Td>
                            <Td><BoolBadge value={c.is_active} /></Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.service-categories.edit', c.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.service-categories.destroy', c.id)} confirm="Smazat kategorii i všechny její služby?" />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
