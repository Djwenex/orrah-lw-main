<?php

namespace App\Livewire\Pages\Accueil;

use Livewire\Component;
use Livewire\Attributes\Title;
use App\Models\Article\Article;
use App\Models\Rubrique\Rubrique;

use App\Livewire\Actions\Logout;
use Livewire\Attributes\Url;

// use Livewire\Volt\Component;


// #[Title("Organisation de Rapprochement d'Aide Humanitaire - ORRAH")];

class Accueil extends Component
{
    public $title = "Organisation de Rapprochement d'Aide Humanitaire - ORRAH";
    // public $rubriques;
    // public $latestNews;
    public $articles;
    // public $rubExists = false;

    #[Url(as: 'cat')]
    public ?string $category;

    public function mount()
    {
        // $this->latestNews = Article::whereHas(
        //     "getCategoriesRelation",
        //     fn ($query) => $query->where("rub_slug", "actualites")
        // )
        //     ->latest()->limit(10)->get();

        // $this->rubriques = Rubrique::where("rub_home_index", (int)true)
        //     ->where("rub_status", (int)true)
        //     ->whereHas('getArticlesRelation')
        //     ->orderBy('rub_rank')
        //     ->get();

        $this->renderArticlesBasedOnCategories();
    }

    public function renderArticlesBasedOnCategories(){
        if(isset($this->category) and $this->category != null){
            $rubExists = Rubrique::where("rub_slug", '=', (string)$this->category)
                ->exists();

            if ($rubExists) {
                $this->articles = Article::whereHas(
                    "getCategoriesRelation",
                    fn ($query) => $query->where("rub_slug", (string)$this->category)
                )
                ->where('post_published', (int)true)
                ->where('post_status', 'publish')
                ->whereIn('post_type', ['post', 'video', 'podcast'])
                ->where('post_date', '<=', now())
                    // ->orderBy('post_date', 'desc')
                ->with('getAuthorRelation', 'getCategoriesRelation', 'getRubriqueRelation')
                ->latest()
                ->limit(12)
                ->get();
            }
            else{
                $this->articles = Article::where('post_published', (int)true)
                ->where('post_status', 'publish')
                ->whereIn('post_type', ['post', 'video', 'podcast'])
                ->whereHas('getCategoriesRelation', fn($query) => $query->where('rub_status', (int) true))
                ->where('post_date', '<=', now())
                    // ->orderBy('post_date', 'desc')
                ->with('getAuthorRelation', 'getCategoriesRelation', 'getRubriqueRelation')
                ->latest()->
                limit(12)
                ->get();
            }
        }
        else{
            $this->articles = Article::where('post_published', (int)true)
                ->where('post_status', 'publish')
                ->whereIn('post_type', ['post', 'video', 'podcast'])
                ->where('post_date', '<=', now())
                    // ->orderBy('post_date', 'desc')
                ->whereHas('getCategoriesRelation', fn($query) => $query->where('rub_status', (int) true))
                ->with('getAuthorRelation', 'getCategoriesRelation', 'getRubriqueRelation')
                ->latest()->
                limit(12)
                ->get();
        }
    }

    public function getCategory($cat){
        $this->category = (string) $cat;

        // dd($cat);
        $this->renderArticlesBasedOnCategories();
    }


    public function render()
    {
        // dump($this->rubriques);
        // dd($this->latestNews);
        // dump($this->articles);

        $laune = Article::where('post_laune', (int)true)
            ->where('post_published', (int)true)
            ->where('post_status', '=', 'publish')
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc')
            ->with('getAuthorRelation', 'getCategoriesRelation', 'getRubriqueRelation')
            // ->latest()
            ->limit(5)
            ->get();

        $latestNews = Article::whereHas(
            "getCategoriesRelation",
            fn ($query) => $query->where("rub_slug", "actualites")
        )
            ->where('post_published', (int)true)
            ->where('post_status', '=', 'publish')
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc')
            ->with('getAuthorRelation', 'getCategoriesRelation', 'getRubriqueRelation')
            // ->latest()
            ->limit(10)
            ->get();

        $rubriques = Rubrique::where("rub_home_index", (int)true)
            ->where("rub_status", (int)true)
            ->whereHas('getArticlesRelation')
            ->orderBy('rub_rank')
            ->get();

        // dump($laune);


        return view('livewire.pages.accueil.accueil')
            ->with([
                "laune" => $laune,
                "latestNews" => $latestNews,
                "rubriques" => $rubriques,
                "articles" => $this->articles,
            ])
            ->title($this->title);
    }
}
