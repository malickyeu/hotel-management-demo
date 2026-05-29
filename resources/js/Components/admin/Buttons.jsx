import { Link } from '@inertiajs/react';

export function PrimaryLink({ href, children, className = '' }) {
    return (
        <Link
            href={href}
            className={`inline-flex items-center rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 ${className}`}
        >
            {children}
        </Link>
    );
}

export function SecondaryLink({ href, children, className = '' }) {
    return (
        <Link
            href={href}
            className={`inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 ${className}`}
        >
            {children}
        </Link>
    );
}

export function PrimaryButton({ children, disabled, className = '', ...props }) {
    return (
        <button
            {...props}
            disabled={disabled}
            className={`inline-flex items-center rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-50 ${className}`}
        >
            {children}
        </button>
    );
}
