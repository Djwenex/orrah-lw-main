<?php

namespace App\Models\Permission;

use App\Models\Admin\Admin;
use App\Models\Role\Role;
use Emadadly\LaravelUuid\Uuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Permission extends Model
{
    use HasFactory, Uuids;

    protected $table = 'soft_permissions';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'permission_slug',
    ];

    protected $guarded = [];

    public function getRolesRelation(): BelongsToMany{
        return $this->belongsToMany(Role::class, 'orr_permissions_orr_roles', 'permission_id', 'role_id');
    }

    public function getUsersRelation(): BelongsToMany{
        return $this->belongsToMany(Admin::class, 'orr_permissions_orr_users', 'permission_id', 'user_id');
    }
}
