<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateViewsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('views', function (Blueprint $table) {
            $table->id();
            $table->string('viewable_type', 191);
            $table->unsignedBigInteger('viewable_id');
            $table->text('visitor')->nullable();
            $table->string('collection', 191)->nullable();
            $table->timestamp('viewed_at')->useCurrent();
            
            $table->index(['viewable_type', 'viewable_id'], 'views_viewable_type_viewable_id_index');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('views');
    }
}
