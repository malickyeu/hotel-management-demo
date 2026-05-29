import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import { StatusBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { formatMoney } from '@/Components/admin/format';
import { Head } from '@inertiajs/react';

export default function Index({ reservations }) {
    return (
        <AdminLayout title="Rezervace služeb" actions={<PrimaryLink href={route('admin.service-reservations.create')}>+ Nová rezervace</PrimaryLink>}>
            <Head title="Rezervace služeb" />

            <Table>
                <THead>
                    <Th>Host</Th>
                    <Th>Služba</Th>
                    <Th>Termín</Th>
                    <Th>Osob</Th>
                    <Th>Stav</Th>
                    <Th className="text-right">Cena</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {reservations.length === 0 && <Empty colSpan={7} />}
                    {reservations.map((r) => (
                        <TRow key={r.id}>
                            <Td className="font-medium text-slate-900">{r.guest}</Td>
                            <Td>{r.service}</Td>
                            <Td>{r.reserved_for}</Td>
                            <Td>{r.party_size}</Td>
                            <Td><StatusBadge status={r.status} /></Td>
                            <Td className="text-right">{formatMoney(r.price)}</Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.service-reservations.edit', r.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.service-reservations.destroy', r.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
