<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('coupons', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->unique();
            $table->float('discount_amount')->nullable();
            $table->float('percentage')->nullable();
            $table->integer('usage_limit')->nullable();
            $table->integer('user_usage_limit')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->json('applicable_plans');
            $table->boolean('active')->default(true);
            $table->enum('type', ['FIXED', 'PERCENTAGE']);
            $table->integer('duration_limit')->default(1);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coupons');
    }
};
