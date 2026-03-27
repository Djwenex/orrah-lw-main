<?php

namespace App\Http\Controllers\Auth\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\Admin\AdminLoginRequest;
use App\Http\Requests\Auth\LoginRequest;
use App\Providers\RouteServiceProvider;
use App\Services\Compagnie\CompagnieManager;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\URL;
use Tightenco\Ziggy\Ziggy;

class AuthenticatedSessionController extends Controller
{
    protected $compagnieManager;
    public function __construct(CompagnieManager $compagnieManager)
    {
        $this->compagnieManager = $compagnieManager;
        // $this->middleware(\App\Http\Middleware\Compagnie\SetDefaultCompanySlugForUrls::class, ["only" => "store"]);
        // $this->middleware(\App\Http\Middleware\Compagnie\SetDefaultCompanySlugForUrls::class, ["only" => "store"]);
    }
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Admin/Login', [
            'canResetPassword' => Route::has('admin.password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(AdminLoginRequest $request): RedirectResponse
    {
        // die($request->company);
        // $request->company
        $request->authenticate();
        // dd($this->compagnieManager->getTenant());

        $request->session()->regenerate();

        // $this->middleware(\App\Http\Middleware\Compagnie\SetDefaultCompanySlugForUrls::class);
        // dd($request->user());
        // dd($this->compagnieManager->getTenant());
        // URL::defaults(['compagnieSlug' => $request->user()->getDefaultCompanyRelation[0]->comp_slug]);
        // $request->route()->forgetParameter('compagnieSlug');
        // $request->merge(['company' => $this->compagnieManager->getTenant()]);
        // fn() => array_merge((new Ziggy)->toArray());

        return redirect()->intended(RouteServiceProvider::DASHBOARD);
        // return redirect()->intended(route('login'))->with("logged-in", "<p>Connexion avec succes.</p>");
        // return redirect()->intended(Auth::user()->getRedirectRoute())->with("logged-in", "<p>Connexion avec succes.</p>");
        // return app('url')->route("tableau-de-bord",
        //     ["compagnieSlug" => $this->getDefaultCompanyRelation[0]->comp_slug]
        // );
        // return to_route(intended(Auth::user()->getRedirectRoute()))->with("success", "Connexion avec succes.");
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('admin')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect()->route('admin.login')->with("success", "Deconnexion avec succes.");
    }
}
