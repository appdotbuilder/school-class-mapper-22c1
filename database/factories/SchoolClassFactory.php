<?php

namespace Database\Factories;

use App\Models\AcademicYear;
use App\Models\Teacher;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SchoolClass>
 */
class SchoolClassFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $gradeLevel = fake()->numberBetween(1, 6);
        $section = fake()->randomElement(['A', 'B', 'C', 'D', 'E']);
        $timestamp = now()->format('His'); // Add timestamp for uniqueness
        
        return [
            'name' => "{$gradeLevel}{$section}{$timestamp}",
            'grade_level' => $gradeLevel,
            'max_capacity' => fake()->numberBetween(25, 35),
            'academic_year_id' => AcademicYear::factory(),
            'homeroom_teacher_id' => Teacher::factory(),
        ];
    }
}