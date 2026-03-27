<?php

namespace App\Models\Article;

use App\Models\User;
use App\Models\Term\Term;
use App\Models\Admin\Admin;
use App\Models\Auteur\Auteur;
use App\Models\Rubrique\Rubrique;
use App\Models\Commentaire\Commentaire;
use Illuminate\Database\Eloquent\Model;
use Cviebrock\EloquentSluggable\Sluggable;
use Leshkens\LaravelReadTime\Traits\HasReadTime;
use CyrildeWit\EloquentViewable\InteractsWithViews;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Article extends Model
{
    use HasFactory, Sluggable, HasReadTime;
    // use InteractsWithViews, HasFactory, Sluggable, HasReadTime;

    protected $table = 'orr_posts';
    protected $primaryKey = 'ID';

    const CREATED_AT = 'post_date';
    const UPDATED_AT = 'post_modified';

    protected function readTime(): array{
        return [
            // Attribute for parse. You can split it with
            // a dot (e.g 'content.text') if the desired
            // attribute is inside a array or json
            'source' => 'content',

            // No required. If this key is not present, then the current application locale is taken.
            // 'locale' => 'fr',

            // No required. Options array.
            'options' => [
                'strip_tags' => true
            ]
        ];
    }

    public function sluggable(): array{
        return [
            'post_name' => [
                'source' => 'post_title'
            ]
        ];
    }

    public function getAuthorRelation(){
        // return cache('article_author', function(){
            return $this->belongsTo(Admin::class, 'post_author', 'id');
        // });
    }

    public function getRubriqueRelation(){
        // return cache('rubrique_relation', function(){
            return $this->belongsTo(Rubrique::class, 'rubrique_id', 'ID');
        // });
    }

    public function getCategoriesRelation(){
        return $this->belongsToMany(Rubrique::class, 'orr_posts_orr_rubriques', 'post_id', 'rubrique_id')
            ->withPivot(['seo_link', 'post_rubrique_order']);
    }

    public function getCatSEORelation(){
        // return cache('rubrique_relation', function(){
            return $this->belongsToMany(Rubrique::class, 'orr_posts_orr_rubriques', 'post_id', 'rubrique_id')
                ->wherePivot('seo_link', true)
                ->withPivot(['seo_link', 'post_rubrique_order']);
        // });
    }

    public static function seoCategorieLink($article, $libelle = null){
        if ($libelle) {
            if($article->getCatSEORelation->isNotEmpty())
                return (string)$article->getCatSEORelation[0]->rub_libelle;
            elseif($article->getCategoriesRelation->isNotEmpty())
                return (string)$article->getCategoriesRelation[0]->rub_libelle;
            else
                return "Non classé";
        } else{
            if($article->getCatSEORelation->isNotEmpty())
                return (string)$article->getCatSEORelation[0]->rub_slug;
            elseif($article->getCategoriesRelation->isNotEmpty())
                return (string)$article->getCategoriesRelation[0]->rub_slug;
            else
                return "non-classe";
        }
    }

    public static function customUrl($artRubSlug, $artType, $artDate, $artSlug){
        $artType ==='post' ? $artType = "article" : $artType = $artType;
        $artDate = date('Y/m/d', strtotime($artDate));
        if ($artRubSlug) {
            return route('client.article.show', [$artRubSlug, $artType, $artDate, $artSlug]);
        }
        return route('client.article.show.uncategorized', [$artType, $artSlug]);
    }

    public function getCommentsRelationOrdered(){
        return $this->hasMany(Commentaire::class, 'post_id', 'ID')
        ->orderBy('created_at', 'desc');
    }

    public function getCommentsRelation(){
        return $this->hasMany(Commentaire::class, 'post_id', 'ID');
    }

    public function comments(){
        return $this->morphOne(Commentaire::class, 'commentable');
    }

    public function getTermRelation(): BelongsToMany{
        // return $this->belongsTo(Article::class, 'post_tag_id', 'ID');
        return $this->belongsToMany(Term::class, 'orr_posts_orr_terms', 'post_id', 'tag_id');
    }
}
