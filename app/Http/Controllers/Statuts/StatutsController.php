<?php
namespace App\Http\Controllers\Statuts;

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

class StatutsController extends Controller
{
    public function download()
    {
        $filePathst = public_path('statuts/STATUTS-ORRAH-AMENDE-2025-A-Imprimer-et-notarier.pdf');

        if (!file_exists($filePathst)) {
            abort(404, 'Fichier non trouvé.');
        }

        return response()->download($filePathst, 'STATUTS-ORRAH-AMENDE-2025-A-Imprimer-et-notarier.pdf');
    }
}
