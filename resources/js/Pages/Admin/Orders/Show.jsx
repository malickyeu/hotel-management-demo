import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import { Table, THead, Th, TBody, TRow, Td } from '@/Components/admin/Table';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { statusMeta } from '@/Components/admin/Badge';
import { formatMoney } from '@/Components/admin/format';
import { Head, useForm } from '@inertiajs/react';

export default function Show({ order, statuses }) {
    const form = useForm({ status: order.status, note: order.note ?? '' });

    const save = (e) => {
        e.preventDefault();
        form.patch(route('admin.orders.update', order.id), { preserveScroll: true });
    };

    return (
        <AdminLayout
            title={`Objednávka #${order.id}`}
            actions={<SecondaryLink href={route('admin.orders.index')}>Zpět na seznam</SecondaryLink>}
        >
            <Head title={`Objednávka #${order.id}`} />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card title="Položky">
                        <Table>
                            <THead>
                                <Th>Položka</Th>
                                <Th className="text-right">Cena/ks</Th>
                                <Th className="text-center">Počet</Th>
                                <Th className="text-right">Celkem</Th>
                            </THead>
                            <TBody>
                                {order.items.map((it, idx) => (
                                    <TRow key={idx}>
                                        <Td className="font-medium text-slate-800">{it.name}</Td>
                                        <Td className="text-right">{formatMoney(it.unit_price)}</Td>
                                        <Td className="text-center">{it.quantity}</Td>
                                        <Td className="text-right">{formatMoney(it.line_total)}</Td>
                                    </TRow>
                                ))}
                            </TBody>
                        </Table>
                        <div className="mt-4 flex justify-end text-lg font-semibold text-slate-900">
                            Celkem: {formatMoney(order.total, order.currency)}
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card title="Informace">
                        <dl className="space-y-2 text-sm">
                            <div className="flex justify-between"><dt className="text-slate-500">Host</dt><dd className="font-medium">{order.guest}</dd></div>
                            <div className="flex justify-between"><dt className="text-slate-500">Pokoj</dt><dd className="font-medium">{order.room ?? '—'}</dd></div>
                            <div className="flex justify-between"><dt className="text-slate-500">Objednáno</dt><dd className="font-medium">{order.ordered_at}</dd></div>
                        </dl>
                    </Card>

                    <Card title="Změna stavu">
                        <form onSubmit={save} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Stav</label>
                                <select
                                    className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
                                    value={form.data.status}
                                    onChange={(e) => form.setData('status', e.target.value)}
                                >
                                    {statuses.map((s) => (
                                        <option key={s} value={s}>{statusMeta(s)[1]}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Poznámka</label>
                                <textarea
                                    rows={3}
                                    className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
                                    value={form.data.note}
                                    onChange={(e) => form.setData('note', e.target.value)}
                                />
                            </div>
                            <PrimaryButton type="submit" disabled={form.processing}>Uložit</PrimaryButton>
                        </form>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
