<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Profils\ProfilsController;
use App\Http\Controllers\Auth\Admin\PasswordController;
use App\Http\Controllers\Auth\Admin\NewPasswordController;
use App\Http\Controllers\Auth\Admin\VerifyEmailController;
use App\Http\Controllers\Admin\Articles\ArticlesController;
use App\Http\Controllers\Admin\Dashboard\DashboardController;
use App\Http\Controllers\Admin\Rubriques\RubriquesController;
use App\Http\Controllers\Auth\Admin\RegisteredUserController;
use App\Http\Controllers\Auth\Admin\PasswordResetLinkController;
use App\Http\Controllers\Auth\Admin\ConfirmablePasswordController;
use App\Http\Controllers\Auth\Admin\AuthenticatedSessionController;
use App\Http\Controllers\Auth\Admin\EmailVerificationPromptController;
use App\Http\Controllers\Auth\Admin\EmailVerificationNotificationController;

Route::name('admin.')->prefix('administration')->middleware('guest:admin')->group(function () {
    Route::get('/', function(){
        return redirect(route('admin.dashboard'));
    })
                ->name('home');

    // Route::get('inscription', function(){
    //     return redirect(route('admin.login'));
    // })
    //             ->name('register');

    Route::get('inscription', [RegisteredUserController::class, 'create'])
                ->name('register');

    Route::post('inscription', [RegisteredUserController::class, 'store']);

    Route::get('connexion', [AuthenticatedSessionController::class, 'create'])
                ->name('login');

    Route::post('connexion', [AuthenticatedSessionController::class, 'store']);

    Route::get('mot-de-passe-oublie', [PasswordResetLinkController::class, 'create'])
                ->name('password.request');

    Route::post('mot-de-passe-oublie', [PasswordResetLinkController::class, 'store'])
                ->name('password.email');

    Route::get('reinitialiser-mot-de-passe/{token}', [NewPasswordController::class, 'create'])
                ->name('password.reset');

    Route::post('reinitialiser-mot-de-passe', [NewPasswordController::class, 'store'])
                ->name('password.store');
});

Route::name('admin.')->prefix('administration')->middleware('auth:admin')->group(function () {
    Route::get('verify-email', EmailVerificationPromptController::class)
                ->name('verification.notice');

    Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)
                ->middleware(['signed', 'throttle:6,1'])
                ->name('verification.verify');

    Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
                ->middleware('throttle:6,1')
                ->name('verification.send');

    Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])
                ->name('password.confirm');

    Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);

    Route::put('password', [PasswordController::class, 'update'])->name('password.update');

    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])
        ->name('logout');


    // Dashboard
    // Route::get('/dashboard', DashboardController::class)->name('tableau-de-bord');
    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    // begin:: Rubriques
    Route::get('/rubriques', [RubriquesController::class, 'index'])->name('rubriques.index');
    Route::get('/rubriques/ajouter', [RubriquesController::class, 'create'])->name('rubriques.create');
    Route::get('/rubriques/{rubriqueId}/modifier', [RubriquesController::class, 'edit'])->name('rubriques.edit');
    Route::put('/rubriques', [RubriquesController::class, 'update'])->name('rubriques.update');
    Route::post('/rubriques', [RubriquesController::class, 'store'])->name('rubriques.store');

    Route::delete('/rubriques/{rubriqueId}', [RubriquesController::class, 'destroy'])->name('rubriques.destroy');
    // end:: Rubriques

    // begin:: Articles
    Route::get('/articles', [ArticlesController::class, 'index'])->name('articles.index');
    Route::get('/articles/rediger', [ArticlesController::class, 'create'])->name('articles.create');
    Route::get('/articles/{articleId}/modifier', [ArticlesController::class, 'edit'])->name('articles.edit');
    Route::get('/articles/{articleId}', [ArticlesController::class, 'show'])->name('articles.show');
    // Route::put('/articles', [ArticlesController::class, 'update'])->name('articles.update');
    Route::put('/articles', [ArticlesController::class, 'update'])->name('articles.update');
    Route::post('/articles', [ArticlesController::class, 'store'])->name('articles.store');

    Route::delete('/articles/{articleId}', [ArticlesController::class, 'destroy'])->name('articles.destroy');
    // end:: Articles

    //begin :: Profil
    Route::get('/profil', [ProfilsController::class, 'index'])->name('profil.index');
    Route::patch('/profil', [ProfilsController::class, 'update'])->name('profil.update');
    Route::put('/profil', [ProfilsController::class, 'updatePreferences'])->name('profil.preferences.update');
    Route::get('/profil/preferences', [ProfilsController::class, 'index'])->name('profil.preferences');
    Route::get('/profil/photo', [ProfilsController::class, 'index'])->name('profil.photo');
    Route::get('/profil/changer-mot-de-passe', [ProfilsController::class, 'index'])->name('profil.change-password');
    //end :: Profil
});
