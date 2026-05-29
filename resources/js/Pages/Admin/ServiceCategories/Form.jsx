import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import ImageField from '@/Components/admin/ImageField';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { Head } from '@inertiajs/react';

export default function Form({ category = null }) {
    const isEdit = !!category;

    const { form, submit } = useResourceForm(
        {
            name: category?.name ?? '',
            description: category?.description ?? '',
            icon: category?.icon ?? '',
            sort_order: category?.sort_order ?? 0,
            is_active: category?.is_active ?? true,
            thumbnail: null,
            background_image: null,
        },
        {
            isEdit,
            store: route('admin.service-categories.store'),
            update: isEdit ? route('admin.service-categories.update', category.id) : null,
        },
    );

    return (
        <AdminLayout title={isEdit ? `Kategorie: ${category.name}` : 'Nová kategorie služeb'}>
            <Head title="Kategorie služeb" />

            <form onSubmit={submit} className="max-w-3xl space-y-6">
                <Card title="Údaje kategorie">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Název" name="name" form={form} required />
                        <Field label="Ikona (klíč ve sprite)" name="icon" form={form} placeholder="icon-wellness" hint="Volitelné – odpovídá ikoně v TV aplikaci." />
                        <Field label="Pořadí" name="sort_order" form={form} type="number" min="0" required />
                    </div>
                    <Field className="mt-4" label="Popis" name="description" form={form} type="textarea" />
                    <Field className="mt-4" label="Aktivní" name="is_active" form={form} type="checkbox" />
                </Card>

                <Card title="Obrázky">
                    <div className="space-y-6">
                        <ImageField label="Náhledový obrázek" name="thumbnail" form={form} previewUrl={category?.thumbnail_url} />
                        <ImageField label="FHD pozadí (1920 × 1080)" name="background_image" form={form} previewUrl={category?.background_url} />
                    </div>
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit kategorii'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.service-categories.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
