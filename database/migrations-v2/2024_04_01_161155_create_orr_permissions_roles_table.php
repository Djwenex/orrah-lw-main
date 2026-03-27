<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrPermissionsRolesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_permissions_roles', function (Blueprint $table) {
            $table->unsignedTinyInteger('permission_id')->nullable();
            $table->unsignedTinyInteger('role_id')->nullable();
            
            $table->foreign('role_id', 'orr_permissions_roles_ibfk_1')->references('role_id')->on('orr_roles')->onDelete('restrict')->onUpdate('restrict');
            $table->foreign('permission_id', 'orr_permissions_roles_ibfk_2')->references('permission_id')->on('orr_permissions')->onDelete('set NULL')->onUpdate('restrict');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_permissions_roles');
    }
}
