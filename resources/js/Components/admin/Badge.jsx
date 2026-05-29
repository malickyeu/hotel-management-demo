const TONES = {
    slate: 'bg-slate-100 text-slate-700',
    green: 'bg-emerald-100 text-emerald-700',
    red: 'bg-rose-100 text-rose-700',
    amber: 'bg-amber-100 text-amber-700',
    blue: 'bg-sky-100 text-sky-700',
    violet: 'bg-violet-100 text-violet-700',
};

// Sjednocené mapování stavů (rezervace + objednávky) na barvu a český popisek.
const STATUS = {
    pending: ['amber', 'Čeká'],
    confirmed: ['blue', 'Potvrzeno'],
    completed: ['green', 'Dokončeno'],
    cancelled: ['red', 'Zrušeno'],
    new: ['violet', 'Nová'],
    preparing: ['amber', 'Připravuje se'],
    delivered: ['blue', 'Doručeno'],
    paid: ['green', 'Zaplaceno'],
};

export function statusMeta(status) {
    return STATUS[status] ?? ['slate', status];
}

export default function Badge({ tone = 'slate', children }) {
    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone] ?? TONES.slate}`}>
            {children}
        </span>
    );
}

export function StatusBadge({ status }) {
    const [tone, label] = statusMeta(status);
    return <Badge tone={tone}>{label}</Badge>;
}

export function BoolBadge({ value, yes = 'Aktivní', no = 'Neaktivní' }) {
    return <Badge tone={value ? 'green' : 'slate'}>{value ? yes : no}</Badge>;
}
