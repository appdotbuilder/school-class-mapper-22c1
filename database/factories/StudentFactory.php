<?php

namespace Database\Factories;

use App\Models\AcademicYear;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Student>
 */
class StudentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $gradeLevel = fake()->numberBetween(1, 6);
        $birthYear = 2024 - (6 + $gradeLevel); // Approximate birth year based on grade
        
        return [
            'name' => fake()->name(),
            'nis' => fake()->unique()->numerify('################'), // 16 digit NIS
            'grade_level' => $gradeLevel,
            'birth_date' => fake()->dateTimeBetween("{$birthYear}-01-01", "{$birthYear}-12-31"),
            'gender' => fake()->randomElement(['male', 'female']),
            'photo' => null,
            'address' => fake()->address(),
            'parent_name' => fake()->name(),
            'parent_phone' => fake()->phoneNumber(),
            'current_class_id' => null, // Will be assigned during class mapping
            'academic_year_id' => AcademicYear::factory(),
            'status' => 'active',
        ];
    }

    /**
     * Indicate that the student is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'inactive',
        ]);
    }
}