<?php
namespace App\Http\Controllers\Travaux;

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

class TravauxController extends Controller
{
    public function download()
    {
        $filePathtr = public_path('travauxrehabilitation/Presentation-travaux-rehabilitation-ecole.pptx');

        if (!file_exists($filePathtr)) {
            abort(404, 'Fichier non trouvé.');
        }

        return response()->download($filePathtr, 'Presentation-travaux-rehabilitation-ecole.pptx');
    }
}