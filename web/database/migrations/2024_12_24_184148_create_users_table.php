<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('email')->unique();
            $table->string('password')->nullable();
            $table->string('name')->nullable();
            $table->enum('role', ['USER', 'SUPER_ADMIN', 'ADMIN'])->default('USER');
            $table->timestamp('email_verified_at')->nullable();
            $table->timestamps();

        });

    }

    public function down()
    {
        Schema::dropIfExists('users');

    }
};
