<?php

namespace App\Models\Role;

use App\Models\Admin\Admin;
use Emadadly\LaravelUuid\Uuids;
use App\Models\Permission\Permission;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Role extends Model
{
    use HasFactory, Uuids;

    protected $table = 'orr_roles';
    protected $primaryKey = 'id';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'role_nom',
        'role_description',
        'role_slug',
        'role_statut',
        'company_id',
    ];
    protected $guarded = ['role_editable'];
    // protected $cast = ['role_editable' => 1];

    // public function getCompanyRelation(): BelongsTo{
    //     return $this->belongsTo(Compagnie::class, 'company_id', 'id');
    // }

    public function getUsersRelation(): BelongsToMany{
        return $this->belongsToMany(Admin::class, 'orr_roles_orr_users', 'role_id', 'user_id');
            // ->wherePivot('comp_defaut', (int)true)
            // ->withPivot(['comp_defaut', 'company_user_owner']);
    }

    public function getPermissionsRelation(): BelongsToMany{
        return $this->belongsToMany(Permission::class, 'orr_permissions_orr_roles', 'role_id', 'permission_id');
    }
}
