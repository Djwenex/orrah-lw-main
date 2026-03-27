<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrPostsOrrRubriquesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_posts_orr_rubriques', function (Blueprint $table) {
            $table->bigIncrements('post_rubrique_id');
            $table->unsignedBigInteger('post_id')->nullable();
            $table->unsignedBigInteger('rubrique_id')->nullable();
            $table->boolean('seo_link')->default(0)->index('seo_link');
            $table->tinyInteger('post_rubrique_order')->nullable()->index('post_rubrique_order');
            
            $table->unique(['post_id', 'rubrique_id'], 'post_id_2');
            $table->foreign('rubrique_id', 'orr_posts_orr_rubriques_ibfk_1')->references('ID')->on('orr_rubriques')->onDelete('cascade')->onUpdate('cascade');
            $table->foreign('post_id', 'orr_posts_orr_rubriques_ibfk_2')->references('ID')->on('orr_posts')->onDelete('cascade')->onUpdate('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_posts_orr_rubriques');
    }
}
