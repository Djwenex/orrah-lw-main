<?php

namespace App\Models\Rubrique;

use Carbon\Carbon;
use App\Models\Article\Article;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Rubrique extends Model
{
    use HasFactory;

    protected $table = 'orr_rubriques';
    protected $primaryKey = 'ID';

    public function getArticleRelation(){
        // var_dump($aboutNow->toDateTimeString());
        // $now = date('Y-m-d');
        // return $articles = cache('articles_rub', function(){
            // $aboutNow = Carbon::now();
            // $todayDate = $aboutNow->toDateTimeString();

            return $this->hasMany(Article::class, 'rubrique_id', 'ID')
            // ->select('ID', 'post_name', 'post_title', 'post_excerpt', 'post_date')
            ->where('post_published', true)
            ->where('post_status', '=', 'publish')
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc')
            ->with('getAuthorRelation', 'getRubriqueRelation');
            // ->limit(7);
            // ->get();
        // });


        // return $this->hasMany(Article::class, 'rubrique_id', 'ID');
    }
    public function getRubArticleRelation(){
        // var_dump($aboutNow->toDateTimeString());
        // $now = date('Y-m-d');
        // return cache('articles_rub', function(){
            // $aboutNow = Carbon::now();
            // $todayDate = $aboutNow->toDateTimeString();

            return $this->hasMany(Article::class, 'rubrique_id', 'ID')
            ->where('post_published', true)
            ->where('post_status', '=', 'publish')
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc')
            ->with('getAuthorRelation', 'getRubriqueRelation')
            // ->get();
            ->limit(7);


        // return $this->hasMany(Article::class, 'rubrique_id', 'ID');
    }
    public function getRubArticlesRelation(){
        // var_dump($aboutNow->toDateTimeString());
        // $now = date('Y-m-d');
        // return cache('articles_rub', function(){
            // $aboutNow = Carbon::now();
            // $todayDate = $aboutNow->toDateTimeString();

            return $this->belongsToMany(Article::class, 'orr_posts_orr_rubriques', 'rubrique_id', 'post_id')
            ->where('post_published', true)
            ->where('post_status', '=', 'publish')
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc')
            ->with('getAuthorRelation', 'getRubriqueRelation', 'getCategoriesRelation', 'getCatSEORelation')
            ->withPivot(['seo_link', 'post_rubrique_order']);
            // ->get();
            // ->limit(7);


        // return $this->hasMany(Article::class, 'rubrique_id', 'ID');
    }
    public function getArticlesRelation(){
        // var_dump($aboutNow->toDateTimeString());
        // $now = date('Y-m-d');
        // return cache('articles_rub', function(){
            // $aboutNow = Carbon::now();
            // $todayDate = $aboutNow->toDateTimeString();

            return $this->belongsToMany(Article::class, 'orr_posts_orr_rubriques', 'rubrique_id', 'post_id')
            ->where('post_published', true)
            ->where('post_status', '=', 'publish')
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc');
            // ->with('getAuthorRelation', 'getCategoriesRelation', 'getCatSEORelation');
            // ->with('getAuthorRelation', 'getCategoriesRelation');
            // ->withPivot(['seo_link', 'post_rubrique_order'])
            // ->get();
            // ->limit(7);


        // return $this->hasMany(Article::class, 'rubrique_id', 'ID');
    }

    public function getAllArticleTypeRelation(){
        $aboutNow = Carbon::now();
        // var_dump($aboutNow->toDateTimeString());
        $todayDate = $aboutNow->toDateTimeString();
        $now = date('Y-m-d');
        return $this->hasMany(Article::class, 'rubrique_id', 'ID')
            ->where('post_status', '=', 'publish')
            ->where('post_published', true)
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', $todayDate)
            ->orderBy('post_date', 'desc')
            // ->get();
            ->limit(14);
        // return $this->hasMany(Article::class, 'rubrique_id', 'ID');
    }
    public function getArticleSameRubrique($articleSlug){
        return $this->hasMany(Article::class, 'rubrique_id', 'ID')
            ->whereNotIn('post_name', $articleSlug)
            ->where('post_status', '=', 'publish')
            ->where('post_published', true)
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            ->where('post_date', '<=', now())
            ->orderBy('post_date', 'desc')
            ->get();
            // ->limit(14);
    }

    public function checkAllArticleTypeRelation(){
        $aboutNow = Carbon::now();
        // var_dump($aboutNow->toDateTimeString());
        $todayDate = $aboutNow->toDateTimeString();
        $now = date('Y-m-d');
        return $this->hasMany(Article::class, 'rubrique_id', 'ID')
            ->whereIn('post_status', ['publish', 'draft'])
            ->whereIn('post_type', ['post', 'video', 'podcast'])
            // ->where('post_date', '<=', $todayDate)
            ->orderBy('post_date', 'desc')
            // ->get();
            ->limit(14);
        // return $this->hasMany(Article::class, 'rubrique_id', 'ID');
    }

    public function getRubParentRelation(){
        return $this->belongsTo(Rubrique::class, 'rub_parent_id', 'ID');
            // ->where('rub_status', true);
    }

    public function getRubChildrenRelation(){
        return $this->hasMany(Rubrique::class, 'rub_parent_id', 'ID');
        // ->where('rub_status', true);
    }

    public function getRubParentRelationTop(){
        return $this->belongsTo(Rubrique::class, 'rub_parent_id', 'ID')
        // ->where('rub_parent_id', 0)
        ->with('getRubParentRelationTop');
    }

    public function getRubriqueParent(){
        return $this->belongsTo(Rubrique::class, 'rubrique_id', 'ID')
        ->where('rub_parent_id', 0);
    }

    public function isParent(){
        return $this->belongsTo(Rubrique::class, 'rub_parent_id', 'ID')
            ->whereNull("rub_parent_id");
    }
    public function isChild(){
        return $this->belongsTo(Rubrique::class, 'rub_parent_id', 'ID')
            ->whereNotNull("rub_parent_id");
    }
}
