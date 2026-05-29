<?php

namespace App\Http\Controllers\Concerns;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

trait HandlesUploads
{
    /**
     * Uloží nahraný soubor na 'public' disk. Pokud nový soubor není odeslán,
     * vrátí stávající cestu. Při výměně smaže původní soubor.
     */
    protected function storeUpload(Request $request, string $field, string $dir, ?string $current = null): ?string
    {
        if ($request->boolean($field.'_remove') && $current) {
            Storage::disk('public')->delete($current);

            return null;
        }

        if ($request->hasFile($field)) {
            if ($current) {
                Storage::disk('public')->delete($current);
            }

            return $request->file($field)->store($dir, 'public');
        }

        return $current;
    }
}
