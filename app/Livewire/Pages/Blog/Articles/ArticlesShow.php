<?php

namespace App\Livewire\Pages\Blog\Articles;

use Livewire\Component;
use Illuminate\Support\Str;
use App\Models\Article\Article;

class ArticlesShow extends Component
{
    public $rubriqueSlug;
    public $articleType;
    public $articleSlug;

    public function mount(string $rubriqueSlug, string $articleType, string $articleSlug){
        $this->rubriqueSlug = $rubriqueSlug;
        $this->articleType = $articleType === "article" ? "post" : $articleType;
        $this->articleSlug = $articleSlug;
    }

    public function render()
    {
        $breadcrumb = [
            [
                "text" => "Blog",
                "link" => "blog.index",
            ],
        ];

        // $article = Article::where();
        $article = Article::where('post_name', $this->articleSlug)
            ->where('post_type', $this->articleType)
            // ->where('rub_status', (int)true)
            // ->with('getRubParentRelation', 'getRubChildrenRelation')
            // ->firstOrFail();
            ->whereHas('getCategoriesRelation',
                fn($query) => $query->where('rub_slug', $this->rubriqueSlug)
            )
            ->where('post_published', (int) true)
            ->where('post_status', '=', 'publish')
            ->where('post_date', '<=', now())
            ->with('getAuthorRelation', 'getCatSEORelation', 'getTermRelation', 'getCommentsRelation')
            ->withCount('getCommentsRelation')
            ->firstOrFail();

        $description = $article->post_excerpt ?: strip_tags(html_entity_decode(Str::limit($article->post_content, 200, '...')));

        // dd($article);
        return view('livewire.pages.blog.articles.articles-show', [
            "breadcrumb" => $breadcrumb,
            // "rubrique" => $rubrique,
            "article" => $article,
            "cover" => $article->post_cover,
            "description" => $description,
        ])->title($article->post_title. " | Organisation de Rapprochement d'Aide Humanitaire - ORRAH");
    }
}
