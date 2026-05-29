import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import ImageField from '@/Components/admin/ImageField';
import { PrimaryButton, SecondaryLink } from '@/Components/admin/Buttons';
import { useResourceForm } from '@/Components/admin/useResourceForm';
import { Head } from '@inertiajs/react';

export default function Form({ item = null, categories }) {
    const isEdit = !!item;

    const { form, submit } = useResourceForm(
        {
            menu_category_id: item?.menu_category_id ?? '',
            name: item?.name ?? '',
            description: item?.description ?? '',
            price: item?.price ?? 0,
            currency: item?.currency ?? 'CZK',
            allergens: item?.allergens ?? [],
            is_vegetarian: item?.is_vegetarian ?? false,
            is_vegan: item?.is_vegan ?? false,
            is_gluten_free: item?.is_gluten_free ?? false,
            is_available: item?.is_available ?? true,
            sort_order: item?.sort_order ?? 0,
            image: null,
        },
        {
            isEdit,
            store: route('admin.menu-items.store'),
            update: isEdit ? route('admin.menu-items.update', item.id) : null,
        },
    );

    const allergensText = (form.data.allergens ?? []).join(', ');
    const onAllergens = (e) => {
        const list = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
        form.setData('allergens', list);
    };

    return (
        <AdminLayout title={isEdit ? `Položka: ${item.name}` : 'Nová položka jídelníčku'}>
            <Head title="Položka jídelníčku" />

            <form onSubmit={submit} className="max-w-3xl space-y-6">
                <Card title="Údaje položky">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Kategorie" name="menu_category_id" form={form} type="select" options={categories} required />
                        <Field label="Název" name="name" form={form} required />
                        <Field label="Cena" name="price" form={form} type="number" step="0.01" min="0" required />
                        <Field label="Měna" name="currency" form={form} required />
                        <Field label="Pořadí" name="sort_order" form={form} type="number" min="0" required />
                    </div>
                    <Field className="mt-4" label="Popis" name="description" form={form} type="textarea" />

                    <div className="mt-4">
                        <label className="block text-sm font-medium text-slate-700">Alergeny</label>
                        <input
                            type="text"
                            value={allergensText}
                            onChange={onAllergens}
                            placeholder="lepek, mléko, vejce"
                            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
                        />
                        <p className="mt-1 text-xs text-slate-400">Oddělujte čárkou.</p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-6">
                        <Field label="Vegetariánské" name="is_vegetarian" form={form} type="checkbox" />
                        <Field label="Veganské" name="is_vegan" form={form} type="checkbox" />
                        <Field label="Bez lepku" name="is_gluten_free" form={form} type="checkbox" />
                        <Field label="Dostupné" name="is_available" form={form} type="checkbox" />
                    </div>
                </Card>

                <Card title="Fotografie">
                    <ImageField name="image" form={form} previewUrl={item?.image_url} aspect="aspect-[4/3]" />
                </Card>

                <div className="flex items-center gap-3">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {isEdit ? 'Uložit změny' : 'Vytvořit položku'}
                    </PrimaryButton>
                    <SecondaryLink href={route('admin.menu-items.index')}>Zrušit</SecondaryLink>
                </div>
            </form>
        </AdminLayout>
    );
}
