<?php
namespace App\Http\Controllers\Presentations;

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

class PresentationsController extends Controller
{
    public function download()
    {
        $filePath2 = public_path('presentations/REACH-Haiti-MSNA-2025-Presentation-Protection.pdf');

        if (!file_exists($filePath2)) {
            abort(404, 'Fichier non trouvé.');
        }

        return response()->download($filePath2, 'REACH Haiti MSNA 2025 Presentation_Protection.pdf');
    }
}
