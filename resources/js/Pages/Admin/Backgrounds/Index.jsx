import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import { PrimaryButton } from '@/Components/admin/Buttons';
import { BoolBadge } from '@/Components/admin/Badge';
import DeleteButton from '@/Components/admin/DeleteButton';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ backgrounds }) {
    const form = useForm({ title: '', image: null, is_active: true });

    const upload = (e) => {
        e.preventDefault();
        form.transform((d) => ({ ...d, is_active: d.is_active ? 1 : 0 }));
        form.post(route('admin.backgrounds.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.reset('title', 'image'),
        });
    };

    const toggle = (bg) => {
        router.patch(route('admin.backgrounds.update', bg.id),
            { title: bg.title, is_active: bg.is_active ? 0 : 1, sort_order: bg.sort_order },
            { preserveScroll: true });
    };

    return (
        <AdminLayout title="Pozadí aplikace">
            <Head title="Pozadí aplikace" />

            <div className="grid gap-6 lg:grid-cols-3">
                <Card title="Nahrát pozadí" description="FHD 1920 × 1080. Aktivní pozadí se v aplikaci rotují." className="lg:col-span-1">
                    <form onSubmit={upload} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Název</label>
                            <input
                                type="text"
                                value={form.data.title}
                                onChange={(e) => form.setData('title', e.target.value)}
                                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
                            />
                            {form.errors.title && <p className="mt-1 text-sm text-rose-600">{form.errors.title}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Obrázek</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => form.setData('image', e.target.files?.[0] ?? null)}
                                className="mt-1 block w-full text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-sky-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-sky-700 hover:file:bg-sky-100"
                            />
                            {form.errors.image && <p className="mt-1 text-sm text-rose-600">{form.errors.image}</p>}
                        </div>
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={form.data.is_active} onChange={(e) => form.setData('is_active', e.target.checked)} className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                            <span className="text-sm text-slate-700">Aktivní</span>
                        </label>
                        <PrimaryButton type="submit" disabled={form.processing}>Nahrát</PrimaryButton>
                    </form>
                </Card>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
                    {backgrounds.length === 0 && <p className="text-slate-400">Zatím žádná pozadí.</p>}
                    {backgrounds.map((bg) => (
                        <div key={bg.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                            <div className="aspect-video bg-slate-100">
                                <img src={bg.image_url} alt={bg.title} className="h-full w-full object-cover" />
                            </div>
                            <div className="flex items-center justify-between gap-2 p-3">
                                <div>
                                    <div className="font-medium text-slate-800">{bg.title}</div>
                                    <BoolBadge value={bg.is_active} />
                                </div>
                                <div className="flex items-center gap-3">
                                    <button onClick={() => toggle(bg)} className="text-sm font-medium text-sky-600 hover:text-sky-700">
                                        {bg.is_active ? 'Deaktivovat' : 'Aktivovat'}
                                    </button>
                                    <DeleteButton url={route('admin.backgrounds.destroy', bg.id)} confirm="Smazat pozadí?" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}
