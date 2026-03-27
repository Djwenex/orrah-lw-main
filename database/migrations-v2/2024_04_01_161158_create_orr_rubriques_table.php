<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrRubriquesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_rubriques', function (Blueprint $table) {
            $table->bigIncrements('ID');
            $table->unsignedBigInteger('rub_parent_id')->default(0)->index('rub_parent_id');
            $table->string('rub_slug')->index('rub_slug');
            $table->string('rub_description')->nullable()->index('rub_description');
            $table->string('rub_libelle');
            $table->integer('rub_status')->index('rub_status');
            $table->tinyInteger('rub_rank')->nullable()->index('rub_rank');
            $table->tinyInteger('rub_home_index')->nullable()->index('rub_home_index');
            $table->boolean('rub_in_top_menu')->default(0)->index('rub_in_top_menu');
            $table->tinyInteger('rub_top_menu_rank')->nullable()->index('rub_top_menu_rank');
            $table->dateTime('created_at')->useCurrent()->index('created_at');
            $table->dateTime('updated_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_rubriques');
    }
}
