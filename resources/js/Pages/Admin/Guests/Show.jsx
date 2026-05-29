import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { StatusBadge, BoolBadge } from '@/Components/admin/Badge';
import { SecondaryLink } from '@/Components/admin/Buttons';
import { formatMoney } from '@/Components/admin/format';
import { Head } from '@inertiajs/react';

function Row({ label, children }) {
    return (
        <div className="flex justify-between gap-4 border-b border-slate-100 py-2 last:border-0">
            <dt className="text-sm text-slate-500">{label}</dt>
            <dd className="text-right text-sm font-medium text-slate-800">{children}</dd>
        </div>
    );
}

export default function Show({ guest }) {
    return (
        <AdminLayout
            title={guest.full_name}
            actions={<SecondaryLink href={route('admin.guests.edit', guest.id)}>Upravit</SecondaryLink>}
        >
            <Head title={guest.full_name} />

            <div className="grid gap-6 lg:grid-cols-3">
                <Card title="Údaje hosta">
                    <dl>
                        <Row label="E-mail">{guest.email}</Row>
                        <Row label="Telefon">{guest.phone ?? '—'}</Row>
                        <Row label="Pokoj">{guest.room ?? '—'}</Row>
                        <Row label="PIN na TV">{guest.pin ?? '—'}</Row>
                        <Row label="Jazyk">{guest.language}</Row>
                        <Row label="Check-in">{guest.check_in ?? '—'}</Row>
                        <Row label="Check-out">{guest.check_out ?? '—'}</Row>
                        <Row label="Stav"><BoolBadge value={guest.is_active} yes="Ubytován" no="Odjel" /></Row>
                    </dl>
                    {guest.notes && <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800">{guest.notes}</p>}
                </Card>

                <div className="space-y-6 lg:col-span-2">
                    <Card title="Objednávky">
                        <Table>
                            <THead>
                                <Th>#</Th>
                                <Th>Čas</Th>
                                <Th>Položky</Th>
                                <Th>Stav</Th>
                                <Th className="text-right">Částka</Th>
                            </THead>
                            <TBody>
                                {guest.orders.length === 0 && <Empty colSpan={5} />}
                                {guest.orders.map((o) => (
                                    <TRow key={o.id}>
                                        <Td>{o.id}</Td>
                                        <Td>{o.ordered_at}</Td>
                                        <Td className="text-xs text-slate-500">
                                            {o.items.map((it) => `${it.quantity}× ${it.name}`).join(', ')}
                                        </Td>
                                        <Td><StatusBadge status={o.status} /></Td>
                                        <Td className="text-right">{formatMoney(o.total)}</Td>
                                    </TRow>
                                ))}
                            </TBody>
                        </Table>
                    </Card>

                    <Card title="Rezervace služeb">
                        <Table>
                            <THead>
                                <Th>Služba</Th>
                                <Th>Termín</Th>
                                <Th>Stav</Th>
                                <Th className="text-right">Cena</Th>
                            </THead>
                            <TBody>
                                {guest.reservations.length === 0 && <Empty colSpan={4} />}
                                {guest.reservations.map((r) => (
                                    <TRow key={r.id}>
                                        <Td>{r.service}</Td>
                                        <Td>{r.reserved_for}</Td>
                                        <Td><StatusBadge status={r.status} /></Td>
                                        <Td className="text-right">{formatMoney(r.price)}</Td>
                                    </TRow>
                                ))}
                            </TBody>
                        </Table>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
