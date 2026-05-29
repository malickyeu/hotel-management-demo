export function Table({ children, className = '' }) {
    return (
        <div className={`overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>
            <table className="min-w-full divide-y divide-slate-200 text-sm">{children}</table>
        </div>
    );
}

export function THead({ children }) {
    return (
        <thead className="bg-slate-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{children}</tr>
        </thead>
    );
}

export function Th({ children, className = '' }) {
    return <th className={`px-4 py-3 ${className}`}>{children}</th>;
}

export function TBody({ children }) {
    return <tbody className="divide-y divide-slate-100">{children}</tbody>;
}

export function TRow({ children }) {
    return <tr className="hover:bg-slate-50">{children}</tr>;
}

export function Td({ children, className = '' }) {
    return <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;
}

export function Empty({ colSpan, text = 'Žádné záznamy.' }) {
    return (
        <tr>
            <td colSpan={colSpan} className="px-4 py-10 text-center text-slate-400">
                {text}
            </td>
        </tr>
    );
}
