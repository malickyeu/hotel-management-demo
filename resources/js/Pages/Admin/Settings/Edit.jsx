import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/admin/Card';
import Field from '@/Components/admin/Field';
import ImageField from '@/Components/admin/ImageField';
import { PrimaryButton } from '@/Components/admin/Buttons';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ setting }) {
    const form = useForm({
        name: setting.name ?? '',
        tagline: setting.tagline ?? '',
        description: setting.description ?? '',
        address: setting.address ?? '',
        city: setting.city ?? '',
        postal_code: setting.postal_code ?? '',
        country: setting.country ?? '',
        phone: setting.phone ?? '',
        email: setting.email ?? '',
        website: setting.website ?? '',
        checkin_time: setting.checkin_time ?? '',
        checkout_time: setting.checkout_time ?? '',
        primary_color: setting.primary_color ?? '#0ea5e9',
        latitude: setting.latitude ?? '',
        longitude: setting.longitude ?? '',
        wifi_name: setting.wifi_name ?? '',
        wifi_password: setting.wifi_password ?? '',
        logo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        form.post(route('admin.settings.update'), { forceFormData: true, preserveScroll: true });
    };

    return (
        <AdminLayout title="Nastavení hotelu">
            <Head title="Nastavení hotelu" />

            <form onSubmit={submit} className="max-w-4xl space-y-6">
                <Card title="Základní informace">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Název hotelu" name="name" form={form} required />
                        <Field label="Slogan" name="tagline" form={form} />
                    </div>
                    <Field className="mt-4" label="Popis" name="description" form={form} type="textarea" />
                </Card>

                <Card title="Kontakt a adresa">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Ulice a č.p." name="address" form={form} />
                        <Field label="Město" name="city" form={form} />
                        <Field label="PSČ" name="postal_code" form={form} />
                        <Field label="Země" name="country" form={form} />
                        <Field label="Telefon" name="phone" form={form} />
                        <Field label="E-mail" name="email" form={form} type="email" />
                        <Field label="Web" name="website" form={form} />
                    </div>
                </Card>

                <Card title="Provozní údaje">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Check-in" name="checkin_time" form={form} type="time" />
                        <Field label="Check-out" name="checkout_time" form={form} type="time" />
                        <Field label="Wi-Fi síť" name="wifi_name" form={form} />
                        <Field label="Wi-Fi heslo" name="wifi_password" form={form} />
                        <Field label="Zeměpisná šířka" name="latitude" form={form} type="number" step="0.0000001" />
                        <Field label="Zeměpisná délka" name="longitude" form={form} type="number" step="0.0000001" />
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Hlavní barva</label>
                            <input
                                type="color"
                                value={form.data.primary_color}
                                onChange={(e) => form.setData('primary_color', e.target.value)}
                                className="mt-1 h-10 w-20 cursor-pointer rounded border border-slate-300"
                            />
                        </div>
                    </div>
                </Card>

                <Card title="Logo">
                    <ImageField name="logo" form={form} previewUrl={setting.logo_url} aspect="aspect-square" />
                </Card>

                <PrimaryButton type="submit" disabled={form.processing}>Uložit nastavení</PrimaryButton>
            </form>
        </AdminLayout>
    );
}
