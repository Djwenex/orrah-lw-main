<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrCommentsOrrCommentsIbfk1Table extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('orr_comments', function (Blueprint $table) {
            $table->foreign('cmt_parent_id', 'orr_comments_ibfk_1')->references('ID')->on('orr_comments')->onDelete('cascade')->onUpdate('restrict');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('orr_comments', function(Blueprint $table){
            $table->dropForeign('orr_comments_ibfk_1');
        });
    }
}
