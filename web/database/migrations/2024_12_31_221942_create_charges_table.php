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
        Schema::create('charges', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('shopify_charge_id')->nullable()->unique();
            $table->boolean('test')->default(false);
            $table->enum('status', ['PENDING', 'COMPLETED', 'FAILED'])->nullable();
            $table->string('name')->nullable();
            $table->enum('type', ['ONE_TIME', 'RECURRING'])->nullable();
            $table->float('price');
            $table->string('currency');
            $table->enum('payment_method', ['SHOPIFY', 'STRIPE', 'LEMON_SQUEEZY', 'PADDLE'])->default('SHOPIFY');
            $table->string('plan_id');
            $table->timestamp('billing_on');
            $table->timestamp('activated_on')->nullable();
            $table->integer('trial_days')->nullable();
            $table->timestamp('trial_ends_on')->nullable();
            $table->timestamp('cancelled_on')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('charges');
    }
};
