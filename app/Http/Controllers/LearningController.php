<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Course;
use App\Models\Quiz;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LearningController extends Controller
{
    /**
     * Display the learning management dashboard.
     */
    public function index()
    {
        $user = auth()->user();
        
        if (!$user) {
            // Show welcome page for unauthenticated users
            return Inertia::render('welcome');
        }

        if ($user->isTeacher()) {
            // Teacher dashboard data
            $courses = Course::where('teacher_id', $user->id)
                ->withCount(['students', 'lessons', 'assignments', 'quizzes'])
                ->latest()
                ->take(5)
                ->get();

            $recentAssignments = Assignment::whereHas('course', function ($query) use ($user) {
                $query->where('teacher_id', $user->id);
            })
            ->with(['course', 'submissions'])
            ->latest()
            ->take(5)
            ->get();

            $stats = [
                'total_courses' => Course::where('teacher_id', $user->id)->count(),
                'total_students' => Course::where('teacher_id', $user->id)->withCount('students')->get()->sum('students_count'),
                'total_assignments' => Assignment::whereHas('course', function ($query) use ($user) {
                    $query->where('teacher_id', $user->id);
                })->count(),
                'pending_submissions' => Assignment::whereHas('course', function ($query) use ($user) {
                    $query->where('teacher_id', $user->id);
                })->whereHas('submissions', function ($query) {
                    $query->whereNull('graded_at');
                })->count(),
            ];

            return Inertia::render('teacher-dashboard', [
                'courses' => $courses,
                'recentAssignments' => $recentAssignments,
                'stats' => $stats,
            ]);
        } else {
            // Student dashboard data
            $enrolledCourses = $user->enrolledCourses()
                ->withCount(['lessons', 'assignments', 'quizzes'])
                ->get();

            $upcomingAssignments = Assignment::whereHas('course.students', function ($query) use ($user) {
                $query->where('users.id', $user->id);
            })
            ->where('due_date', '>', now())
            ->with('course')
            ->orderBy('due_date')
            ->take(5)
            ->get();

            $recentGrades = $user->assignmentSubmissions()
                ->whereNotNull('graded_at')
                ->with(['assignment', 'assignment.course'])
                ->latest('graded_at')
                ->take(5)
                ->get();

            $stats = [
                'enrolled_courses' => $enrolledCourses->count(),
                'pending_assignments' => Assignment::whereHas('course.students', function ($query) use ($user) {
                    $query->where('users.id', $user->id);
                })
                ->where('due_date', '>', now())
                ->whereDoesntHave('submissions', function ($query) use ($user) {
                    $query->where('student_id', $user->id);
                })
                ->count(),
                'completed_assignments' => $user->assignmentSubmissions()->count(),
                'average_grade' => $user->assignmentSubmissions()->whereNotNull('points')->avg('points') ?? 0,
            ];

            return Inertia::render('student-dashboard', [
                'courses' => $enrolledCourses,
                'upcomingAssignments' => $upcomingAssignments,
                'recentGrades' => $recentGrades,
                'stats' => $stats,
            ]);
        }
    }
}