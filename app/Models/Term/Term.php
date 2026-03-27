<?php

namespace App\Models\Term;

use App\Models\Article\Article;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Term extends Model
{
    use HasFactory;

    // use Sluggable;

    protected $table = 'orr_terms';
    protected $primaryKey = 'term_id';

    protected $guarded = [];
    // public $timestamps = false;

    public function getArticlesRelation(){
        return $this->belongsToMany(Article::class, 'orr_posts_orr_terms', 'tag_id', 'post_id');
    }

    public function sluggable(): array{
        return [
            'term_slug' => [
                'source' => 'term_name'
            ]
        ];
    }
}
