<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use App\Models\SchoolClass;
use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassMappingController extends Controller
{
    /**
     * Display the class mapping interface.
     */
    public function index(Request $request)
    {
        $academicYearId = $request->get('academic_year_id');
        $gradeLevel = $request->get('grade_level', 1);
        
        // Get active academic year or first available
        $activeAcademicYear = $academicYearId 
            ? AcademicYear::find($academicYearId)
            : AcademicYear::active()->first() ?? AcademicYear::first();

        if (!$activeAcademicYear) {
            return Inertia::render('class-mapping/index', [
                'error' => 'No academic year found. Please create an academic year first.',
                'academicYears' => [],
                'classes' => [],
                'students' => [],
                'unassignedStudents' => [],
            ]);
        }

        // Get classes for the selected grade and academic year
        $classes = SchoolClass::with(['homeroomTeacher', 'students'])
            ->where('academic_year_id', $activeAcademicYear->id)
            ->where('grade_level', $gradeLevel)
            ->get();

        // Get all students for this grade and academic year
        $students = Student::with('currentClass')
            ->where('academic_year_id', $activeAcademicYear->id)
            ->where('grade_level', $gradeLevel)
            ->active()
            ->get();

        // Get unassigned students for this grade
        $unassignedStudents = $students->where('current_class_id', null);

        $academicYears = AcademicYear::all();

        return Inertia::render('class-mapping/index', [
            'activeAcademicYear' => $activeAcademicYear,
            'academicYears' => $academicYears,
            'selectedGrade' => $gradeLevel,
            'classes' => $classes,
            'students' => $students,
            'unassignedStudents' => $unassignedStudents,
            'filters' => $request->only(['academic_year_id', 'grade_level']),
        ]);
    }

    /**
     * Assign a student to a class manually.
     */
    public function store(Request $request)
    {
        $request->validate([
            'student_id' => 'required|exists:students,id',
            'class_id' => 'required|exists:school_classes,id',
        ]);

        $student = Student::find($request->student_id);
        $class = SchoolClass::find($request->class_id);

        // Check if class has capacity
        if ($class->students()->count() >= $class->max_capacity) {
            return redirect()->back()
                ->with('error', 'Class is already at maximum capacity.');
        }

        // Check if student is in the same grade as the class
        if ($student->grade_level !== $class->grade_level) {
            return redirect()->back()
                ->with('error', 'Student grade level does not match class grade level.');
        }

        $student->update(['current_class_id' => $class->id]);

        return redirect()->back()
            ->with('success', 'Student assigned to class successfully.');
    }

    /**
     * Remove a student from their current class.
     */
    public function destroy(Request $request)
    {
        $request->validate([
            'student_id' => 'required|exists:students,id',
        ]);

        $student = Student::find($request->student_id);
        $student->update(['current_class_id' => null]);

        return redirect()->back()
            ->with('success', 'Student removed from class successfully.');
    }

    /**
     * Update class assignments by auto-assigning students.
     */
    public function update(Request $request)
    {
        $request->validate([
            'academic_year_id' => 'required|exists:academic_years,id',
            'grade_level' => 'required|integer|between:1,6',
        ]);

        $academicYearId = $request->academic_year_id;
        $gradeLevel = $request->grade_level;

        // Get unassigned students for this grade and academic year
        $unassignedStudents = Student::where('academic_year_id', $academicYearId)
            ->where('grade_level', $gradeLevel)
            ->whereNull('current_class_id')
            ->active()
            ->get();

        if ($unassignedStudents->isEmpty()) {
            return redirect()->back()
                ->with('info', 'No unassigned students found for this grade.');
        }

        // Get classes with available spots
        $classes = SchoolClass::where('academic_year_id', $academicYearId)
            ->where('grade_level', $gradeLevel)
            ->get()
            ->filter(function ($class) {
                return $class->students()->count() < $class->max_capacity;
            })
            ->sortBy(function ($class) {
                return $class->students()->count(); // Start with classes with fewer students
            });

        if ($classes->isEmpty()) {
            return redirect()->back()
                ->with('error', 'No classes with available capacity found for this grade.');
        }

        $assignedCount = 0;
        $studentIndex = 0;
        $students = $unassignedStudents->shuffle(); // Randomize for fair distribution

        // Distribute students evenly across classes
        foreach ($students as $student) {
            $classesWithCapacity = $classes->filter(function ($class) {
                return $class->students()->count() < $class->max_capacity;
            });

            if ($classesWithCapacity->isEmpty()) {
                break; // No more capacity in any class
            }

            // Find the class with the least students
            $targetClass = $classesWithCapacity->sortBy(function ($class) {
                return $class->students()->count();
            })->first();

            $student->update(['current_class_id' => $targetClass->id]);
            $assignedCount++;

            // Refresh the class relationship to get updated count
            $targetClass->load('students');
        }

        return redirect()->back()
            ->with('success', "Successfully assigned {$assignedCount} students to classes.");
    }
}