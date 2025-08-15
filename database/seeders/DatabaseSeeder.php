<?php

namespace Database\Seeders;

use App\Models\Assignment;
use App\Models\Course;
use App\Models\CourseEnrollment;
use App\Models\Lesson;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create demo teacher
        $teacher = User::factory()->teacher()->create([
            'name' => 'Dr. Sarah Johnson',
            'email' => 'teacher@example.com',
        ]);

        // Create demo students
        $students = User::factory()->student()->count(15)->create();
        
        // Add a specific demo student
        $demoStudent = User::factory()->student()->create([
            'name' => 'John Doe',
            'email' => 'student@example.com',
        ]);
        $students->push($demoStudent);

        // Create courses
        $courses = Course::factory()->count(5)->create([
            'teacher_id' => $teacher->id,
        ]);

        foreach ($courses as $course) {
            // Create lessons for each course
            Lesson::factory()->count(random_int(3, 8))->create([
                'course_id' => $course->id,
            ]);

            // Create assignments for each course
            Assignment::factory()->count(random_int(2, 5))->create([
                'course_id' => $course->id,
            ]);

            // Enroll random students in each course
            $enrolledStudents = $students->random(random_int(3, 8));
            foreach ($enrolledStudents as $student) {
                CourseEnrollment::create([
                    'course_id' => $course->id,
                    'student_id' => $student->id,
                    'enrolled_at' => fake()->dateTimeBetween('-2 months', 'now'),
                ]);
            }
        }

        // Create additional teachers
        User::factory()->teacher()->count(3)->create();

        // Create additional students
        User::factory()->student()->count(10)->create();
    }
}