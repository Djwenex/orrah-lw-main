<?php

namespace App\Models\PostRubrique;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PostRubrique extends Model
{
    use HasFactory;
    public $incrementing = "on";
    protected $table = "orr_posts_orr_rubriques";
    protected $primaryKey = 'post_rubrique_id';

    public $timestamps = false;
    protected $guarded = [];


    // public function posts(){
    //     return $this->hasMany()
    // }


    public static function boot(){
        parent::boot();

        // static::saved(function($item){
        //     dd($item);
        // });
        // static::replicating(function($item){
        //     dd($item);
        // });
        // static::saving(function($item){
        //     dump("Saving");
        //     dd($item);
        // });
        // static::updated(function($item){
        //     dump("Updated");
        //     dd($item);
        // });
        // static::saving(function($item){
        //     dump("Updating");
        //     dd($item);
        // });
        // static::deleted(function($item){
        //     dump("Deleted");
        //     dd($item);
        // });
    }
}
