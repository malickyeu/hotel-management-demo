const baseInput =
    'mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm disabled:bg-slate-50';

/**
 * Univerzální pole formuláře napojené na Inertia useForm.
 * Podporuje typy: text, email, number, password, date, datetime-local,
 * time, color, textarea, select, checkbox.
 */
export default function Field({
    label,
    name,
    form,
    type = 'text',
    options = [],
    required = false,
    hint = null,
    placeholder = '',
    className = '',
    ...rest
}) {
    const value = form.data[name] ?? (type === 'checkbox' ? false : '');
    const error = form.errors[name];
    const setValue = (v) => form.setData(name, v);

    if (type === 'checkbox') {
        return (
            <label className={`flex items-center gap-2 ${className}`}>
                <input
                    type="checkbox"
                    checked={!!value}
                    onChange={(e) => setValue(e.target.checked)}
                    className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <span className="text-sm text-slate-700">{label}</span>
            </label>
        );
    }

    return (
        <div className={className}>
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label} {required && <span className="text-rose-500">*</span>}
                </label>
            )}

            {type === 'textarea' ? (
                <textarea
                    className={baseInput}
                    rows={4}
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => setValue(e.target.value)}
                    {...rest}
                />
            ) : type === 'select' ? (
                <select className={baseInput} value={value ?? ''} onChange={(e) => setValue(e.target.value)} {...rest}>
                    <option value="">— vyberte —</option>
                    {options.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    className={baseInput}
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => setValue(type === 'number' ? e.target.value : e.target.value)}
                    {...rest}
                />
            )}

            {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
            {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
        </div>
    );
}
