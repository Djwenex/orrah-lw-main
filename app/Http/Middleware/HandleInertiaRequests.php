<?php

namespace App\Http\Middleware;

use Inertia\Middleware;
use Illuminate\Http\Request;

// use Tightenco\Ziggy\Ziggy;
use Tighten\Ziggy\Ziggy;


// use App\Services\Compagnie\CompagnieManager;
// use App\Services\Compagnie\CompagnieService;
use App\Services\Utilisateur\UtilisateurService;

class HandleInertiaRequests extends Middleware
{

    // public $compagnieService;
    // public $compagnieManager;
    public $compagnie;
    public $userService;
    public function __construct(UtilisateurService $userService)
    {
        // $this->compagnieService = $compagnieService;
        // $this->compagnieManager = $compagnieManager;
        $this->userService = $userService;
        // $this->compagnie = $request->company;
    }
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        // dd($request->user());
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user('admin'),
                // 'userRole' => auth('admin')->user() ? $request->user('admin')->getRolesRelation[0] : null,

                // 'permissions' => auth('admin')->user() ? $this->userService->getUserPermissions() : [],
            ],
            // 'company_settings' => $this->compagnieService->getCompanySettings(),

            'ziggy' => function () use ($request) {
                return array_merge((new Ziggy)->toArray(), [
                    'location' => $request->url(),
                ]);
            },

            // To catch flash session message.
            'flash' => [
                'message'  =>  fn () => $request->session()->get('message'),
                'success'  =>  fn () => $request->session()->get('success'),
                'error'    =>  fn () => $request->session()->get('error'),
                'warning'  =>  fn () => $request->session()->get('warning'),
                'notice'   =>  fn () => $request->session()->get('notice'),
                'loggedIn'   =>  fn () => $request->session()->get('logged-in'),
                'loggedOut'   =>  fn () => $request->session()->get('logged-out'),
            ],
        ]);
    }
}
