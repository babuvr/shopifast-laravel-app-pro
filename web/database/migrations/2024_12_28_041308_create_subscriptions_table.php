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
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('shop_id');
            $table->bigInteger('plan_id');
            $table->timestamp('start_date');
            $table->timestamp('end_date')->nullable();
            $table->string('status');
            $table->float('capped_amount')->nullable();
            $table->bigInteger('shopify_subscription_id')->nullable();
            $table->enum('interval', ['EVERY_30_DAYS', 'ANNUAL'])->default('EVERY_30_DAYS');
            $table->foreign('shop_id')->references('id')->on('shops')->onDelete('cascade');
            $table->foreign('plan_id')->references('id')->on('plans')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscriptions');
    }
};
