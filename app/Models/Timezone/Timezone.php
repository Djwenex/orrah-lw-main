<?php

namespace App\Models\Timezone;

use Emadadly\LaravelUuid\Uuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Timezone extends Model
{
    use HasFactory, Uuids;
    protected $table = 'orr_timezones';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    public $incrementing = false;
}
