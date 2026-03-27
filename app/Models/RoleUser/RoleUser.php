<?php

namespace App\Models\RoleUser;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RoleUser extends Model
{
    use HasFactory;
    protected $table = "orr_roles_orr_users";
    protected $primaryKey = 'role_user_id';
    public $incrementing = true;

    public $timestamps = false;
    protected $guarded = [];
}
