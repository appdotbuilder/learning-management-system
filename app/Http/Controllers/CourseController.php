<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCourseRequest;
use App\Http\Requests\UpdateCourseRequest;
use App\Models\Course;
use Inertia\Inertia;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isTeacher()) {
            $courses = Course::where('teacher_id', $user->id)
                ->withCount(['students', 'lessons', 'assignments', 'quizzes'])
                ->latest()
                ->paginate(10);
        } else {
            $courses = $user->enrolledCourses()
                ->withCount(['lessons', 'assignments', 'quizzes'])
                ->paginate(10);
        }

        return Inertia::render('courses/index', [
            'courses' => $courses
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        if (!auth()->user()->isTeacher()) {
            abort(403, 'Only teachers can create courses.');
        }
        
        return Inertia::render('courses/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCourseRequest $request)
    {
        if (!auth()->user()->isTeacher()) {
            abort(403, 'Only teachers can create courses.');
        }

        $course = Course::create([
            ...$request->validated(),
            'teacher_id' => auth()->id(),
        ]);

        return redirect()->route('courses.show', $course)
            ->with('success', 'Course created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Course $course)
    {
        $user = auth()->user();
        
        // Check if user can view this course
        $canView = false;
        if ($user->isTeacher() && $course->teacher_id === $user->id) {
            $canView = true;
        } elseif ($user->isStudent()) {
            $canView = $user->enrolledCourses()->where('courses.id', $course->id)->exists();
        }
        
        if (!$canView) {
            abort(403, 'You do not have permission to view this course.');
        }

        $course->load([
            'teacher',
            'lessons' => function ($query) {
                $query->published()->orderBy('order');
            },
            'assignments' => function ($query) {
                $query->published()->orderBy('due_date');
            },
            'quizzes' => function ($query) {
                $query->published();
            }
        ]);

        $course->loadCount(['students', 'lessons', 'assignments', 'quizzes']);

        return Inertia::render('courses/show', [
            'course' => $course
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Course $course)
    {
        if (!auth()->user()->isTeacher() || $course->teacher_id !== auth()->id()) {
            abort(403, 'You do not have permission to edit this course.');
        }

        return Inertia::render('courses/edit', [
            'course' => $course
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCourseRequest $request, Course $course)
    {
        if (!auth()->user()->isTeacher() || $course->teacher_id !== auth()->id()) {
            abort(403, 'You do not have permission to update this course.');
        }

        $course->update($request->validated());

        return redirect()->route('courses.show', $course)
            ->with('success', 'Course updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Course $course)
    {
        if (!auth()->user()->isTeacher() || $course->teacher_id !== auth()->id()) {
            abort(403, 'You do not have permission to delete this course.');
        }

        $course->delete();

        return redirect()->route('courses.index')
            ->with('success', 'Course deleted successfully.');
    }


}