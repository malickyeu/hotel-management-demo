import { useState } from 'react';

/**
 * Nahrání obrázku s náhledem. Napojené na Inertia useForm.
 * - vybraný soubor uloží do form.data[name],
 * - u editace umožní stávající obrázek odebrat (form.data[name + '_remove']).
 */
export default function ImageField({ label, name, form, previewUrl = null, hint = null, aspect = 'aspect-video' }) {
    const [preview, setPreview] = useState(previewUrl);
    const [removed, setRemoved] = useState(false);
    const error = form.errors[name];

    const onSelect = (e) => {
        const file = e.target.files?.[0] ?? null;
        form.setData(name, file);
        form.setData(name + '_remove', false);
        setRemoved(false);
        setPreview(file ? URL.createObjectURL(file) : previewUrl);
    };

    const onRemove = () => {
        form.setData(name, null);
        form.setData(name + '_remove', true);
        setRemoved(true);
        setPreview(null);
    };

    return (
        <div>
            {label && <label className="block text-sm font-medium text-slate-700">{label}</label>}

            <div className="mt-1 flex items-start gap-4">
                <div className={`${aspect} w-40 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-50`}>
                    {preview ? (
                        <img src={preview} alt="" className="h-full w-full object-cover" />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                            bez obrázku
                        </div>
                    )}
                </div>

                <div className="space-y-2">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={onSelect}
                        className="block text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-sky-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-sky-700 hover:file:bg-sky-100"
                    />
                    {previewUrl && !removed && (
                        <button type="button" onClick={onRemove} className="text-xs text-rose-600 hover:underline">
                            Odebrat obrázek
                        </button>
                    )}
                    {hint && <p className="text-xs text-slate-400">{hint}</p>}
                </div>
            </div>

            {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
        </div>
    );
}
