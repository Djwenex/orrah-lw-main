<?php

namespace App\Http\Controllers\Profils;

use App\Http\Controllers\Controller;
use App\Http\Requests\Profil\ProfilPreferencesUpdateRequest;
use App\Http\Requests\Profil\ProfilUpdateRequest;
use App\Models\Timezone\Timezone;
// use App\Models\Utilisateur\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProfilsController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function index(Request $request): Response
    {
        $user = auth('admin')->user();
        // $subTitle = $user->name;
        $title = "Mon Profil";
        $timezones = Timezone::orderBy("offset")->get();
        // dd($timezones);
        return Inertia::render("Authenticated/Profil/ProfilPage", [
            "title" => $title,
            "user" => $user,
            "timezones" => $timezones,
            // "timezones" => null,
        ]);
    }

    public function update(ProfilUpdateRequest $request): RedirectResponse
    {
        $request->user('admin')->fill($request->validated());

        if ($request->user('admin')->isDirty('email')) {
            $request->user('admin')->email_verified_at = null;
        }

        if ($request->user('admin')->isDirty('user_nom')) {
            $request->user('admin')->user_nom = strtoupper($request->input("user_nom"));
        }

        $request->user('admin')->save();

        // return Redirect::route('profil.index');
        // return back()->with("success", "<p>Profil modifié.</p>");
            return back()->with("success", "<p>Vos informations ont été mises à jour avec succès.</p>");
    }

    public function updatePreferences(ProfilPreferencesUpdateRequest $request): RedirectResponse
    {
        $request->user('admin')->fill($request->validated());
        // dd($request);

        // if ($request->user()->isDirty('per_page')) {
        // $request->user()->isDirty('per_page') ?: $request->user()->per_page = $request->per_page;
        $request->user('admin')->getPreferencesRelation->isDirty('per_page') ?: $request->user('admin')->getPreferencesRelation()->update(['per_page' => $request->per_page]);
        // }

        // if ($request->user()->isDirty('timezone_id')) {
        // $request->user('admin')->isDirty('timezone_id') ?: $request->user()->timezone_id = (string)$request->timezone;
        // $request->user('admin')->getPreferencesRelation->isDirty('timezone_id') ?: $request->user('admin')->getPreferencesRelation()->update(['timezone_id' => $request->timezone]);
        // }

        if ($request->user('admin')->save());

        // return Redirect::route('profil.index');
        // return back()->with("success", "<p>Profil modifié.</p>");
            return back()->with("success", "<p>Vos préférences ont été mises à jour avec succès.</p>");
        return back()->with("error", "<p>Erreur survenue lors de la mise a jour de vos preferences.</p>");
    }

    public function destroy(Request $request)
    {
    }
}
