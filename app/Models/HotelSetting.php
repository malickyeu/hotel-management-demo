<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HotelSetting extends Model
{
    protected $guarded = [];

    protected $casts = [
        'latitude' => 'float',
        'longitude' => 'float',
    ];

    /**
     * Vrátí jediný (singleton) řádek nastavení; vytvoří prázdný, pokud chybí.
     */
    public static function current(): self
    {
        return static::query()->firstOrCreate(['id' => 1], ['name' => 'Můj hotel']);
    }
}
