import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { formatMoney } from '@/Components/admin/format';
import { Head } from '@inertiajs/react';

export const ROOM_TYPES = {
    standard: 'Standard',
    deluxe: 'Deluxe',
    suite: 'Suite',
    apartman: 'Apartmán',
};

export default function Index({ rooms }) {
    return (
        <AdminLayout title="Pokoje" actions={<PrimaryLink href={route('admin.rooms.create')}>+ Nový pokoj</PrimaryLink>}>
            <Head title="Pokoje" />

            <Table>
                <THead>
                    <Th>Pozadí</Th>
                    <Th>Číslo</Th>
                    <Th>Název</Th>
                    <Th>Typ</Th>
                    <Th>Patro</Th>
                    <Th>Kapacita</Th>
                    <Th className="text-right">Cena / noc</Th>
                    <Th>TV</Th>
                    <Th>Stav</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {rooms.length === 0 && <Empty colSpan={10} />}
                    {rooms.map((r) => (
                        <TRow key={r.id}>
                            <Td>
                                <div className="h-10 w-16 overflow-hidden rounded bg-slate-100">
                                    {r.background_url && <img src={r.background_url} alt="" className="h-full w-full object-cover" />}
                                </div>
                            </Td>
                            <Td className="font-semibold text-slate-900">{r.number}</Td>
                            <Td>{r.name}</Td>
                            <Td>{ROOM_TYPES[r.type] ?? r.type}</Td>
                            <Td>{r.floor}</Td>
                            <Td>{r.capacity} os.</Td>
                            <Td className="text-right">{formatMoney(r.price_per_night)}</Td>
                            <Td>{r.tv_devices_count}</Td>
                            <Td><BoolBadge value={r.is_active} /></Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.rooms.edit', r.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.rooms.destroy', r.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
