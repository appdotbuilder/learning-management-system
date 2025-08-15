<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCourseRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $course = $this->route('course');
        return auth()->user()?->id === $course->teacher_id;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $course = $this->route('course');
        
        return [
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'code' => 'required|string|max:20|unique:courses,code,' . $course->id,
            'status' => 'sometimes|in:active,inactive',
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
            'name.required' => 'Course name is required.',
            'description.required' => 'Course description is required.',
            'code.required' => 'Course code is required.',
            'code.unique' => 'This course code is already taken.',
        ];
    }
}