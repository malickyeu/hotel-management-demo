import { useForm } from '@inertiajs/react';

/**
 * Sjednocené odeslání CRUD formuláře přes Inertii.
 * - vždy posílá multipart (kvůli uploadům obrázků),
 * - převádí booleany na 1/0 (Laravel pravidlo `boolean`),
 * - u editace přidává _method=put (spoofing pro PHP multipart).
 */
export function useResourceForm(initial, { isEdit = false, store, update } = {}) {
    const form = useForm(initial);

    const submit = (e) => {
        e?.preventDefault?.();

        const url = isEdit ? update : store;

        // Pozn.: v Inertia React transform() nevrací form (není chainovatelné),
        // proto voláme transform() a post() odděleně.
        form.transform((data) => {
            const out = {};
            for (const [key, value] of Object.entries(data)) {
                out[key] = typeof value === 'boolean' ? (value ? 1 : 0) : value;
            }
            if (isEdit) {
                out._method = 'put';
            }
            return out;
        });

        form.post(url, { forceFormData: true, preserveScroll: true });
    };

    return { form, submit };
}
