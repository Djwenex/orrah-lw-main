<?php

namespace App\Models\Commentaire;

use App\Models\Article\Article;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Commentaire extends Model
{
    use HasFactory;

    protected $table = "orr_comments";
    protected $primaryKey = 'ID';
    protected $guarded = [];

    public function getArticlesRelation(){
        return $this->belongsTo(Article::class, 'post_id', 'ID');
    }

    public function commentable(){
        return $this->morphTo();
    }
}
