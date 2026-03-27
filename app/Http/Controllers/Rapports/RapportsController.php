<?php
namespace App\Http\Controllers\Rapports;

use App\Http\Controllers\Controller;
// use App\Http\Requests\Profil\ProfilPreferencesUpdateRequest;
// use App\Http\Requests\Profil\ProfilUpdateRequest;
// use App\Models\Timezone\Timezone;
// use App\Models\Utilisateur\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class RapportsController extends Controller
{
    public function download()
    {
        $filePath = public_path('rapports/rapport-annuel-orrah-2023-2024.pdf');

        if (!file_exists($filePath)) {
            abort(404, 'Fichier non trouvé.');
        }

        return response()->download($filePath, 'Rapport_annuel_ORRAH_2023-2024.pdf');
    }
}
