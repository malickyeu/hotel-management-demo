import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { Head } from '@inertiajs/react';

export default function Form({ device = null, rooms, suggestedToken = '' }) {
    const isEdit = !!device;

    const { form, submit } = useResourceForm(
        {
            name: device?.name ?? '',
            auth_token: device?.auth_token ?? suggestedToken,
            model: device?.model ?? '',
            mac_address: device?.mac_address ?? '',
            room_id: device?.room_id ?? '',
            is_online: device?.is_online ?? false,
        },
        {
            isEdit,
            store: route('admin.tv-devices.store'),
            update: isEdit ? route('admin.tv-devices.update', device.id) : null,
        },
    );

    return (
        <AdminLayout title={isEdit ? 'Úprava TV zařízení' : 'Nové TV zařízení'}>
            <Head title="TV zařízení" />

            <form onSubmit={submit} className="max-w-2xl space-y-6">
                <Card title="Zařízení">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Název" name="name" form={form} required placeholder="TV Pokoj 101" />
                        <Field label="Pokoj" name="room_id" form={form} type="select" options={rooms} />
                        <Field label="Model" name="model" form={form} placeholder="Samsung HG43 Hotel TV" />
                        <Field label="MAC adresa" name="mac_address" form={form} placeholder="AA:BB:CC:00:11:22" />
                    </div>
                    <Field
                        className="mt-4"
                        label="Autorizační token"
                        name="auth_token"
                        form={form}
                        required
                        hint="Podle tohoto tokenu se zařízení autorizuje a vrací se mu data hosta."
                    />
                    <Field className="mt-4" label="Online" name="is_online" form={form} type="checkbox" />
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Přidat zařízení'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.tv-devices.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
