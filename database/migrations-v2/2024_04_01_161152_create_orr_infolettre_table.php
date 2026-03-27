<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrInfolettreTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_infolettre', function (Blueprint $table) {
            $table->string('infolettre_mail', 200)->unique('newsletter_mail');
            $table->timestamp('infolettre_date')->nullable();
            $table->boolean('infolettre_verified')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_infolettre');
    }
}
