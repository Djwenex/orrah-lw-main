<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrPostsOrrTermsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_posts_orr_terms', function (Blueprint $table) {
            $table->bigIncrements('post_term_id');
            $table->unsignedBigInteger('post_id')->nullable()->index('post_id');
            $table->unsignedBigInteger('tag_id')->nullable()->index('term_id');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_posts_orr_terms');
    }
}
