import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import Badge, { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { formatMoney, formatDuration } from '@/Components/admin/format';
import { Head } from '@inertiajs/react';

export default function Index({ services }) {
    return (
        <AdminLayout title="Služby" actions={<PrimaryLink href={route('admin.services.create')}>+ Nová služba</PrimaryLink>}>
            <Head title="Služby" />

            <Table>
                <THead>
                    <Th>Náhled</Th>
                    <Th>Název</Th>
                    <Th>Kategorie</Th>
                    <Th className="text-right">Cena</Th>
                    <Th>Trvání</Th>
                    <Th>Rezervovatelná</Th>
                    <Th>Stav</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {services.length === 0 && <Empty colSpan={8} />}
                    {services.map((s) => (
                        <TRow key={s.id}>
                            <Td>
                                <div className="h-10 w-16 overflow-hidden rounded bg-slate-100">
                                    {s.thumbnail_url && <img src={s.thumbnail_url} alt="" className="h-full w-full object-cover" />}
                                </div>
                            </Td>
                            <Td className="font-medium text-slate-900">{s.name}</Td>
                            <Td>{s.category}</Td>
                            <Td className="text-right">{s.price > 0 ? formatMoney(s.price) : <span className="text-slate-400">zdarma</span>}</Td>
                            <Td>{formatDuration(s.duration_minutes)}</Td>
                            <Td><Badge tone={s.is_bookable ? 'green' : 'slate'}>{s.is_bookable ? 'Ano' : 'Ne'}</Badge></Td>
                            <Td><BoolBadge value={s.is_active} /></Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.services.edit', s.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.services.destroy', s.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
