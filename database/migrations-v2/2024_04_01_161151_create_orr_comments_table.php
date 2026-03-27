<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrCommentsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_comments', function (Blueprint $table) {
            $table->bigIncrements('ID');
            $table->unsignedBigInteger('cmt_parent_id')->nullable();
            $table->string('cmt_email')->nullable();
            $table->string('cmt_name')->nullable();
            $table->string('cmt_website')->nullable();
            $table->unsignedBigInteger('commentable_id')->nullable()->index('commentable_id');
            $table->string('commentable_type', 191)->nullable()->index('commentable_type');
            $table->integer('cmt_is_approved')->nullable()->index('cmt_is_approved');
            $table->text('cmt_content');
            $table->unsignedBigInteger('post_id')->default(0);
            $table->dateTime('created_at')->useCurrent()->index('created_at');
            $table->dateTime('updated_at')->useCurrent();
            
            $table->foreign('post_id', 'orr_comments_ibfk_2')->references('ID')->on('orr_posts')->onDelete('cascade')->onUpdate('restrict');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_comments');
    }
}
