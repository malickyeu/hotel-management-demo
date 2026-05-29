<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class TvDevice extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'is_online' => 'boolean',
        'last_seen_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (TvDevice $device) {
            if (empty($device->auth_token)) {
                $device->auth_token = static::generateToken();
            }
        });
    }

    public static function generateToken(): string
    {
        return Str::lower(Str::random(48));
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }
}
