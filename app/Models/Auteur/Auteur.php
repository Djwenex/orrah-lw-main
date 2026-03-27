<?php

namespace App\Models\Auteur;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Auteur extends Model
{
    use HasFactory;

    protected $table = 'orr_users';
    protected $primaryKey = 'ID';
}
