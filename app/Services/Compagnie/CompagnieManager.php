<?php

namespace App\Services\Compagnie;

use App\Models\Compagnie\Compagnie;
use App\Models\Devise\Devise;
use App\Models\Role\Role;
use DragonCode\Support\Facades\Helpers\Boolean;
use Illuminate\Support\Facades\DB;

class CompagnieManager
{
    /*
     * @var null|App\Tenant
     */
    private $company;

    public function setTenant(?Compagnie $company)
    {
        $this->company = $company;
        return $this;
    }

    // public function getTenant()
    public function getTenant(): ?Compagnie
    {
        return $this->company;
    }

    public function loadTenant($identifier): bool
    {
        // dd(auth()->user());
        // Identify the company here
        $compagnie = Compagnie::where('comp_slug', '=', $identifier)->first();

        if ($compagnie) {
            $isUserCollaborator = $compagnie->getUsersRelation->contains(function ($user) {
                return auth()->check() ? $user->id === auth()->user()->id : redirect()->route('login');
            });
            if ($isUserCollaborator) {
                $this->setTenant($compagnie);
                return true;
            }
            return false;
        }

        return false;
    }

    public function getRolesUser(){
        return auth()->user() ? auth()->user()->getDefaultCompanyRoleRelation : null;
    }

    public function getCurrentCompanyRoleUser() {
        $currentCompanyId = auth()->user() ? $this->getTenant()->id : null;
        $rolesUserArray = [];
        // $rolesUser[] = $this->getRolesUser();
        // return $this->getRolesUser();

        if(strlen($this->getRolesUser()) > 0){
            foreach ($this->getRolesUser() as $role) {
                $rolesUserArray[] = [
                    "role_id" => $role->id,
                    "company_id" => $role->company_id
                ];
            }

            $roleUser = array_filter($rolesUserArray, function($item) use($currentCompanyId){
                return $item['company_id'] === $currentCompanyId;
            });

            $newArray = array_values($roleUser);

            $currentRoleUserId = $newArray[0]['role_id'];

            // return $newArray[0]['role_id'];
            return auth()->user() ? Role::uuid($currentRoleUserId) : null;
        }
        return null;
    }

    public function getCurrentCompanyRoles(){
        return auth()->user() ? $this->getTenant()->getRolesRelation : null;
    }

    // public function getCompanySettings(){
    //     return DB::table('soft_company')
    //         ->where('comp_statut', (int)true)
    //         ->first();
    // }

    public function getDefaultCompanyCurrency(){
        $currentCompanyId = auth()->user() ? $this->getTenant()->id : null;
        $currency_id = DB::table('soft_companies_soft_currencies')
            ->where('company_currency_default', (int)true)
            ->where('company_id', $currentCompanyId)
            ->pluck('currency_id')
            ->first();
        return auth()->user() ? Devise::where('id', '=', $currency_id)->first() : null;
    }
}
