<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOrrUsersAccountTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('orr_users_account', function (Blueprint $table) {
            $table->id()->index();
            $table->string('user_login', 60)->default('')->index('user_login_key');
            $table->string('password')->default('');
            $table->string('user_nicename', 50)->default('')->index('user_nicename');
            $table->string('email', 100)->default('')->index('user_email');
            $table->timestamp('email_verified_at')->nullable();
            $table->string('user_url', 100)->default('');
            $table->dateTime('user_registered')->useCurrent();
            $table->string('user_activation_key')->default('');
            $table->integer('user_status')->default(0)->index('user_status');
            $table->unsignedTinyInteger('role_id')->nullable()->index('role_id');
            $table->string('name', 250)->default('');
            $table->rememberToken();
            $table->timestamp('created_at')->nullable()->useCurrent();
            $table->timestamp('updated_at')->nullable()->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('orr_users_account');
    }
}
