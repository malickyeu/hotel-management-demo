import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import ImageField from '@/Components/admin/ImageField';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { Head } from '@inertiajs/react';

export default function Form({ service = null, categories }) {
    const isEdit = !!service;

    const { form, submit } = useResourceForm(
        {
            service_category_id: service?.service_category_id ?? '',
            name: service?.name ?? '',
            short_description: service?.short_description ?? '',
            description: service?.description ?? '',
            price: service?.price ?? 0,
            currency: service?.currency ?? 'CZK',
            duration_minutes: service?.duration_minutes ?? '',
            is_bookable: service?.is_bookable ?? true,
            is_active: service?.is_active ?? true,
            sort_order: service?.sort_order ?? 0,
            thumbnail: null,
            background_image: null,
        },
        {
            isEdit,
            store: route('admin.services.store'),
            update: isEdit ? route('admin.services.update', service.id) : null,
        },
    );

    return (
        <AdminLayout title={isEdit ? `Služba: ${service.name}` : 'Nová služba'}>
            <Head title="Služba" />

            <form onSubmit={submit} className="max-w-3xl space-y-6">
                <Card title="Údaje služby">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Kategorie" name="service_category_id" form={form} type="select" options={categories} required />
                        <Field label="Název" name="name" form={form} required />
                        <Field label="Cena" name="price" form={form} type="number" step="0.01" min="0" required />
                        <Field label="Měna" name="currency" form={form} required />
                        <Field label="Trvání (min)" name="duration_minutes" form={form} type="number" min="0" />
                        <Field label="Pořadí" name="sort_order" form={form} type="number" min="0" required />
                    </div>
                    <Field className="mt-4" label="Krátký popis" name="short_description" form={form} />
                    <Field className="mt-4" label="Popis" name="description" form={form} type="textarea" />
                    <div className="mt-4 flex gap-6">
                        <Field label="Rezervovatelná" name="is_bookable" form={form} type="checkbox" />
                        <Field label="Aktivní" name="is_active" form={form} type="checkbox" />
                    </div>
                </Card>

                <Card title="Obrázky">
                    <div className="space-y-6">
                        <ImageField label="Náhledový obrázek" name="thumbnail" form={form} previewUrl={service?.thumbnail_url} />
                        <ImageField label="FHD pozadí (1920 × 1080)" name="background_image" form={form} previewUrl={service?.background_url} />
                    </div>
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit službu'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.services.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
