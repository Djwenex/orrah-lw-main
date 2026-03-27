<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Livewire\Pages\Blog\BlogIndex;
use App\Livewire\Pages\Accueil\Accueil;
use App\Livewire\Pages\Contact\Contact;
use App\Livewire\Pages\Blog\Tags\TagsShow;
use App\Livewire\Pages\Blog\Articles\ArticlesShow;
use App\Livewire\Pages\Blog\Rubriques\RubriquesShow;
use App\Livewire\Pages\Blog\Articles\UncategorizedArticlesShow;
use App\Livewire\Pages\Blog\Rubriques\UncategorizedRubriquesShow;
use Illuminate\Foundation\Application;


use App\Http\Controllers\Auth\Admin\AuthenticatedSessionController;
use App\Http\Controllers\Auth\Admin\ConfirmablePasswordController;
use App\Http\Controllers\Auth\Admin\EmailVerificationNotificationController;
use App\Http\Controllers\Auth\Admin\EmailVerificationPromptController;
use App\Http\Controllers\Auth\Admin\NewPasswordController;
use App\Http\Controllers\Auth\Admin\PasswordController;
use App\Http\Controllers\Auth\Admin\PasswordResetLinkController;
use App\Http\Controllers\Auth\Admin\RegisteredUserController;
use App\Http\Controllers\Auth\Admin\VerifyEmailController;
use App\Livewire\Pages\APropos\APropos;
use App\Livewire\Pages\DecouvrirOrrah\QuiSommesNous;
use App\Livewire\Pages\StatutOrrah\StatutOrrah;
use App\Http\Controllers\Rapports\RapportsController;
use App\Http\Controllers\Statuts\StatutsController;
use App\Http\Controllers\Presentations\PresentationsController;
use App\Http\Controllers\Travaux\TravauxController;


Route::get('/testing', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);

    // return redirect(route('login'));

    // return view("welcome");
});

Route::get('/', Accueil::class)->name("accueil");
Route::get('/contact', Contact::class)->name("contact");
// Route::get('/decouvrir-orrah/qui-sommes-nous', APropos::class)->name("discover.about-us");
Route::get('/decouvrir-orrah/qui-sommes-nous', QuiSommesNous::class)->name("discover.about-us");
Route::get('/statut-orrah/statut-orrah', StatutOrrah::class)->name("discover.status");

Route::get('/contact-mail', function () {
    return new App\Mail\Contact\SendContactMessage("Arthur", "pmmarcarthur@gmail.com", "Sujet", "Vous faites du bon boulot, continuez ainsi.");
});


Route::get('/blog', BlogIndex::class)->name("blog.index");
Route::get('/blog/{non-classe}', UncategorizedRubriquesShow::class)->name("blog.uncategorized.show");
Route::get('/blog/{rubriqueSlug}', RubriquesShow::class)->name("blog.rubriques.show");
Route::get('/blog/{non-classe}/{articleType}/{articleSlug}', UncategorizedArticlesShow::class)->name("blog.articles.showUncategorized");

Route::get('/blog/{rubriqueSlug}/{articleType}/{articleSlug}', ArticlesShow::class)->name("blog.articles.show");

Route::get('/blog/{tagSlug}', TagsShow::class)->name("blog.tags.show");

// Ajout de route rapport 2023-2024 a telecharger.
Route::get('/rapport-2023-2024', [RapportsController::class, 'download']);


// Ajout de route Statut 2024-2025 a telecharger.
Route::get('/statuts-amande-2024-2025', [StatutsController::class, 'download']);


Route::get('/presentation-protection', [PresentationsController::class, 'download']);

Route::get('/travaux-rehabilitation', [TravauxController::class, 'download']);

// Route::view('/welcome', 'welcome');

Route::view('dashboard', 'dashboard')
    ->middleware(['auth:web', 'verified'])
    ->name('dashboard');

Route::view('profile', 'profile')
    ->middleware(['auth:web'])
    ->name('profile');


// Route::name('admin.')->prefix('administration')->middleware('auth:admin')->group(function () {
//     Route::get('inscription', function(){
//         return redirect(route('admin.login'));
//     })
//                 ->name('register');

//     Route::get('connexion', [AuthenticatedSessionController::class, 'create'])
//                 ->name('login');

//     Route::post('connexion', [AuthenticatedSessionController::class, 'store']);

//     Route::get('mot-de-passe-oublie', [PasswordResetLinkController::class, 'create'])
//                 ->name('password.request');

//     Route::post('mot-de-passe-oublie', [PasswordResetLinkController::class, 'store'])
//                 ->name('password.email');

//     Route::get('reinitialiser-mot-de-passe/{token}', [NewPasswordController::class, 'create'])
//                 ->name('password.reset');

//     Route::post('reinitialiser-mot-de-passe', [NewPasswordController::class, 'store'])
//                 ->name('password.store');
// });

// Route::name('admin.')->prefix('administration')->middleware('auth:admin')->group(function () {
//     Route::get('verify-email', EmailVerificationPromptController::class)
//                 ->name('verification.notice');

//     Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)
//                 ->middleware(['signed', 'throttle:6,1'])
//                 ->name('verification.verify');

//     Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
//                 ->middleware('throttle:6,1')
//                 ->name('verification.send');

//     Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])
//                 ->name('password.confirm');

//     Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);

//     Route::put('password', [PasswordController::class, 'update'])->name('password.update');

//     Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])
//                 ->name('logout');
// });

require __DIR__.'/auth.php';
// require __DIR__.'/admin.php';
