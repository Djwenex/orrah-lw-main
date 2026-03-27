<?php

namespace App\Http\Controllers\Auth\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Profil\ProfilPasswordUpdateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class PasswordController extends Controller
{
    /**
     * Update the user's password.
     */
    public function update(ProfilPasswordUpdateRequest $request): RedirectResponse
    {
        $request->validated();
        // $validated = $request->validate([
        //     'current_password' => ['required', 'current_password'],
        //     'password' => ['required', Password::defaults(), 'confirmed'],
        // ]);

        $request->user('admin')->update([
            'password' => Hash::make($request['password']),
        ]);

        return back()->with("success", "<p>Votre mot de passe a été mis à jour avec succès.</p>");
    }
}
