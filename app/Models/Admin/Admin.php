<?php

namespace App\Models\Admin;
use App\Models\Admin\Preference;
use App\Models\Timezone\Timezone;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Admin extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    // protected $guard = 'admin';

    protected $table = 'orr_users';
    protected $primaryKey = 'id';

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    protected $with = [
        // 'getCompaniesRelation',
        // 'getDefaultCompanyRelation.getDefaultCurrencyRelation',
        // 'getTimezoneRelation',
        'getPreferencesRelation'
        // 'getDefaultCompanyRoleRelation',
        // 'test_relaion'
    ];

    public function getTimezoneRelation(): BelongsTo {
        return $this->belongsTo(Timezone::class, 'timezone_id', 'id');
    }

    public function getPreferencesRelation(): HasOne {
        return $this->hasOne(Preference::class, 'user_id', 'id');
    }
}
