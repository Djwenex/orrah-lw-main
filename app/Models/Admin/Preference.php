<?php

namespace App\Models\Admin;

use Emadadly\LaravelUuid\Uuids;
use App\Models\Timezone\Timezone;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Preference extends Model
{
    use HasFactory, Uuids;
    protected $table = 'orr_admins_preferences';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $with = [
        'getTimezoneRelation'
    ];

    public function getUserRelation(): BelongsTo {
        return $this->belongsTo(Admin::class, 'user_id', 'id');
    }

    public function getTimezoneRelation(): BelongsTo {
        return $this->belongsTo(Timezone::class, 'timezone_id', 'id');
    }


}
