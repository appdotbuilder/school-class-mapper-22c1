<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSchoolClassRequest;
use App\Http\Requests\UpdateSchoolClassRequest;
use App\Models\AcademicYear;
use App\Models\SchoolClass;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SchoolClassController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = SchoolClass::with(['homeroomTeacher', 'academicYear']);

        // Academic year filter
        if ($request->filled('academic_year')) {
            $query->where('academic_year_id', $request->get('academic_year'));
        }

        // Grade filter
        if ($request->filled('grade')) {
            $query->where('grade_level', $request->get('grade'));
        }

        $classes = $query->latest()->paginate(10)->withQueryString();
        
        // Add student count to each class
        $classes->getCollection()->transform(function ($class) {
            $class->setAttribute('student_count', $class->students()->count());
            return $class;
        });

        $academicYears = AcademicYear::all();
        
        return Inertia::render('classes/index', [
            'classes' => $classes,
            'academicYears' => $academicYears,
            'filters' => $request->only(['academic_year', 'grade']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $academicYears = AcademicYear::all();
        $teachers = Teacher::active()->get();
        
        return Inertia::render('classes/create', [
            'academicYears' => $academicYears,
            'teachers' => $teachers,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreSchoolClassRequest $request)
    {
        $class = SchoolClass::create($request->validated());

        return redirect()->route('classes.show', $class)
            ->with('success', 'Class created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(SchoolClass $class)
    {
        $class->load([
            'homeroomTeacher', 
            'academicYear',
            'students' => function ($query) {
                $query->active()->orderBy('name');
            }
        ]);
        
        return Inertia::render('classes/show', [
            'class' => $class,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(SchoolClass $class)
    {
        $academicYears = AcademicYear::all();
        $teachers = Teacher::active()->get();
        
        return Inertia::render('classes/edit', [
            'class' => $class,
            'academicYears' => $academicYears,
            'teachers' => $teachers,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateSchoolClassRequest $request, SchoolClass $class)
    {
        $class->update($request->validated());

        return redirect()->route('classes.show', $class)
            ->with('success', 'Class updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SchoolClass $class)
    {
        // Check if class has students
        if ($class->students()->exists()) {
            return redirect()->route('classes.index')
                ->with('error', 'Cannot delete class that has students assigned.');
        }

        $class->delete();

        return redirect()->route('classes.index')
            ->with('success', 'Class deleted successfully.');
    }
}