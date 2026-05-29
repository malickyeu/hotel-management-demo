import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { Head, Link } from '@inertiajs/react';

export default function Index({ guests }) {
    return (
        <AdminLayout title="Hosté" actions={<PrimaryLink href={route('admin.guests.create')}>+ Nový host</PrimaryLink>}>
            <Head title="Hosté" />

            <Table>
                <THead>
                    <Th>Jméno</Th>
                    <Th>Kontakt</Th>
                    <Th>Pokoj</Th>
                    <Th>Pobyt</Th>
                    <Th>Objednávky</Th>
                    <Th>Rezervace</Th>
                    <Th>Stav</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {guests.length === 0 && <Empty colSpan={8} />}
                    {guests.map((g) => (
                        <TRow key={g.id}>
                            <Td className="font-medium text-slate-900">
                                <Link href={route('admin.guests.show', g.id)} className="hover:text-sky-600">{g.full_name}</Link>
                            </Td>
                            <Td>
                                <div>{g.email}</div>
                                <div className="text-xs text-slate-400">{g.phone}</div>
                            </Td>
                            <Td>{g.room ?? '—'}</Td>
                            <Td className="text-xs">{g.check_in ?? '—'} → {g.check_out ?? '—'}</Td>
                            <Td>{g.orders_count}</Td>
                            <Td>{g.reservations_count}</Td>
                            <Td><BoolBadge value={g.is_active} yes="Ubytován" no="Odjel" /></Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.guests.show', g.id)}>Detail</SecondaryLink>
                                    <SecondaryLink href={route('admin.guests.edit', g.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.guests.destroy', g.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
