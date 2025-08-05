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
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Student full name');
            $table->string('nis')->unique()->comment('Student ID Number (NIS)');
            $table->integer('grade_level')->comment('Current grade level');
            $table->date('birth_date')->comment('Student birth date');
            $table->enum('gender', ['male', 'female'])->comment('Student gender');
            $table->string('photo')->nullable()->comment('Student photo filename');
            $table->text('address')->nullable()->comment('Student address');
            $table->string('parent_name')->nullable()->comment('Parent/Guardian name');
            $table->string('parent_phone')->nullable()->comment('Parent/Guardian phone');
            $table->foreignId('current_class_id')->nullable()->constrained('school_classes');
            $table->foreignId('academic_year_id')->constrained();
            $table->enum('status', ['active', 'inactive', 'graduated', 'transferred'])->default('active')->comment('Student status');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('name');
            $table->index('nis');
            $table->index('grade_level');
            $table->index('current_class_id');
            $table->index('academic_year_id');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};