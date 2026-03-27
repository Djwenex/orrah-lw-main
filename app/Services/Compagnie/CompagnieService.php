<?php
namespace App\Services\Compagnie;

use App\Models\Compagnie\Compagnie;
use App\Models\Devise\Devise;
use App\Models\Role\Role;
use Illuminate\Support\Facades\DB;

class CompagnieService {
    public function getDefaultCompany(){
        if(auth()->user() && auth()->user()->getDefaultCompanyRelation->isNotEmpty()){
            $defaultCompany = Compagnie::where('id', (string) auth()
                ->user()
                ->getDefaultCompanyRelation[0]
                ->id)
                    ->firstOrFail();

            // return (string) auth()
            //     ->user()
            //     ->getDefaultCompanyRelation[0]
            //     ->id;
            // dd($defaultCompany);
            return $defaultCompany;
        }
        return null;
        // return auth()->user() ? Compagnie::uuid((string) auth()
        //     ->user()
        //     ->getDefaultCompanyRelation[0]
        //     ->id)
        //         ->firstOrFail() : null;
    }

    public function getDefaultCompanyId(){
        // dd(auth()->user()->getDefaultCompanyRelation->isNotEmpty());
        if(auth()->user() && auth()->user()->getDefaultCompanyRelation->isNotEmpty()){
            $defaultCompany = Compagnie::where('id', (string) auth()
            ->user()
            ->getDefaultCompanyRelation[0]
            ->id)
                ->firstOrFail();

            // dd($defaultCompany->id);
            return $defaultCompany->id;
        } else if(auth()->user() && auth()->user()->getCompaniesRelation->isNotEmpty()) {
            $defaultCompany = Compagnie::where('id', (string) auth()
                ->user()
                ->getCompaniesRelation[0]
                ->id)
                    ->firstOrFail();
            return $defaultCompany->id;
        }
        else{
            return null;
        }
    }

    public function getDefaultCompanyCurencies(){
        return auth()->user() ?? Compagnie::uuid((string) auth()
            ->user()
            ->getDefaultCompanyRelation[0]
            ->id)
                ->getDefaultCurrencyRelationNew()
                ->first();
    }

    public function getDefaultCompanyCurrencies(){
        $defaultCompanyId = auth()->user() ? $this->getDefaultCompanyId() : null;
        $currencyIds = DB::table('soft_companies_soft_currencies')
            // ->where('company_currency_default', (int)true)
            ->where('company_id', $defaultCompanyId)
            ->distinct()
            ->pluck('currency_id');
        
        // dd($data);
        // dd(Devise::whereIn('id', $currencyIds)->latest()->get());
        return auth()->user() ? Devise::whereIn('id', $currencyIds)->latest()->paginate() : null;
    }
    
    public function getDefaultCompanyCurrency(){
        $defaultCompanyId = auth()->user() ? $this->getDefaultCompanyId() : null;
        $currency_id = DB::table('soft_companies_soft_currencies')
            ->where('company_currency_default', (int)true)
            ->where('company_id', $defaultCompanyId)
            ->pluck('currency_id')
            ->first();
        return auth()->user() ? Devise::where('id', '=', $currency_id)->first() : null;
    }

    public function getCompaniesUsers(){
        return auth()->user() ? auth()
            ->user()
            ->getCompaniesRelation : null;
    }

    public function getDefaultCompanyRoles(){
        return auth()->user() ? Compagnie::uuid((string) auth()
            ->user()
            ->getDefaultCompanyRelation[0]
            ->id)
                ->getRolesRelation : null;
    }

    public function getRolesUser(){
        return auth()->user() ? auth()->user()->getDefaultCompanyRoleRelation : null;
    }

    public function getDefaultCompanyRoleIdUser() {
        $defaultCompanyId = auth()->user() ? $this->getDefaultCompanyId() : null;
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

            $roleUser = array_filter($rolesUserArray, function($item) use($defaultCompanyId){
                return $item['company_id'] === $defaultCompanyId;
            });

            // dd($roleUser);


            $newArray = array_values($roleUser);

            // $newArray = array_first($roleUser, function($value, $key){
            //     return $value;
            // });

            // dd($newArray);
            // array_f

            return $newArray[0]['role_id'];
        }
        return null;


        // foreach ($this->getRolesUser() as $role) {
        //     $rolesUser[] = $role->id;
        // }

        // return $rolesUser;
        // to loop inside
        // get_default_company_role_relation
        // get_default_company_relation


        // return Role::where('id', )->where('company_id', $this->getDefaultCompanyId()[0])->get();
    }

    public function getDefaultCompanyRoleUser() {
        $roleId = auth()->user() ? $this->getDefaultCompanyRoleIdUser() : null;
        return auth()->user() ? Role::uuid($roleId) : null;
    }

    public function getCompanySettings(){
        return DB::table('soft_company')
            ->where('comp_statut', (int)true)
            // ->where('company_id', $currentCompanyId)
            // ->pluck('currency_id')
            ->first();
    }
}
