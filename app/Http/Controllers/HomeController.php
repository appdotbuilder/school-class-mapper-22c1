<?php

namespace App\Http\Controllers;

use App\Models\AcademicYear;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the class mapping dashboard.
     */
    public function index()
    {
        $activeAcademicYear = AcademicYear::active()->first();
        
        // Get statistics for the dashboard
        $stats = [
            'total_students' => Student::active()->count(),
            'total_teachers' => Teacher::active()->count(),
            'total_classes' => $activeAcademicYear ? SchoolClass::where('academic_year_id', $activeAcademicYear->id)->count() : 0,
            'unassigned_students' => Student::active()->unassigned()->count(),
        ];

        // Get recent activity data
        $recentStudents = Student::with(['currentClass', 'academicYear'])
            ->active()
            ->latest()
            ->take(5)
            ->get();

        $recentClasses = $activeAcademicYear 
            ? SchoolClass::with(['homeroomTeacher', 'academicYear'])
                ->where('academic_year_id', $activeAcademicYear->id)
                ->latest()
                ->take(5)
                ->get()
            : collect();

        return Inertia::render('home', [
            'stats' => $stats,
            'activeAcademicYear' => $activeAcademicYear,
            'recentStudents' => $recentStudents,
            'recentClasses' => $recentClasses,
        ]);
    }
}