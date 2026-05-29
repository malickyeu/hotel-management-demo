const czk = new Intl.NumberFormat('cs-CZ', {
    style: 'currency',
    currency: 'CZK',
    maximumFractionDigits: 0,
});

export function formatMoney(value, currency = 'CZK') {
    if (value === null || value === undefined) return '—';
    if (currency === 'CZK') return czk.format(value);
    return new Intl.NumberFormat('cs-CZ', { style: 'currency', currency }).format(value);
}

export function formatDuration(minutes) {
    if (!minutes) return '—';
    if (minutes < 60) return `${minutes} min`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
}
