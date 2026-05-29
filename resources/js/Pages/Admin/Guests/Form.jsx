import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { Head } from '@inertiajs/react';

const LANGUAGES = [
    { value: 'cs', label: 'Čeština' },
    { value: 'en', label: 'Angličtina' },
    { value: 'de', label: 'Němčina' },
    { value: 'pl', label: 'Polština' },
];

export default function Form({ guest = null, rooms }) {
    const isEdit = !!guest;

    const { form, submit } = useResourceForm(
        {
            first_name: guest?.first_name ?? '',
            last_name: guest?.last_name ?? '',
            email: guest?.email ?? '',
            phone: guest?.phone ?? '',
            pin: guest?.pin ?? '',
            password: '',
            language: guest?.language ?? 'cs',
            room_id: guest?.room_id ?? '',
            check_in: guest?.check_in ?? '',
            check_out: guest?.check_out ?? '',
            is_active: guest?.is_active ?? true,
            notes: guest?.notes ?? '',
        },
        {
            isEdit,
            store: route('admin.guests.store'),
            update: isEdit ? route('admin.guests.update', guest.id) : null,
        },
    );

    return (
        <AdminLayout title={isEdit ? 'Úprava hosta' : 'Nový host'}>
            <Head title="Host" />

            <form onSubmit={submit} className="max-w-3xl space-y-6">
                <Card title="Osobní údaje">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Jméno" name="first_name" form={form} required />
                        <Field label="Příjmení" name="last_name" form={form} required />
                        <Field label="E-mail" name="email" form={form} type="email" required />
                        <Field label="Telefon" name="phone" form={form} />
                        <Field label="Jazyk" name="language" form={form} type="select" options={LANGUAGES} required />
                        <Field label="Pokoj" name="room_id" form={form} type="select" options={rooms} />
                    </div>
                </Card>

                <Card title="Přístup k účtu" description="PIN slouží pro přihlášení na TV, heslo pro přístup k online účtu.">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="PIN" name="pin" form={form} placeholder="např. 1234" />
                        <Field
                            label={isEdit ? 'Nové heslo (nechte prázdné pro zachování)' : 'Heslo'}
                            name="password"
                            form={form}
                            type="password"
                        />
                    </div>
                </Card>

                <Card title="Pobyt">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Check-in" name="check_in" form={form} type="date" />
                        <Field label="Check-out" name="check_out" form={form} type="date" />
                    </div>
                    <Field className="mt-4" label="Poznámka" name="notes" form={form} type="textarea" />
                    <Field className="mt-4" label="Aktivní pobyt" name="is_active" form={form} type="checkbox" />
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit hosta'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.guests.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
