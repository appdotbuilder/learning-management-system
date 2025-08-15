<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;

class CourseEnrollmentController extends Controller
{
    /**
     * Store a new course enrollment.
     */
    public function store(Course $course)
    {
        $user = auth()->user();
        
        if ($user->isTeacher()) {
            abort(403, 'Teachers cannot enroll in courses.');
        }

        $course->students()->syncWithoutDetaching([$user->id => [
            'enrolled_at' => now()
        ]]);

        return redirect()->route('courses.show', $course)
            ->with('success', 'Successfully enrolled in the course.');
    }
}