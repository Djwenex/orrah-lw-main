<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrPostsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_posts', function (Blueprint $table) {
            $table->bigIncrements('ID');
            $table->unsignedBigInteger('post_author')->default(0)->index('user_id');
            $table->dateTime('post_date')->useCurrent()->index('post_date');
            $table->dateTime('post_date_gmt')->nullable();
            $table->longText('post_content');
            $table->string('post_cover')->nullable();
            $table->string('post_cover_credit')->nullable();
            $table->integer('post_laune')->nullable();
            $table->integer('post_selection')->nullable();
            $table->integer('post_comment')->nullable();
            $table->mediumText('post_title');
            $table->mediumText('post_excerpt')->nullable();
            $table->string('post_status', 20)->default('publish')->index('post_status');
            $table->tinyInteger('post_published')->nullable()->index('post_published');
            $table->unsignedBigInteger('rubrique_id')->default(0)->index('rub_id');
            $table->string('comment_status', 20)->default('open');
            $table->string('ping_status', 20)->default('open');
            $table->string('post_password')->default('');
            $table->string('post_name', 200)->default('')->index('post_name');
            $table->mediumText('to_ping');
            $table->mediumText('pinged');
            $table->dateTime('post_modified')->useCurrent();
            $table->dateTime('post_modified_gmt')->useCurrent();
            $table->longText('post_content_filtered');
            $table->unsignedBigInteger('post_parent')->default(0);
            $table->string('guid')->default('');
            $table->integer('menu_order')->default(0);
            $table->string('post_type', 20)->default('post')->index('post_type');
            $table->string('post_mime_type', 100)->default('');
            $table->bigInteger('comment_count')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_posts');
    }
}
