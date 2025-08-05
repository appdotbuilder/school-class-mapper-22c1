<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\SchoolClass
 *
 * @property int $id
 * @property string $name
 * @property int $grade_level
 * @property int $max_capacity
 * @property int $academic_year_id
 * @property int|null $homeroom_teacher_id
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\AcademicYear $academicYear
 * @property-read \App\Models\Teacher|null $homeroomTeacher
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Student> $students
 * @property-read int $current_student_count
 * @property-read int $available_spots
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass query()
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereGradeLevel($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereMaxCapacity($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereAcademicYearId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereHomeroomTeacherId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SchoolClass forGrade($grade)
 * @method static \Database\Factories\SchoolClassFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class SchoolClass extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'school_classes';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'grade_level',
        'max_capacity',
        'academic_year_id',
        'homeroom_teacher_id',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'grade_level' => 'integer',
        'max_capacity' => 'integer',
        'academic_year_id' => 'integer',
        'homeroom_teacher_id' => 'integer',
    ];

    /**
     * Get the academic year this class belongs to.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function academicYear(): BelongsTo
    {
        return $this->belongsTo(AcademicYear::class);
    }

    /**
     * Get the homeroom teacher for this class.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function homeroomTeacher(): BelongsTo
    {
        return $this->belongsTo(Teacher::class, 'homeroom_teacher_id');
    }

    /**
     * Get the students in this class.
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function students(): HasMany
    {
        return $this->hasMany(Student::class, 'current_class_id');
    }

    /**
     * Get the current number of students in this class.
     *
     * @return int
     */
    public function getCurrentStudentCountAttribute(): int
    {
        return $this->students()->count();
    }

    /**
     * Get the number of available spots in this class.
     *
     * @return int
     */
    public function getAvailableSpotsAttribute(): int
    {
        return $this->max_capacity - $this->current_student_count;
    }

    /**
     * Scope a query to only include classes for a specific grade.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  int  $grade
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeForGrade($query, $grade)
    {
        return $query->where('grade_level', $grade);
    }
}