import { router } from '@inertiajs/react';

export default function DeleteButton({ url, label = 'Smazat', confirm = 'Opravdu smazat? Akci nelze vrátit zpět.' }) {
    const onClick = () => {
        if (window.confirm(confirm)) {
            router.delete(url, { preserveScroll: true });
        }
    };

    return (
        <button type="button" onClick={onClick} className="text-sm font-medium text-rose-600 hover:text-rose-700">
            {label}
        </button>
    );
}
