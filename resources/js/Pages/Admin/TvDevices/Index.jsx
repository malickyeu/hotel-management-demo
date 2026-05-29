import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import Badge from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { Head, router } from '@inertiajs/react';

export default function Index({ devices }) {
    const regenerate = (id) => {
        if (window.confirm('Vygenerovat nový token? Stávající zařízení se bude muset znovu autorizovat.')) {
            router.post(route('admin.tv-devices.regenerate-token', id), {}, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="TV zařízení" actions={<PrimaryLink href={route('admin.tv-devices.create')}>+ Nové zařízení</PrimaryLink>}>
            <Head title="TV zařízení" />

            <Table>
                <THead>
                    <Th>Název</Th>
                    <Th>Pokoj</Th>
                    <Th>Model</Th>
                    <Th>Autorizační token</Th>
                    <Th>Stav</Th>
                    <Th>Naposledy online</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {devices.length === 0 && <Empty colSpan={7} />}
                    {devices.map((d) => (
                        <TRow key={d.id}>
                            <Td className="font-medium text-slate-900">{d.name}</Td>
                            <Td>{d.room ?? <span className="text-slate-400">nepřiřazeno</span>}</Td>
                            <Td>{d.model ?? '—'}</Td>
                            <Td>
                                <code className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
                                    {d.auth_token.slice(0, 16)}…
                                </code>
                            </Td>
                            <Td><Badge tone={d.is_online ? 'green' : 'slate'}>{d.is_online ? 'Online' : 'Offline'}</Badge></Td>
                            <Td>{d.last_seen_at ?? '—'}</Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <button onClick={() => regenerate(d.id)} className="text-sm font-medium text-amber-600 hover:text-amber-700">
                                        Nový token
                                    </button>
                                    <SecondaryLink href={route('admin.tv-devices.edit', d.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.tv-devices.destroy', d.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
