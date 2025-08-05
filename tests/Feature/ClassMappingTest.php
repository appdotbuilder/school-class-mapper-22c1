<?php

namespace Tests\Feature;

use App\Models\AcademicYear;
use App\Models\SchoolClass;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ClassMappingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create a user for authentication
        $this->user = User::factory()->create();
    }

    public function test_home_page_displays_dashboard(): void
    {
        // Create test data
        $academicYear = AcademicYear::factory()->active()->create();
        Student::factory(5)->create(['academic_year_id' => $academicYear->id]);
        Teacher::factory(3)->create();
        SchoolClass::factory(2)->create(['academic_year_id' => $academicYear->id]);

        $response = $this->get('/');

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->component('home')
                ->has('stats')
                ->has('activeAcademicYear')
        );
    }

    public function test_class_mapping_page_displays(): void
    {
        $this->actingAs($this->user);

        $academicYear = AcademicYear::factory()->active()->create();
        $class = SchoolClass::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
        ]);
        Student::factory(3)->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
        ]);

        $response = $this->get('/class-mapping');

        $response->assertOk();
        $response->assertInertia(fn ($page) => 
            $page->component('class-mapping/index')
                ->has('classes')
                ->has('students')
                ->has('unassignedStudents')
        );
    }

    public function test_can_assign_student_to_class(): void
    {
        $this->actingAs($this->user);

        $academicYear = AcademicYear::factory()->active()->create();
        $class = SchoolClass::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'max_capacity' => 30,
        ]);
        $student = Student::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'current_class_id' => null,
        ]);

        $response = $this->post('/class-mapping/assign', [
            'student_id' => $student->id,
            'class_id' => $class->id,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('students', [
            'id' => $student->id,
            'current_class_id' => $class->id,
        ]);
    }

    public function test_cannot_assign_student_to_full_class(): void
    {
        $this->actingAs($this->user);

        $academicYear = AcademicYear::factory()->active()->create();
        $class = SchoolClass::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'max_capacity' => 1,
        ]);
        
        // Fill the class to capacity
        Student::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'current_class_id' => $class->id,
        ]);

        $newStudent = Student::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'current_class_id' => null,
        ]);

        $response = $this->post('/class-mapping/assign', [
            'student_id' => $newStudent->id,
            'class_id' => $class->id,
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('error');
        $this->assertDatabaseHas('students', [
            'id' => $newStudent->id,
            'current_class_id' => null,
        ]);
    }

    public function test_can_remove_student_from_class(): void
    {
        $this->actingAs($this->user);

        $academicYear = AcademicYear::factory()->active()->create();
        $class = SchoolClass::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
        ]);
        $student = Student::factory()->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'current_class_id' => $class->id,
        ]);

        $response = $this->delete('/class-mapping/remove', [
            'student_id' => $student->id,
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('students', [
            'id' => $student->id,
            'current_class_id' => null,
        ]);
    }

    public function test_auto_assign_distributes_students(): void
    {
        $this->actingAs($this->user);

        $academicYear = AcademicYear::factory()->active()->create();
        
        // Create 2 classes with capacity of 3 each
        $class1 = SchoolClass::factory()->create([
            'name' => '1A',
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'max_capacity' => 3,
        ]);
        $class2 = SchoolClass::factory()->create([
            'name' => '1B',
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'max_capacity' => 3,
        ]);

        // Create 4 unassigned students
        Student::factory(4)->create([
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
            'current_class_id' => null,
        ]);

        $response = $this->put('/class-mapping/auto-assign', [
            'academic_year_id' => $academicYear->id,
            'grade_level' => 1,
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        // Check that students were assigned
        $assignedCount = Student::where('academic_year_id', $academicYear->id)
            ->where('grade_level', 1)
            ->whereNotNull('current_class_id')
            ->count();

        $this->assertEquals(4, $assignedCount);
    }
}