<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ServiceReservation extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'reserved_for' => 'datetime',
        'party_size' => 'integer',
        'price' => 'decimal:2',
    ];

    public const STATUSES = ['pending', 'confirmed', 'cancelled', 'completed'];

    public function guest(): BelongsTo
    {
        return $this->belongsTo(Guest::class);
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }
}
