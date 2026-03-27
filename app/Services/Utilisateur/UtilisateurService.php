<?php

namespace App\Services\Utilisateur;

use App\Models\Utilisateur\User;
use App\Models\Compagnie\Compagnie;
use App\Models\Permission\Permission;
use App\Services\Compagnie\CompagnieService;

class UtilisateurService
{
    public function authenticatedUser()
    {
        return auth('admin')->user();
    }

    public function perPage()
    {
        return auth('admin')->user()->getPreferencesRelation?->per_page;
    }

    public function getDefaultCompanyId()
    {
        $defaultCompany = Compagnie::uuid((string) auth()
            ->user()
            ->getDefaultCompanyRelation[0]
            ->id)
            ->firstOrFail();
        return $defaultCompany->id;
    }

    public function getDefaultCompanyRoleUser()
    {
        $defaultCompanyId = $this->getDefaultCompanyId();
        // to loop inside
        // get_default_company_relation
        // $roleId = array_filter();
    }

    public function getUserPermissions()
    {
        $userRole = auth('admin')->user() ? auth('admin')->user()->getRolesRelation[0] : null;
        $userId = auth('admin')->user() ? auth('admin')->user()->id : null;
        return Permission::whereHas(
            'getRolesRelation',
            fn ($query) => $query->where('role_id', $userRole->id)
        )
            ->orWhereHas(
                'getUsersRelation',
                fn ($query) => $query->where('user_id', $userId)
            )->distinct()->pluck("permission_slug")->all();
    }
}
