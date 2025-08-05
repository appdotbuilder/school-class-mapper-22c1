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
        Schema::create('academic_years', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Academic year name (e.g., 2023/2024)');
            $table->date('start_date')->comment('Academic year start date');
            $table->date('end_date')->comment('Academic year end date');
            $table->boolean('is_active')->default(false)->comment('Is this the active academic year');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('is_active');
            $table->index(['start_date', 'end_date']);
            $table->unique('name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('academic_years');
    }
};