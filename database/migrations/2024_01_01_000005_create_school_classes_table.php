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
        Schema::create('school_classes', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Class name (e.g., 1A, 2B)');
            $table->integer('grade_level')->comment('Grade level (1-6 for elementary)');
            $table->integer('max_capacity')->default(30)->comment('Maximum number of students');
            $table->foreignId('academic_year_id')->constrained();
            $table->foreignId('homeroom_teacher_id')->nullable()->constrained('teachers');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('grade_level');
            $table->index('academic_year_id');
            $table->index('homeroom_teacher_id');
            $table->unique(['name', 'academic_year_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('school_classes');
    }
};