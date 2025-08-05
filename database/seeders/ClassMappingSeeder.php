<?php

namespace Database\Seeders;

use App\Models\AcademicYear;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\Teacher;
use Illuminate\Database\Seeder;

class ClassMappingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create current academic year
        $currentAcademicYear = AcademicYear::create([
            'name' => '2023/2024',
            'start_date' => '2023-08-01',
            'end_date' => '2024-07-31',
            'is_active' => true,
        ]);

        // Create previous academic year
        $previousAcademicYear = AcademicYear::create([
            'name' => '2022/2023',
            'start_date' => '2022-08-01',
            'end_date' => '2023-07-31',
            'is_active' => false,
        ]);

        // Create teachers
        $teachers = Teacher::factory(15)->create();

        // Create classes for each grade (1-6) with 2-3 classes per grade
        $classConfigs = [
            1 => ['1A', '1B'],
            2 => ['2A', '2B', '2C'],
            3 => ['3A', '3B'],
            4 => ['4A', '4B', '4C'],
            5 => ['5A', '5B'],
            6 => ['6A', '6B'],
        ];

        $classes = collect();
        foreach ($classConfigs as $grade => $classNames) {
            foreach ($classNames as $className) {
                $class = SchoolClass::create([
                    'name' => $className,
                    'grade_level' => $grade,
                    'max_capacity' => random_int(28, 32),
                    'academic_year_id' => $currentAcademicYear->id,
                    'homeroom_teacher_id' => $teachers->random()->id,
                ]);
                $classes->push($class);
            }
        }

        // Create students for each grade
        foreach (range(1, 6) as $grade) {
            $gradeClasses = $classes->where('grade_level', $grade);
            $totalCapacity = $gradeClasses->sum('max_capacity');
            
            // Create students (fill 80-90% of capacity)
            $studentCount = (int) ($totalCapacity * (random_int(80, 90) / 100));
            
            $students = Student::factory($studentCount)->create([
                'grade_level' => $grade,
                'academic_year_id' => $currentAcademicYear->id,
            ]);

            // Assign some students to classes (leaving some unassigned for demo)
            $assignedCount = (int) ($studentCount * 0.7); // Assign 70% of students
            $studentsToAssign = $students->random($assignedCount);
            
            foreach ($studentsToAssign as $student) {
                $availableClasses = $gradeClasses->filter(function ($class) {
                    return $class->students()->count() < $class->max_capacity;
                });
                
                if ($availableClasses->isNotEmpty()) {
                    $targetClass = $availableClasses->random();
                    $student->update(['current_class_id' => $targetClass->id]);
                }
            }
        }

        // Create some students for previous academic year
        foreach (range(1, 6) as $grade) {
            Student::factory(random_int(15, 25))->create([
                'grade_level' => $grade,
                'academic_year_id' => $previousAcademicYear->id,
                'status' => random_int(1, 10) > 8 ? 'graduated' : 'active',
            ]);
        }
    }
}