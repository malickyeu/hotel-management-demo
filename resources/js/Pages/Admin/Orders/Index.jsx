import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { SecondaryLink } from '@/Components/admin/Buttons';
import { StatusBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { formatMoney } from '@/Components/admin/format';
import { Head } from '@inertiajs/react';

export default function Index({ orders }) {
    return (
        <AdminLayout title="Objednávky">
            <Head title="Objednávky" />

            <Table>
                <THead>
                    <Th>#</Th>
                    <Th>Host</Th>
                    <Th>Pokoj</Th>
                    <Th>Položky</Th>
                    <Th>Stav</Th>
                    <Th className="text-right">Částka</Th>
                    <Th>Čas</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {orders.length === 0 && <Empty colSpan={8} />}
                    {orders.map((o) => (
                        <TRow key={o.id}>
                            <Td className="font-semibold text-slate-900">#{o.id}</Td>
                            <Td>{o.guest}</Td>
                            <Td>{o.room ?? '—'}</Td>
                            <Td>{o.items_count}</Td>
                            <Td><StatusBadge status={o.status} /></Td>
                            <Td className="text-right">{formatMoney(o.total)}</Td>
                            <Td>{o.ordered_at}</Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.orders.show', o.id)}>Detail</SecondaryLink>
                                    <DeleteButton url={route('admin.orders.destroy', o.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
