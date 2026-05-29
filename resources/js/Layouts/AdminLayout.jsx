import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const NAV = [
    { section: 'Provoz', items: [
        { label: 'Přehled', route: 'admin.dashboard', match: 'dashboard' },
        { label: 'Hosté', route: 'admin.guests.index', match: 'guests' },
        { label: 'Objednávky', route: 'admin.orders.index', match: 'orders' },
        { label: 'Rezervace služeb', route: 'admin.service-reservations.index', match: 'service-reservations' },
    ]},
    { section: 'Ubytování', items: [
        { label: 'Pokoje', route: 'admin.rooms.index', match: 'rooms' },
        { label: 'TV zařízení', route: 'admin.tv-devices.index', match: 'tv-devices' },
    ]},
    { section: 'Nabídka', items: [
        { label: 'Kategorie služeb', route: 'admin.service-categories.index', match: 'service-categories' },
        { label: 'Služby', route: 'admin.services.index', match: 'services' },
        { label: 'Kategorie jídelníčku', route: 'admin.menu-categories.index', match: 'menu-categories' },
        { label: 'Jídelní lístek', route: 'admin.menu-items.index', match: 'menu-items' },
    ]},
    { section: 'Nastavení', items: [
        { label: 'Pozadí aplikace', route: 'admin.backgrounds.index', match: 'backgrounds' },
        { label: 'Nastavení hotelu', route: 'admin.settings.edit', match: 'settings' },
    ]},
];

function Flash() {
    const { flash } = usePage().props;
    const [msg, setMsg] = useState(null);

    useEffect(() => {
        const next = flash?.success
            ? { type: 'success', text: flash.success }
            : flash?.error
                ? { type: 'error', text: flash.error }
                : null;
        setMsg(next);
        if (next) {
            const t = setTimeout(() => setMsg(null), 4000);
            return () => clearTimeout(t);
        }
    }, [flash]);

    if (!msg) return null;

    return (
        <div className={`fixed right-4 top-4 z-50 rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${
            msg.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
        }`}>
            {msg.text}
        </div>
    );
}

export default function AdminLayout({ title, actions, children }) {
    const page = usePage();
    const { hotel, auth } = page.props;
    const current = page.url.replace(/^\//, '');
    const [open, setOpen] = useState(false);

    const isActive = (match) => {
        if (match === 'dashboard') return current === 'admin' || current === 'admin/';
        return current.startsWith('admin/' + match);
    };

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800">
            <Flash />

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-slate-900 text-slate-200 transition-transform md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-500 font-bold text-white">H</div>
                    <span className="truncate font-semibold text-white">{hotel?.name ?? 'Hotel'}</span>
                </div>
                <nav className="space-y-6 px-3 py-5">
                    {NAV.map((group) => (
                        <div key={group.section}>
                            <div className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                {group.section}
                            </div>
                            <div className="space-y-1">
                                {group.items.map((item) => (
                                    <Link
                                        key={item.route}
                                        href={route(item.route)}
                                        className={`block rounded-md px-3 py-2 text-sm transition ${
                                            isActive(item.match)
                                                ? 'bg-sky-500 font-medium text-white'
                                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>
            </aside>

            {/* Obsah */}
            <div className="md:pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm md:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            className="rounded-md p-2 text-slate-500 hover:bg-slate-100 md:hidden"
                            onClick={() => setOpen((v) => !v)}
                            aria-label="Menu"
                        >
                            ☰
                        </button>
                        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        {actions}
                        <div className="hidden text-right text-sm sm:block">
                            <div className="font-medium text-slate-700">{auth?.user?.name}</div>
                            <div className="flex items-center justify-end gap-2 text-xs text-slate-500">
                                <Link href={route('profile.edit')} className="hover:text-sky-600">Profil</Link>
                                <span>·</span>
                                <Link href={route('logout')} method="post" as="button" className="hover:text-rose-600">
                                    Odhlásit se
                                </Link>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-4 md:p-8">{children}</main>
            </div>
        </div>
    );
}
