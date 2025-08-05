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
        Schema::create('teachers', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Teacher full name');
            $table->string('employee_id')->unique()->comment('Teacher employee ID');
            $table->string('email')->unique()->comment('Teacher email address');
            $table->string('phone')->nullable()->comment('Teacher phone number');
            $table->text('address')->nullable()->comment('Teacher address');
            $table->enum('status', ['active', 'inactive'])->default('active')->comment('Teacher status');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('name');
            $table->index('employee_id');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('teachers');
    }
};