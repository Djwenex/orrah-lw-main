<?php

namespace App\Livewire\Pages\Blog\Rubriques;

use Livewire\Component;
use Livewire\WithPagination;
use App\Models\Article\Article;
use App\Models\Rubrique\Rubrique;

class RubriquesShow extends Component
{
    use WithPagination;
    public $rubriqueSlug;
    // public $rubrique;
    // public $articles;


    // public $articles;
    // public $rubId;
    // public $rubSlug;
    // public $rubLibelle;
    // public $currentP;
    public $page = 1;

    // $currentPage = request()->get('page', 1);

    protected $queryString = [
        'page',
    ];

    public function mount(string $rubriqueSlug)
    {
        $this->rubriqueSlug = $rubriqueSlug;
    }

    public function getCurrentPage(){
        return request()->query('page') ?? $this->page;
    }

    public function render()
    {
        $breadcrumb = [
            [
                "text" => "Blog",
                "link" => "blog.index",
            ],

        ];
        $rubrique = Rubrique::where('rub_slug', $this->rubriqueSlug)
        ->where('rub_status', (int)true)
            ->with('getRubParentRelation', 'getRubChildrenRelation')
            ->firstOrFail();
        // dd($rubrique);


        if ($rubrique) {
            $articles = Article::whereIn('post_type', ['post', 'video', 'podcast'])
                ->where('post_published', (int)true)
                ->where('post_status', '=', 'publish')
                ->where('post_date', '<=', now())
                // ->has('getCategoriesRelation', '==', 0)
                ->with(['getCatSEORelation', 'getAuthorRelation'])
                ->whereHas('getCategoriesRelation', fn ($query) => $query->where('rub_slug', $rubrique->rub_slug))
                ->latest()
                ->paginate(29);
            // dd($this->articles);
        }

        $page = request("page") ?: request("page");
        if ($page) {
            $title = $rubrique->rub_libelle." - Page ".request('page')." - Organisation de Rapprochement d'Aide Humanitaire | ORRAH";
        }
        else $title = $rubrique->rub_libelle." - Organisation de Rapprochement d'Aide Humanitaire | ORRAH";


        // dd($this->articles);
        // dd($breadcrumb);
        return view('livewire.pages.blog.rubriques.rubriques-show', [
            "breadcrumb" => $breadcrumb,
            "rubrique" => $rubrique,
            "articles" => $articles,
        ])->title($title. " Organisation de Rapprochement d'Aide Humanitaire | ORRAH");
    }
}
