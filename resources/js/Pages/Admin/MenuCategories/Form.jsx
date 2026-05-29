import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { Head } from '@inertiajs/react';

export default function Form({ category = null }) {
    const isEdit = !!category;

    const { form, submit } = useResourceForm(
        {
            name: category?.name ?? '',
            description: category?.description ?? '',
            sort_order: category?.sort_order ?? 0,
            is_active: category?.is_active ?? true,
        },
        {
            isEdit,
            store: route('admin.menu-categories.store'),
            update: isEdit ? route('admin.menu-categories.update', category.id) : null,
        },
    );

    return (
        <AdminLayout title={isEdit ? `Kategorie: ${category.name}` : 'Nová kategorie jídelníčku'}>
            <Head title="Kategorie jídelníčku" />

            <form onSubmit={submit} className="max-w-2xl space-y-6">
                <Card title="Údaje kategorie">
                    <Field label="Název" name="name" form={form} required />
                    <Field className="mt-4" label="Popis" name="description" form={form} type="textarea" />
                    <Field className="mt-4" label="Pořadí" name="sort_order" form={form} type="number" min="0" required />
                    <Field className="mt-4" label="Aktivní" name="is_active" form={form} type="checkbox" />
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit kategorii'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.menu-categories.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
