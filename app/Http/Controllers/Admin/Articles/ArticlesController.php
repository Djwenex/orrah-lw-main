<?php

namespace App\Http\Controllers\Admin\Articles;

use Inertia\Inertia;
use App\Models\Term\Term;
use App\Models\Admin\Admin;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Models\Article\Article;
use App\Models\Rubrique\Rubrique;
use App\Http\Controllers\Controller;
use App\Services\Admin\AdminService;
use App\Models\PostRubrique\PostRubrique;
use Intervention\Image\ImageManagerStatic as Image;

use Cviebrock\EloquentSluggable\Services\SlugService;
use App\Http\Requests\Admin\Articles\ArticlesStoreRequest;
use App\Http\Requests\Admin\Articles\ArticlesUpdateRequest;

class ArticlesController extends Controller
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
        $title = "Articles";

        $articles = Article::whereIn('post_type', ['post', 'video', 'podcast'])
            ->with('getCategoriesRelation', 'getAuthorRelation')
            ->latest()
            ->paginate($this->adminService->perPage());
            // ->get();

        // dd($articles);

        return Inertia::render("Authenticated/Articles/ArticlesIndexPage", [
            "title" => $title,
            "articles" => $articles
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $title = "Rediger un article";

        $authors = Admin::orderBy('name', 'asc')->get();

        $rubriques = Rubrique::orderBy('rub_libelle', 'asc')->get();
        // $articles = Article::get();
        $tags = Term::orderBy('term_name', 'asc')->get();
        // $tags = Term::all();
        // dd($tags);
        // $tags = Tag::orderBy('tag_name', 'asc')->get();

        // dd($articles->getTagRelation);

        // $postRub = PostRubrique::paginate();
        // dd($postRub);

        return Inertia::render("Authenticated/Articles/ArticlesCreatePage", [
            "title" => $title,
            "rubriques" => $rubriques,
            "authors" => $authors,
            "tags" => $tags,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ArticlesStoreRequest $request){
        $request->validated();

        // dd($request);
        // $term = Term::find();
        $tags = Term::all();
        $tagArray[] = "";
        foreach ($tags as $tag) {
            $tagArray[] = $tag->term_id;
        }








        $article = new Article;

        // if(Gate::allows('n-a')){
        //     abort(401, "Vous n'avez pas l'attribution de <strong>rédiger des articles</strong>.");
        // }


        // if(Gate::allows('post-create')){
        //     if ($request->input('status') == "publish") {
        //         $article->post_published = 1;
        //     } else{
        //         $article->post_published = NULL;
        //     }
        // }
        // else{
        //     $article->post_published = NULL;
        // }



        // $article->post_type = 'post';
        // $article->post_status = 'publish';
        $article->post_title = $request->post_title;
        $article->post_excerpt = $request->post_excerpt;
        $article->post_content = $request->post_content;
        $article->post_name = SlugService::createSlug(
            Article::class,
            'post_name', $article->post_title
        );

        $article->post_cover_credit = $request->post_cover_credit;

        $article->post_password = "";
        $article->to_ping = "";
        $article->pinged = "";
        $article->guid = "";
        $article->post_mime_type = "";
        $article->post_content_filtered = "";

        $article->post_status = (string) $request->post_status;
        if ($article->post_status == "publish") {
            $article->post_published = (int) true;
        } else{
            $article->post_published = NULL;
        }

        // if ($request->status == "publish" or $request->status == "draft") {
        // } else {
        //     $article->post_status = "draft";
        // }

        // if ($request->input('rubrique') == "null") {
        //     $article->rubrique_id = NULL;
        // }else {
        //     $article->rubrique_id = intval($request->input('rubrique'));
        // }
        $article->rubrique_id = NULL;

        $article->post_selection = (int)$request->post_selection;
        $article->post_comment = (int)$request->post_comment;
        $article->post_laune = (int)$request->post_laune;

        $article->post_author = (int)($request->user('admin')->id);


        // if($request->input('selection') == 'on'){
        //     $article->post_selection = 1;
        // }else{
        //     $article->post_selection = 0;
        // }


        // if($request->input('comment') == 'on'){
        //     $article->post_comment = 1;
        // }else{
        //     $article->post_comment = 0;
        // }

        // if($request->input('laune') == 'on'){
        //     $article->post_laune = 1;
        // } else {
        //     $article->post_laune = 0;
        // }

        if(!$request->post_publish_now){
            // date('Y-m-d H:i:s', strtotime($request->input("date_perso")))
            // $custom_input_date = $request->date_perso;
            $article->post_date = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
            $article->post_date_gmt = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
            $article->post_modified = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
            $article->post_modified_gmt = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
        }


        // Ajout de l'image de couverture de l'article
        if ($request->file('post_cover')) {
            $orrahName = "ORRAH";
            $slug = SlugService::createSlug(Article::class, 'post_name', $article->post_title);
            $fileExt = $request->file('post_cover')->getClientOriginalExtension();
            $fileNameToStore = $slug."-".$orrahName."_".time().".".$fileExt;

            // $resizedImg = Image::make($fileNameToStore)->resize(700, 300);

            $resizedImg = Image::make($request->file('post_cover'))->fit(1350, 900);
            // (900 x 625) par 1.6 = 1440x1000.
            // (900 x 600) par 1.5 = 1350x900.
            $resizedImg->save('storage/couvertures/'.$fileNameToStore);
        } else{
            $fileNameToStore = "no-cover.jpg";
        }
        $article->post_cover = $fileNameToStore;
        // Fin d'ajout de l'image



        // Insertion des tags a l'article
        // $tag = new Tag;
        // $tags = $request->input('tags');

        // Fin de l'insertion de tag a l'article en question


        // dd($article);
        // dd($request->input('tags'));
        if ($article->save()) {

            $arrayMerge[] = "";
            if ($request->tags != null) {
                foreach ($request->tags as $tag_new) {

                    if(in_array($tag_new, $tagArray)){
                        $arrayMerge[] = intval($tag_new);
                    }

                    if(!in_array($tag_new, $tagArray)){
                        // var_dump($tag_new);

                        // Ajout de la nouvelle tag a la base de donnees.
                        $tag = new Term;
                        $tag->term_name = ucfirst($tag_new);

                        $tag->term_slug = SlugService::createSlug(
                            Term::class,
                            'term_slug', $tag_new
                        );
                        if (!Term::where('term_name', '=', $tag_new)->exists()) {
                            if($tag->save()){
                                // dump("Tag ajoute a succes!");
                                // dump($tag->term_id);

                                // Add new value to Array to merge later
                                $arrayMerge[] = $tag->term_id;
                            }
                        }

                        // foreach ($request->input('tags') as $new_tag) {
                            // var_dump($new_tag);
                        // }
                    }
                }

                // dump($arrayMerge);
                // foreach ($arrayMerge as $array) {
                //     if($array !== null){
                //         $newArrayMerge[] = $array;
                //     }
                // }
                $newArrayMerge = array_filter($arrayMerge);
                // dump($newArrayMerge);

                $article->getTermRelation()->attach($newArrayMerge);
                // $article->getTermRelation()->attach($request->input('tags'));
                // $article->getTagRelation()->sync((array)$request->input('tags'));
            }


            // Insertion des categories
            $idx = 0;
            if ($request->categories != null) {
                foreach($request->categories as $cat) {
                    $addPostRubrique = new PostRubrique;
                    $idx++;

                    if ($idx == 1) {
                        $seo = 1;
                        $order = $idx;

                        $addPostRubrique->post_id = $article->ID;
                        $addPostRubrique->rubrique_id = intval($cat);

                        $addPostRubrique->seo_link = $seo;

                        $addPostRubrique->post_rubrique_order = $order;
                        $addPostRubrique->save();
                    }
                    else {
                        $seo = 0;
                        $order = $idx;

                        $addPostRubrique->post_id = $article->ID;
                        $addPostRubrique->rubrique_id = intval($cat);
                        $addPostRubrique->seo_link = $seo;
                        $addPostRubrique->post_rubrique_order = $order;
                        $addPostRubrique->save();
                    }
                }
            }
            // Fin d ajout des categories

            // $multiple = 0;
            $messageTips = "";
            // if(Gate::allows('post-create')){
                if ($request->input('post_status') == "publish") {

                    // $multiple = 1;
                    $messageTips = "
                    <div class=\"alert alert-success\">
                    <p style=\"font-weight: 450\">L'article <strong>\"{$article->post_title}\"</strong> a été publié.</p>
                    </div>
                    <div class=\"alert alert-info\">
                    <p style=\"font-weight: 450\"><strong>NB:</strong> Pour votre prochaine publication, pensez &agrave; r&eacute;viser votre texte avant de le publier.</p>
                    </div>
                    ";
                }
            // }
            // else {
                // if ($request->post_status == "publish") {
                //     $title_link = "<a href='/administration/articles/{$article->ID}'>{$article->post_title}</a>";
                //     $message = "L'article <strong>\"{$title_link}\"</strong> sera publié apr&egrave;s vérification de l'administrateur.";
                // }
            // }

            $title_link = "<a href='/administration/articles/{$article->ID}'>{$article->post_title}</a>";
            if ($request->post_status == "private" or $request->post_status == "draft") {

            // return redirect($redirection)->with('success', "L'article <strong>\"{$title_link}\"</strong> a été modifié avec succès.");
                $message = "<p>L'article <strong>\"{$title_link}\"</strong> a été sauvegardé.</p>";

            }
            else{
                $message = "<p>L'article <strong>\"{$title_link}\"</strong> a été publié.</p>";
            }
            // if(!Gate::allows('post-create')){

            // }

            // if ($messageTips) {
            //     return redirect(route('admin.articles.index'))->with('success_tips', $messageTips);
            // }
            // else{
                return to_route('admin.articles.index')->with('success', $message);
            // }
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id)
    {
        $authors = Admin::orderBy('name', 'asc')->get();

        $rubriques = Rubrique::orderBy('rub_libelle', 'asc')->get();
        // $articles = Article::get();

        $tags = Term::orderBy('term_name', 'asc')->get();

        $article = Article::with('getCategoriesRelation', 'getTermRelation', 'getAuthorRelation')
            ->findOrFail($id);

        $title = Str::limit($article->post_title, 50, '...');

        return Inertia::render("Authenticated/Articles/ArticlesEditPage", [
            "title" => $title,
            "article" => $article,
            "rubriques" => $rubriques,
            "tags" => $tags
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ArticlesUpdateRequest $request)
    {

        $request->validated();
        // dd($articleId);
        // dd($request);

        // $article = Article::where('ID', $request->id)->firstOrFail();

        $article = Article::findOrFail($request->id);

        // if(Gate::allows('n-a')){
        //     abort(401, "Vous n'avez pas l'atribution de <strong>modifier des articles</strong>.");
        // }
        // if (auth()->user()->id !== $article->post_author) {
        //     if(!Gate::allows('post-update')){
        //         abort(401, "Pas autorisé à modifier cet article.");
        //     }
        // }

        $tags = Term::all();
        $tagArray[] = "";
        foreach ($tags as $tag) {
            $tagArray[] = $tag->term_id;
        }

        $article->post_title = $request->post_title;
        $article->post_excerpt = $request->post_excerpt;
        $article->post_content = $request->post_content;
        // $article->post_name = SlugService::createSlug(
        //     Article::class,
        //     'post_name', $article->post_title
        // );

        $article->post_cover_credit = $request->post_cover_credit;

        // $article->post_password = "";
        // $article->to_ping = "";
        // $article->pinged = "";
        // $article->guid = "";
        // $article->post_mime_type = "";
        // $article->post_content_filtered = "";

        $article->post_status = (string) $request->post_status;

        if ($article->post_status == "publish") {
            $article->post_published = (int) true;
        } else{
            $article->post_published = NULL;
        }


        $article->post_selection = (int)$request->post_selection;
        $article->post_comment = (int)$request->post_comment;
        $article->post_laune = (int)$request->post_laune;

        // $article->post_author = (int)($request->user('admin')->id);

        // if ($article->post_status == "publish" or $article->post_status == "draft") {
        //     $article->post_status = $request->input('status');
        // } else {
        //     $article->post_status = $request->input('status');
        // }

        if(!$request->post_publish_now){
            // date('Y-m-d H:i:s', strtotime($request->input("date_perso")))
            // $custom_input_date = $request->date_perso;
            $article->post_date = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
            $article->post_date_gmt = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
            $article->post_modified = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
            $article->post_modified_gmt = date('Y-m-d H:i:s', strtotime($request->post_date_custom));
        }


        // if(!Gate::allows('post-create')){
        //     if ($request->input('status') == "draft") {
        //         $article->post_published = NULL;
        //     }
        // }

        // if ($request->input('rubrique') == "null") {
        //     $article->rubrique_id = NULL;
        // }else {
        //     $article->rubrique_id = intval($request->input('rubrique'));
        // }

        // Ajout de l'image de couverture de l'article
        if ($request->file('post_cover')) {
            $orrahName = "ORRAH";
            $slug = SlugService::createSlug(Article::class, 'post_name', $article->post_title);
            $fileExt = $request->file('post_cover')->getClientOriginalExtension();
            $fileNameToStore = $slug."-".$orrahName."_".time().".".$fileExt;

            $resizedImg = Image::make($request->file('post_cover'))->fit(1350, 900);
            // (900 x 625) par 1.6 = 1440x1000.
            // (900 x 600) par 1.5 = 1350x900.
            $resizedImg->save('storage/couvertures/'.$fileNameToStore);

            // Delete old post cover here to implementer later.
        }
        else{
            $fileNameToStore = $article->post_cover;
        }

        $article->post_cover = $fileNameToStore;
        // Fin d'ajout de l'image

        $redirection = session('pageEditArticle');

        if (session('pageShowArticle')) {
            $redirection = session('pageShowArticle');
        } elseif (session('pageShowArticle')){
            $redirection = session('pageEditArticle');
        }
        else{
            $redirection = route('admin.articles.index');
        }

        if($article->getCategoriesRelation->count() > 0){
            foreach ($article->getCategoriesRelation as $rub) {
                $rubArrayData[] = $rub->ID;
            }
        }
        else{
            $rubArrayData[] = null;
        }


        if ($article->save()) {
            // return ('success', 'L\'article a été modifié a succes.');
            // return redirect($redirection)->with('success', 'L\'article a été modifié avec succès.');
            $arrayMerge[] = "";
            $newArrayMergeTag[] = "";
            // Mise a jour des tags
            if ($request->tags != null) {

                foreach ($request->tags as $tag_new) {
                    // $tagArray[] = $tag->term_id

                    if(in_array($tag_new, $tagArray)){
                        $arrayMerge[] = intval($tag_new);
                    }

                    if(!in_array($tag_new, $tagArray)){
                        // var_dump($tag_new);

                        // Ajout de la nouvelle tag a la base de donnees.
                        $tag = new Term;
                        $tag->term_name = ucfirst($tag_new);

                        $tag->term_slug = SlugService::createSlug(
                            Term::class,
                            'term_slug', $tag_new
                        );
                        if (!Term::where('term_name', '=', $tag_new)->exists()) {
                            if($tag->save()){
                                // Add new value to Array to merge later
                                $arrayMerge[] = $tag->term_id;
                            }
                        }

                        // foreach ($request->input('tags') as $new_tag) {
                            // var_dump($new_tag);
                        // }
                    }
                }

                $newArrayMergeTag = array_filter($arrayMerge);
                // dd($newArrayMergeTag);

                $article->getTermRelation()->sync($newArrayMergeTag);

            }

            // Fin de mise a jour des tags

            // dd($request->input('categories'));


            // dd(count($request->input('categories')));
            $idx = 0;
            $order = "";

            // $rubArray[] = null;
            $newArrayMergeRub[] = "";
            $rubArrayMerge[] = "";

            // Debut de mise a jour des categories
            if ($request->categories != null) {
                // $postRubrique = PostRubrique::where('post_id', $article->ID)->get();
                // foreach ($postRubrique as $rubDelete) {
                //     $rubDelete->delete();
                // }



                // dd($postRubrique);
                if (count($request->categories) <= 1) {

                    $article->getCategoriesRelation()->sync([]);
                    foreach ($request->categories as $cat) {
                        // $rubArray[] = intval($cat);
                        // $rubArray[] = [intval($cat) => [
                        //     'seo_link' => 1,
                        //     'post_rubrique_order' => 1
                        // ]];

                        $addPostRubrique = new PostRubrique;

                        $addPostRubrique->post_id = $article->ID;
                        $addPostRubrique->rubrique_id = intval($cat);
                        $addPostRubrique->seo_link = true;
                        $addPostRubrique->post_rubrique_order = 1;
                        $addPostRubrique->save();
                    }
                    // $newArrayMergeRub = array_filter($rubArray);
                    // $article->getCategoriesRelation()->sync([]);
                    // $article->getCategoriesRelation()->attach($rubArray);
                }

                if(count($request->categories) > 1) {
                    $article->getCategoriesRelation()->sync([]);
                    // foreach($request->categories as $cat){
                    //     if(!in_array($cat, $rubArrayData)){
                    //         $article->getCategoriesRelation()->detach([$cat]);
                    //     }
                    // }

                    // dd($article->getCatSEORelation());
                    foreach($request->categories as $cat) {
                        $addPostRubrique = new PostRubrique;
                        $idx++;

                        // if(!in_array($cat, $rubArrayData)){
                            // if(!$article->getCatSEORelation()){
                            if ($idx == 1) {
                                // $rubArrayMerge[] = [$cat => [
                                //         'seo_link' => true,
                                //         'post_rubrique_order' => $idx++,
                                //     ],
                                // ];

                                $seo = 1;
                                $order = $idx;

                                $addPostRubrique->post_id = $article->ID;
                                $addPostRubrique->rubrique_id = intval($cat);

                                $addPostRubrique->seo_link = $seo;

                                $addPostRubrique->post_rubrique_order = $order;
                                $addPostRubrique->save();
                            }
                            // }
                            else {
                                $seo = 0;
                                $order = $idx;

                                // $rubArrayMerge[] = $cat;

                                $addPostRubrique->post_id = $article->ID;
                                $addPostRubrique->rubrique_id = intval($cat);
                                $addPostRubrique->seo_link = $seo;
                                $addPostRubrique->post_rubrique_order = $order;
                                $addPostRubrique->save();

                                // $seo = 0;
                                // $order = $idx;

                                // $rubArray[] = [$cat => [
                                //         'seo_link' => false,
                                //         'post_rubrique_order' => $idx++,
                                //     ],
                                // ];
                            }
                        // }
                        // else {
                        //     $article->getCategoriesRelation()->detach([$cat]);
                        // }

                    }
                }

                // $rubArray = array_filter($rubArray);
                // dump(count($request->categories));
                // dd($rubArray);

                // $newArrayMergeRub = array_filter($rubArray);
                // dd($newArrayMergeRub);
                // $x collect($rubArray;
                // $article->getCategoriesRelation()->sync($rubArray);


            }
            else{
                $article->getCategoriesRelation()->sync([]);
            }

            // Fin de mise a jour des Categories


            // dd($newArrayMerge);

            // dump($arrayMerge);
            // foreach ($arrayMerge as $array) {
            //     if($array !== null){
            //         $newArrayMerge[] = $array;
            //     }
            // }
            // dump($newArrayMerge);

            // $article->getTermRelation()->sync($request->input('tags'));
            // if ($article->post_published == 1) {
            //     event(new ArticleClear($article));
            // }

            $title_link = "<a href='/administration/articles/{$article->ID}'>{$article->post_title}</a>";

            return redirect($redirection)->with('success', "<p>L'article <strong>\"{$title_link}\"</strong> a été modifié avec succès.</p>");
        }


    }

    /**
     * Publier l'article spécifié.
     */
    public function publish(int $id){
        $article = Article::find($id);
        if($article){
            if($article->post_status === "publish"){
                $article->post_published = (int) true;
                if($article->save())
                    return back()
                        ->with('success', "<p>L'article <strong>\"{$article->post_title}\"</strong> a été publié avec succès.</p>");
                return back()
                    ->with('error', "<p>Erreur lors de la publication de l'article <strong>\"{$article->post_title}\"</strong>.</p>");
            }
            else{
                return back()
                    ->with('warning', "<p>L'article <strong>\"{$article->post_title}\"</strong> doit etre de statut public pour pourvoir le publier.</p>");
            }
        }
        else{
            return back()
                ->with('error', "<p>Erreur rencontrée lors de la dépublication de l'article <strong>\"{$article->post_title}\"</strong>.</p>");
        }
    }

    /**
     * Dépublier l'article spécifié.
     */
    public function unpublish(int $id){
        $article = Article::find($id);
        if($article){
            $article->post_published = (int) false;
            if($article->save())
                return back()
                    ->with('success', "<p>L'article <strong>\"{$article->post_title}\"</strong> a été dépublié avec succès.</p>");
            return back()
                ->with('error', "<p>Erreur lors de la dépublication de l'article <strong>\"{$article->post_title}\"</strong>.</p>");
        }
        else{
            return back()
                ->with('error', "<p>Erreur rencontrée lors de la dépublication de l'article <strong>\"{$article->post_title}\"</strong>.</p>");
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id){
        $article = Article::findOrFail($id);

        // if(Gate::allows('n-a')){
        //     abort(401, "Vous n'avez pas l'atribution de <strong>supprimer des articles</strong>.");
        // }
        // if (auth()->user()->id !== $article->post_author) {
        //     if(!Gate::allows('post-update')){
        //         abort(401, "Vous n'&ecirc;tes pas autorisé à supprimer cet article.");
        //     }
        // }

        // dd($article->post_cover);
        if ($article->delete()) {
            if ($article->post_cover != "no-cover.jpg") {
            // if (!empty($article->post_cover) and $article->post_cover != "no-cover.jpg") {
            // if ($article->post_cover) {
                if(file_exists(public_path('storage/couvertures/'.$article->post_cover))){
                    unlink(public_path("storage/couvertures/".$article->post_cover));
                }
            }

            // if ($article->post_published == 1) {
            //     event(new ArticleClear($article));
            // }

            return back()->with('success', "<p>L'article <strong>\"{$article->post_title}\"</strong> a été supprimé.</p>");
        } else{
            return to_route(route('admin.articles.index'))
                ->with('error', '<p>Probleme survenu lors de la suppression de l\'article.</p>');
        }
    }
}
