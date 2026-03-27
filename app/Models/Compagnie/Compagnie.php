<?php

namespace App\Models\Compagnie;

use App\Models\Article\Article;
use App\Models\Brand\Brand;
use App\Models\Categorie\Categorie;
use App\Models\Client\Client;
use App\Models\Devise\Devise;
use App\Models\Entrepot\Entrepot;
use App\Models\Fournisseur\Fournisseur;
use App\Models\Mouvement\Mouvement;
use App\Models\Role\Role;
use App\Models\Stock\Inventaire\Inventaire;
use App\Models\Timezone\Timezone;
use App\Models\Type\Type;
use App\Models\Utilisateur\User;
use App\Models\Vente\Vente;
use Emadadly\LaravelUuid\Uuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Compagnie extends Model
{
    use HasFactory;
    // use HasFactory, Uuids;
    protected $table = 'soft_companies';
    protected $primaryKey = 'id';
    protected $guarded = [];
    protected $keyType = 'string';
    public $incrementing = false;

    protected $with = [
        // 'getDefaultCurrencyRelation',
        // 'getCurrenciesR',
        'getTimezoneRelation',
        // 'route',
    ];

    public function route($name, $parameters = [], $absolute = true)
    {
        return app('url')->route($name, array_merge([$this->comp_slug], $parameters), $absolute);
    }

    // public function getOwnerRelation(): BelongsTo
    // {
    //     return $this->belongsTo(User::class, 'user_id', 'id');
    // }

    // public function getTimezoneRelation(): BelongsTo
    // {
    //     return $this->belongsTo(Timezone::class, 'timezone_id', 'id');
    // }

    // public function getCurrenciesR(): BelongsToMany
    // {
    //     return $this->belongsToMany(Devise::class, 'soft_companies_soft_currencies', 'company_id', 'currency_id');
    // }

    // public function getDefaultCurrencyRelation(): BelongsToMany
    // {
    //     return $this->belongsToMany(Devise::class, 'soft_companies_soft_currencies', 'company_id', 'currency_id')
    //         ->wherePivot('company_currency_default', (int)true)
    //         ->withPivot(['company_currency_id', 'company_id', 'currency_id', 'company_currency_default']);
    // }

    // // public function getSettingsRelation(): HasMany{
    // //     return $this->hasMany(Devise::class, 'company_id', 'id');
    // // }

    // public function getCurrencyRelation(): HasMany
    // {
    //     return $this->hasMany(Devise::class, 'company_id', 'id');
    // }

    // public function getCurrenciesRelation(): HasMany
    // {
    //     return $this->hasMany(Devise::class, 'company_id', 'id');
    // }

    // public function getDefaultCurrencyRelationNew(): HasMany
    // {
    //     return $this->hasMany(Devise::class, 'company_id', 'id')
    //         ->where('cur_default', (int)true);
    // }

    // public function getUsersRelation(): BelongsToMany
    // {
    //     return $this->belongsToMany(User::class, 'soft_companies_soft_users', 'company_id', 'user_id');
    // }

    // public function getEntrepotsRelation(): HasMany
    // {
    //     return $this->hasMany(Entrepot::class, 'company_id', 'id');
    // }

    // public function getInventairesRelation(): HasMany
    // {
    //     return $this->hasMany(Inventaire::class, 'company_id', 'id');
    // }

    // public function getMouvementsRelation(): HasMany
    // {
    //     return $this->hasMany(Mouvement::class, 'company_id', 'id');
    // }

    // public function getArticlesRelation(): HasMany
    // {
    //     return $this->hasMany(Article::class, 'company_id', 'id');
    // }

    // public function getBrandsRelation(): HasMany
    // {
    //     return $this->hasMany(Brand::class, 'company_id', 'id');
    // }

    // public function getCategoriesRelation(): HasMany
    // {
    //     return $this->hasMany(Categorie::class, 'company_id', 'id');
    // }

    // public function getTypesRelation(): HasMany
    // {
    //     return $this->hasMany(Type::class, 'company_id', 'id');
    // }

    // public function getFournisseursRelation(): HasMany
    // {
    //     return $this->hasMany(Fournisseur::class, 'company_id', 'id');
    // }

    // public function getClientsRelation(): HasMany
    // {
    //     return $this->hasMany(Client::class, 'company_id', 'id');
    // }

    // public function getRolesRelation(): HasMany
    // {
    //     return $this->hasMany(Role::class, 'company_id', 'id');
    // }

    // public function getVentesRelation(): HasMany
    // {
    //     return $this->hasMany(Vente::class, 'company_id', 'id');
    // }
}
