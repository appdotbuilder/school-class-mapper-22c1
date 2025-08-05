<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateStudentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'nis' => 'required|string|max:255|unique:students,nis,' . $this->route('student')->id,
            'grade_level' => 'required|integer|between:1,6',
            'birth_date' => 'required|date|before:today',
            'gender' => 'required|in:male,female',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'address' => 'nullable|string',
            'parent_name' => 'nullable|string|max:255',
            'parent_phone' => 'nullable|string|max:20',
            'current_class_id' => 'nullable|exists:school_classes,id',
            'academic_year_id' => 'required|exists:academic_years,id',
            'status' => 'required|in:active,inactive,graduated,transferred',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Student name is required.',
            'nis.required' => 'NIS (Student ID) is required.',
            'nis.unique' => 'This NIS is already registered to another student.',
            'grade_level.required' => 'Grade level is required.',
            'grade_level.between' => 'Grade level must be between 1 and 6.',
            'birth_date.required' => 'Birth date is required.',
            'birth_date.before' => 'Birth date must be before today.',
            'gender.required' => 'Gender is required.',
            'photo.image' => 'Photo must be an image file.',
            'photo.max' => 'Photo size must not exceed 2MB.',
            'current_class_id.exists' => 'Selected class does not exist.',
        ];
    }
}