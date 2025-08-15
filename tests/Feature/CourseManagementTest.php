<?php

use App\Models\Assignment;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('teachers can view their courses', function () {
    $teacher = User::factory()->teacher()->create();
    Course::factory()->count(3)->create(['teacher_id' => $teacher->id]);

    $response = $this->actingAs($teacher)->get('/courses');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page
        ->component('courses/index')
        ->has('courses.data', 3)
    );
});

test('students can view enrolled courses', function () {
    $student = User::factory()->student()->create();
    $teacher = User::factory()->teacher()->create();
    $courses = Course::factory()->count(2)->create(['teacher_id' => $teacher->id]);
    
    // Enroll in both courses
    foreach ($courses as $course) {
        $student->enrolledCourses()->attach($course->id, ['enrolled_at' => now()]);
    }

    $response = $this->actingAs($student)->get('/courses');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page
        ->component('courses/index')
        ->has('courses.data', 2)
    );
});

test('course creation requires valid data', function () {
    $teacher = User::factory()->teacher()->create();

    $response = $this->actingAs($teacher)
        ->post('/courses', []);

    $response->assertSessionHasErrors(['name', 'description', 'code']);
});

test('course code must be unique', function () {
    $teacher = User::factory()->teacher()->create();
    Course::factory()->create(['code' => 'CS101']);

    $response = $this->actingAs($teacher)
        ->post('/courses', [
            'name' => 'Computer Science',
            'description' => 'Introduction to CS',
            'code' => 'CS101',
            'status' => 'active',
        ]);

    $response->assertSessionHasErrors(['code']);
});

test('course details display correctly', function () {
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);
    
    // Add some content
    Lesson::factory()->count(3)->create(['course_id' => $course->id, 'status' => 'published']);
    Assignment::factory()->count(2)->create(['course_id' => $course->id, 'status' => 'published']);

    $response = $this->actingAs($teacher)->get("/courses/{$course->id}");

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => $page
        ->component('courses/show')
        ->has('course.lessons', 3)
        ->has('course.assignments', 2)
    );
});

test('only course teacher can edit course', function () {
    $teacher = User::factory()->teacher()->create();
    $otherTeacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);

    // Course teacher can edit
    $response = $this->actingAs($teacher)->get("/courses/{$course->id}/edit");
    $response->assertStatus(200);

    // Other teacher cannot edit
    $response = $this->actingAs($otherTeacher)->get("/courses/{$course->id}/edit");
    $response->assertStatus(403);
});

test('course update works correctly', function () {
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);

    $response = $this->actingAs($teacher)
        ->put("/courses/{$course->id}", [
            'name' => 'Updated Course Name',
            'description' => 'Updated description',
            'code' => $course->code,
            'status' => 'inactive',
        ]);

    $response->assertRedirect("/courses/{$course->id}");
    $this->assertDatabaseHas('courses', [
        'id' => $course->id,
        'name' => 'Updated Course Name',
        'status' => 'inactive',
    ]);
});

test('course deletion works', function () {
    $teacher = User::factory()->teacher()->create();
    $course = Course::factory()->create(['teacher_id' => $teacher->id]);

    $response = $this->actingAs($teacher)->delete("/courses/{$course->id}");

    $response->assertRedirect('/courses');
    $this->assertDatabaseMissing('courses', ['id' => $course->id]);
});