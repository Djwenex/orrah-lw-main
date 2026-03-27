<?php

namespace App\Http\Controllers\Admin\Dashboard;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Services\Utilisateur\UtilisateurService;

class DashboardController extends Controller
{
    public $compagnieService, $userService;
    public function __construct(UtilisateurService $userService)
    {
        // $this->compagnieService = $compagnieService;
        $this->userService = $userService;
    }


    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        // dump($this->compagnieService->getDefaultCompanyRoleIdUser());
        $title = "Tableau de bord";

        // dd($plaintesCount);

        return Inertia::render("Authenticated/Dashboard/DashboardPage", [
            "title" => $title,
        ]);
    }
}
