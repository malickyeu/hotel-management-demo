import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import ImageField from '@/Components/admin/ImageField';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { ROOM_TYPES } from './Index';
import { Head } from '@inertiajs/react';

export default function Form({ room = null, types }) {
    const isEdit = !!room;
    const typeOptions = types.map((t) => ({ value: t, label: ROOM_TYPES[t] ?? t }));

    const { form, submit } = useResourceForm(
        {
            number: room?.number ?? '',
            name: room?.name ?? '',
            type: room?.type ?? 'standard',
            floor: room?.floor ?? 1,
            capacity: room?.capacity ?? 2,
            price_per_night: room?.price_per_night ?? 0,
            description: room?.description ?? '',
            is_active: room?.is_active ?? true,
            background_image: null,
        },
        {
            isEdit,
            store: route('admin.rooms.store'),
            update: isEdit ? route('admin.rooms.update', room.id) : null,
        },
    );

    return (
        <AdminLayout title={isEdit ? `Pokoj ${room.number}` : 'Nový pokoj'}>
            <Head title={isEdit ? 'Úprava pokoje' : 'Nový pokoj'} />

            <form onSubmit={submit} className="max-w-3xl space-y-6">
                <Card title="Základní údaje">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Číslo pokoje" name="number" form={form} required />
                        <Field label="Název" name="name" form={form} required />
                        <Field label="Typ" name="type" form={form} type="select" options={typeOptions} required />
                        <Field label="Patro" name="floor" form={form} type="number" min="0" required />
                        <Field label="Kapacita (osob)" name="capacity" form={form} type="number" min="1" required />
                        <Field label="Cena za noc (Kč)" name="price_per_night" form={form} type="number" step="0.01" min="0" required />
                    </div>
                    <Field className="mt-4" label="Popis" name="description" form={form} type="textarea" />
                    <Field className="mt-4" label="Aktivní (zobrazit v aplikaci)" name="is_active" form={form} type="checkbox" />
                </Card>

                <Card title="FHD pozadí na TV" description="Doporučené rozlišení 1920 × 1080 px.">
                    <ImageField name="background_image" form={form} previewUrl={room?.background_url} />
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit pokoj'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.rooms.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
