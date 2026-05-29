import AdminLayout from '@/Layouts/AdminLayout';
import { Table, THead, Th, TBody, TRow, Td, Empty } from '@/Components/admin/Table';
import { PrimaryLink, SecondaryLink } from '@/Components/admin/Buttons';
import Badge, { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { formatMoney } from '@/Components/admin/format';
import { Head } from '@inertiajs/react';

export default function Index({ items }) {
    return (
        <AdminLayout title="Jídelní lístek" actions={<PrimaryLink href={route('admin.menu-items.create')}>+ Nová položka</PrimaryLink>}>
            <Head title="Jídelní lístek" />

            <Table>
                <THead>
                    <Th>Foto</Th>
                    <Th>Název</Th>
                    <Th>Kategorie</Th>
                    <Th className="text-right">Cena</Th>
                    <Th>Dieta</Th>
                    <Th>Dostupnost</Th>
                    <Th></Th>
                </THead>
                <TBody>
                    {items.length === 0 && <Empty colSpan={7} />}
                    {items.map((i) => (
                        <TRow key={i.id}>
                            <Td>
                                <div className="h-10 w-14 overflow-hidden rounded bg-slate-100">
                                    {i.image_url && <img src={i.image_url} alt="" className="h-full w-full object-cover" />}
                                </div>
                            </Td>
                            <Td className="font-medium text-slate-900">{i.name}</Td>
                            <Td>{i.category}</Td>
                            <Td className="text-right">{formatMoney(i.price)}</Td>
                            <Td>
                                <div className="flex gap-1">
                                    {i.is_vegetarian && <Badge tone="green">Veg</Badge>}
                                    {i.is_vegan && <Badge tone="green">Vegan</Badge>}
                                    {i.is_gluten_free && <Badge tone="blue">Bez lepku</Badge>}
                                </div>
                            </Td>
                            <Td><BoolBadge value={i.is_available} yes="Dostupné" no="Nedostupné" /></Td>
                            <Td className="text-right">
                                <div className="flex justify-end gap-3">
                                    <SecondaryLink href={route('admin.menu-items.edit', i.id)}>Upravit</SecondaryLink>
                                    <DeleteButton url={route('admin.menu-items.destroy', i.id)} />
                                </div>
                            </Td>
                        </TRow>
                    ))}
                </TBody>
            </Table>
        </AdminLayout>
    );
}
