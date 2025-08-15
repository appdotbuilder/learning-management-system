<?php

use App\Models\Course;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('unauthenticated users see welcome page', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page->component('welcome'));
});

test('teachers can create courses', function () {
    $teacher = User::factory()->teacher()->create();

    $response = $this->actingAs($teacher)
        ->post('/courses', [
            'name' => 'Introduction to Laravel',
            'description' => 'Learn the basics of Laravel framework',
            'code' => 'LAR101',
            'status' => 'active',
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('courses', [
        'name' => 'Introduction to Laravel',
        'code' => 'LAR101',
        'teacher_id' => $teacher->id,
    ]);
});

test('students cannot create courses', function () {
    $student = User::factory()->student()->create();

    $response = $this->actingAs($student)
        ->post('/courses', [
            'name' => 'Introduction to Laravel',
            'description' => 'Learn the basics of Laravel framework',
            'code' => 'LAR101',
            'status' => 'active',
        ]);

    $response->assertStatus(403);
});

test('teacher dashboard shows correct data', function () {
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);

    $response = $this->actingAs($teacher)->get('/');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page
        ->component('teacher-dashboard')
        ->has('courses')
        ->has('stats')
    );
});

test('student dashboard shows correct data', function () {
    $student = User::factory()->student()->create();
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);
    
    // Enroll student in course
    $student->enrolledCourses()->attach($course->id, ['enrolled_at' => now()]);

    $response = $this->actingAs($student)->get('/');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page
        ->component('student-dashboard')
        ->has('courses')
        ->has('stats')
    );
});

test('students can enroll in courses', function () {
    $student = User::factory()->student()->create();
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);

    $response = $this->actingAs($student)
        ->post("/courses/{$course->id}/enrollments");

    $response->assertRedirect();
    expect($student->enrolledCourses()->where('course_id', $course->id)->exists())->toBeTrue();
});

test('teachers cannot enroll in courses', function () {
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);

    $response = $this->actingAs($teacher)
        ->post("/courses/{$course->id}/enrollments");

    $response->assertStatus(403);
});

test('course access permissions work correctly', function () {
    $teacher = User::factory()->teacher()->create();
    $student = User::factory()->student()->create();
    $otherStudent = User::factory()->student()->create();
    
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);
    $student->enrolledCourses()->attach($course->id, ['enrolled_at' => now()]);

    // Teacher can access their own course
    $response = $this->actingAs($teacher)->get("/courses/{$course->id}");
    $response->assertStatus(200);

    // Enrolled student can access course
    $response = $this->actingAs($student)->get("/courses/{$course->id}");
    $response->assertStatus(200);

    // Non-enrolled student cannot access course
    $response = $this->actingAs($otherStudent)->get("/courses/{$course->id}");
    $response->assertStatus(403);
});