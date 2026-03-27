<?php

namespace App\Livewire\Pages\Blog;

use Livewire\Component;
use App\Models\Rubrique\Rubrique;
use Illuminate\Support\Facades\Cache;

class BlogIndex extends Component
{
    public $title = "Notre blog | Organisation de Rapprochement d'Aide Humanitaire - ORRAH";
    // public $rubriques;

    // public function mount(){
    //     $this->rubriques = Cache::rememberForever('blog_rubriques', function(){
    //         return Rubrique::select('ID', 'rub_slug', 'rub_libelle', 'rub_rank', 'rub_status')
    //             ->where('rub_status', (int)true)
    //             ->orderBy('rub_rank')
    //             ->with(['getArticlesRelation.getAuthorRelation'])
    //             ->whereHas('getArticlesRelation')
    //             ->get();
    //     });
    // }

    public function render()
    {
        // $rubriques = Cache::rememberForever('blog_rubriques', function(){
        //     return Rubrique::where('rub_status', (int)true)
        //         ->orderBy('rub_rank')
        //         ->with(['getArticlesRelation.getAuthorRelation'])
        //         ->whereHas('getArticlesRelation')
        //         -limit(0)->get();
        // });

        $rubriques = Rubrique::where('rub_status', (int)true)
                ->with(['getArticlesRelation.getAuthorRelation'])
                ->whereHas('getArticlesRelation')
                ->orderBy('rub_rank')
                ->get();
        // });

        // dd($this->rubriques);
        return view('livewire.pages.blog.blog-index')
            ->with([
                    "rubriques" => $rubriques,
                ])
            ->title($this->title);
    }
}
