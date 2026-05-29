import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import { StatusBadge } from '@/Components/admin/Badge';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { formatMoney } from '@/Components/admin/format';
import { Head, Link } from '@inertiajs/react';

function Stat({ label, value, sub }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm text-slate-500">{label}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900">{value}</div>
            {sub && <div className="mt-1 text-xs text-slate-400">{sub}</div>}
        </div>
    );
}

export default function Dashboard({ stats, upcomingReservations, recentOrders }) {
    return (
        <AdminLayout title="Přehled">
            <Head title="Přehled" />

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Pokoje" value={stats.rooms} />
                <Stat label="Ubytovaní hosté" value={stats.guests} />
                <Stat label="TV online" value={`${stats.tvOnline}/${stats.tvTotal}`} />
                <Stat label="Tržby (zaplaceno)" value={formatMoney(stats.revenue)} />
                <Stat label="Služby" value={stats.services} />
                <Stat label="Položky jídelníčku" value={stats.menuItems} />
                <Stat label="Čekající rezervace" value={stats.reservationsPending} sub="ke schválení" />
                <Stat label="Otevřené objednávky" value={stats.ordersOpen} />
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Card title="Nadcházející rezervace služeb">
                    <Table>
                        <THead>
                            <Th>Host</Th>
                            <Th>Služba</Th>
                            <Th>Termín</Th>
                            <Th>Stav</Th>
                        </THead>
                        <TBody>
                            {upcomingReservations.length === 0 && <Empty colSpan={4} />}
                            {upcomingReservations.map((r) => (
                                <TRow key={r.id}>
                                    <Td className="font-medium text-slate-700">{r.guest}</Td>
                                    <Td>{r.service}</Td>
                                    <Td>{r.reserved_for}</Td>
                                    <Td><StatusBadge status={r.status} /></Td>
                                </TRow>
                            ))}
                        </TBody>
                    </Table>
                </Card>

                <Card title="Poslední objednávky">
                    <Table>
                        <THead>
                            <Th>Host</Th>
                            <Th>Stav</Th>
                            <Th className="text-right">Částka</Th>
                            <Th>Čas</Th>
                        </THead>
                        <TBody>
                            {recentOrders.length === 0 && <Empty colSpan={4} />}
                            {recentOrders.map((o) => (
                                <TRow key={o.id}>
                                    <Td className="font-medium text-slate-700">
                                        <Link href={route('admin.orders.show', o.id)} className="hover:text-sky-600">
                                            {o.guest}
                                        </Link>
                                    </Td>
                                    <Td><StatusBadge status={o.status} /></Td>
                                    <Td className="text-right">{formatMoney(o.total)}</Td>
                                    <Td>{o.ordered_at}</Td>
                                </TRow>
                            ))}
                        </TBody>
                    </Table>
                </Card>
            </div>
        </AdminLayout>
    );
}
