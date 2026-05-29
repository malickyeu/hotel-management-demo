<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Room extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'floor' => 'integer',
        'capacity' => 'integer',
        'price_per_night' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function tvDevices(): HasMany
    {
        return $this->hasMany(TvDevice::class);
    }

    public function guests(): HasMany
    {
        return $this->hasMany(Guest::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
