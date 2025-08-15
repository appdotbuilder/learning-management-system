<?php

namespace Database\Factories;

use App\Models\Course;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Course>
 */
class CourseFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\Course>
     */
    protected $model = Course::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subjects = [
            'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
            'History', 'English Literature', 'Psychology', 'Economics', 'Art',
            'Music', 'Philosophy', 'Sociology', 'Political Science', 'Engineering'
        ];

        $levels = ['Introduction to', 'Advanced', 'Intermediate', 'Basic', 'Applied'];
        $subject = fake()->randomElement($subjects);
        $level = fake()->randomElement($levels);

        return [
            'name' => "$level $subject",
            'description' => fake()->paragraphs(3, true),
            'code' => fake()->unique()->regexify('[A-Z]{2,3}[0-9]{3}'),
            'teacher_id' => User::factory()->teacher(),
            'status' => fake()->randomElement(['active', 'inactive']),
        ];
    }
}