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
        Schema::create('coupon_usages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('coupon_id')
                ->constrained('coupons')
                ->onDelete('cascade');
            $table->foreignId('user_id')
                ->constrained('users')
                ->onDelete('cascade');
            $table->string('shop');
            $table->bigInteger('shopify_charge_id')->nullable();

            $table->foreign('shop')
                ->references('domain')
                ->on('shops')
                ->onDelete('cascade');
            $table->timestamp('used_at')->nullable();
            $table->timestamps();
            $table->unique(['coupon_id', 'user_id', 'shop']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coupon_usages');
    }
};
