<?php

namespace Database\Factories;

use App\Models\Course;
use App\Models\Quiz;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Quiz>
 */
class QuizFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\Quiz>
     */
    protected $model = Quiz::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(4),
            'description' => fake()->paragraph(),
            'course_id' => Course::factory(),
            'time_limit' => fake()->randomElement([null, 30, 60, 90, 120]),
            'max_points' => fake()->randomElement([50, 75, 100, 150]),
            'shuffle_questions' => fake()->boolean(),
            'status' => fake()->randomElement(['published', 'draft']),
        ];
    }
}