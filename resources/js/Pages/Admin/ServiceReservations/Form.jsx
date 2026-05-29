import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { statusMeta } from '@/Components/admin/Badge';
import { Head } from '@inertiajs/react';

export default function Form({ reservation = null, guests, services, statuses }) {
    const isEdit = !!reservation;
    const statusOptions = statuses.map((s) => ({ value: s, label: statusMeta(s)[1] }));

    const { form, submit } = useResourceForm(
        {
            guest_id: reservation?.guest_id ?? '',
            service_id: reservation?.service_id ?? '',
            reserved_for: reservation?.reserved_for ?? '',
            party_size: reservation?.party_size ?? 1,
            status: reservation?.status ?? 'pending',
            price: reservation?.price ?? '',
            note: reservation?.note ?? '',
        },
        {
            isEdit,
            store: route('admin.service-reservations.store'),
            update: isEdit ? route('admin.service-reservations.update', reservation.id) : null,
        },
    );

    // Při výběru služby předvyplníme cenu (pokud uživatel ještě nezadal vlastní).
    const onServiceChange = (e) => {
        const id = e.target.value;
        form.setData('service_id', id);
        const svc = services.find((s) => String(s.value) === String(id));
        if (svc && (form.data.price === '' || form.data.price === null)) {
            form.setData('price', svc.price);
        }
    };

    return (
        <AdminLayout title={isEdit ? 'Úprava rezervace' : 'Nová rezervace'}>
            <Head title="Rezervace služby" />

            <form onSubmit={submit} className="max-w-2xl space-y-6">
                <Card title="Rezervace">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Host" name="guest_id" form={form} type="select" options={guests} required />
                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Služba <span className="text-rose-500">*</span>
                            </label>
                            <select
                                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
                                value={form.data.service_id ?? ''}
                                onChange={onServiceChange}
                            >
                                <option value="">— vyberte —</option>
                                {services.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                ))}
                            </select>
                            {form.errors.service_id && <p className="mt-1 text-sm text-rose-600">{form.errors.service_id}</p>}
                        </div>
                        <Field label="Termín" name="reserved_for" form={form} type="datetime-local" required />
                        <Field label="Počet osob" name="party_size" form={form} type="number" min="1" required />
                        <Field label="Stav" name="status" form={form} type="select" options={statusOptions} required />
                        <Field label="Cena (Kč)" name="price" form={form} type="number" step="0.01" min="0" hint="Prázdné = převzít z ceny služby." />
                    </div>
                    <Field className="mt-4" label="Poznámka" name="note" form={form} type="textarea" />
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit rezervaci'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.service-reservations.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
