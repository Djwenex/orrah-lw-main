<?php

namespace App\Http\Controllers\Admin\Rubriques;

use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\Rubrique\Rubrique;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Rubriques\RubriquesStoreRequest;
use App\Http\Requests\Admin\Rubriques\RubriquesUpdateRequest;
use App\Services\Admin\AdminService;

class RubriquesController extends Controller
{

    public $adminService;
    // public int $perPage = 0;
    public function __construct(AdminService $adminService)
    {
        $this->adminService = $adminService;
        // $this->perPage = $this->userService->perPage() ?: null;
    }


    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // if (auth()->user()->cannot('rubriques.index')) {
        //     return back()->with("notice", "<h5>Accès non autorisé !</h5><p>Vous n’avez pas la permission d'effectuer cette action.</p><p>Si vous pensez qu'il s'agit d'une erreur, veuillez signaler cette dernière auprès des départements concernés.</p>");
        // }

        // $company = $this->compagnieManager->getTenant();
        $title = "Rubriques";

        $rubriques = Rubrique::with('getRubParentRelation')
            ->withCount('getRubArticlesRelation')
            // ->orderBy('get_rub_articles_relation_count', 'desc')
            ->latest()
            ->paginate($this->adminService->perPage());
            // ->get();

        // dd($rubriques);

        return Inertia::render("Authenticated/Rubriques/RubriquesIndexPage", [
            "title" => $title,
            "rubriques" => $rubriques
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $title = __("Add a rubrique");
        // $clients = Clients::all();
        // $companyId = (string) auth()->user()->getDefaultCompanyRelation[0]->id;


        $allRubriques = Rubrique::get();

        $rubriques = Rubrique::where('rub_status', (int) true)
            ->orderBy('rub_libelle', 'asc')
            ->get();

        return Inertia::render("Authenticated/Rubriques/RubriquesCreatePage", [
            "title" => $title,
            "rubriques" => $rubriques,
            "allRubriques" => $allRubriques
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RubriquesStoreRequest $request)
    {
        $request->validated();

        $rubrique = new Rubrique;
        $rubrique->rub_libelle = html_entity_decode($request->rub_libelle);
        // $rubrique->rub_slug = SlugService::createSlug(Rubrique::class, 'rub_slug', $rubrique->rub_libelle);
        $rubrique->rub_slug = Str::slug($rubrique->rub_libelle);

        $rubrique->rub_description = $request->description;
        $rubrique->rub_status = (int) $request->rub_status;


        if ($request->rub_parente_show) {
            $rubrique->rub_parent_id = intval($request->rub_parent_id);
        }else {
            $rubrique->rub_parent_id = NULL;
        }

        $rubrique->rub_home_index = (int) $request->rub_home_index;

        // if ($request->rub_home_index) {
        $rubrique->rub_rank = intval($request->rub_rank);
        // }
        // else {
        //     $rubrique->rub_rank = NULL;
        // }

        // if($request->input('status') == 'on'){
        //     $rubrique->rub_status = 1;
        // }else{
        //     $rubrique->rub_status = 0;
        // }


        // if($request->input('v_home') == 'on'){
        //     $rubrique->rub_home_index = 1;
        // }else{
        //     $rubrique->rub_home_index = 0;
        // }

        // dd($rubrique);
        try {
            if ($rubrique->save()) {
                // event(new MainRubriqueUpdated($rubrique));

                // Cache::forget('rub_top_menu');
                // Cache::forget('rub_menu');
                return to_route("admin.rubriques.index")->with('success', "<p>La rubrique <strong>\"".$rubrique->rub_libelle."\"</strong> a été ajoutée.</p>");
            }
        } catch (\Throwable $th) {
            //throw $th;
            return back()->with('error', "Erreur lors de l'ajout de la rubrique <strong>\"".$rubrique->rub_libelle."\"</strong>.");
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id)
    {
        $rubrique = Rubrique::where('ID', $id)
            ->firstOrFail();
        // dd($rubrique);
        $title = $rubrique->rub_libelle;

        $allRubriques = Rubrique::get();

        $rubriques = Rubrique::where('rub_status', (int) true)
            ->orderBy('rub_libelle', 'asc')
            ->get();

        return Inertia::render("Authenticated/Rubriques/RubriquesEditPage", [
            "title" => $title,
            "rubrique" => $rubrique,
            "rubriques" => $rubriques,
            "allRubriques" => $allRubriques
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RubriquesUpdateRequest $request)
    {
        $request->validated();

        $rubrique = Rubrique::where('ID', $request->id)
            ->firstOrFail();

        $rubrique->rub_libelle = html_entity_decode($request->rub_libelle);
        // $rubrique->rub_slug = SlugService::createSlug(Rubrique::class, 'rub_slug', $rubrique->rub_libelle);
        $rubrique->rub_slug = Str::slug($rubrique->rub_libelle);

        $rubrique->rub_description = $request->description;
        $rubrique->rub_status = (int) $request->rub_status;


        if ($request->rub_parente_show) {
            $rubrique->rub_parent_id = intval($request->rub_parent_id);
        }else {
            $rubrique->rub_parent_id = NULL;
        }

        $rubrique->rub_home_index = (int) $request->rub_home_index;

        // if ($request->rub_home_index) {
        $rubrique->rub_rank = intval($request->rub_rank);
        // }
        // else {
        //     $rubrique->rub_rank = NULL;
        // }

        // if($request->input('status') == 'on'){
        //     $rubrique->rub_status = 1;
        // }else{
        //     $rubrique->rub_status = 0;
        // }


        // if($request->input('v_home') == 'on'){
        //     $rubrique->rub_home_index = 1;
        // }else{
        //     $rubrique->rub_home_index = 0;
        // }

        // dd($rubrique);
        try {
            if ($rubrique->save()) {
                // event(new MainRubriqueUpdated($rubrique));

                // Cache::forget('rub_top_menu');
                // Cache::forget('rub_menu');
                return to_route("admin.rubriques.index")->with('success', "<p>La rubrique <strong>\"".$rubrique->rub_libelle."\"</strong> a été modifiée.</p>");
            }
        } catch (\Throwable $th) {
            //throw $th;
            return back()->with('error', "Erreur lors de la modification de la rubrique <strong>\"".$rubrique->rub_libelle."\"</strong>.");
        }


    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $rubrique = Rubrique::with('getRubArticlesRelation')->where('ID', $id)
            ->first();
        // dd($id);
        // $groupe = Categorie::find($fournisseurId);
        if ($rubrique){
            if ($rubrique->getRubArticlesRelation->count() > 0) {
                // dd("Cant delete");
                return redirect(route('admin.rubriques.index'))->with('warning', '<p>La rubrique <strong>"'.$rubrique->rub_libelle.'"</strong> ne peut être supprimée, car des articles en dépendent.</p>');
            }
            else{
                if ($rubrique->delete()){
                    return to_route('admin.rubriques.index')->with('success', "<p>La rubrique <strong>" . $rubrique->rub_libelle . "</strong> a été supprimée.</p>");
                }
                else{
                    return to_route('admin.rubriques.index')->with('error', "Erreur survenue lors de la suppression de la rubrique.");
                }
            }


        }


        return to_route('admin.rubriques.index')->with('error', "Erreur survenue lors de la suppression de la rubrique.");
    }
}
