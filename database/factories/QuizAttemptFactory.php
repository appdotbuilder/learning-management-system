<?php

namespace Database\Factories;

use App\Models\Quiz;
use App\Models\QuizAttempt;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\QuizAttempt>
 */
class QuizAttemptFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\QuizAttempt>
     */
    protected $model = QuizAttempt::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $startedAt = fake()->dateTimeBetween('-1 month', 'now');
        $isCompleted = fake()->boolean(80);
        
        return [
            'quiz_id' => Quiz::factory(),
            'student_id' => User::factory()->student(),
            'answers' => [
                '1' => 'A',
                '2' => 'True',
                '3' => 'Sample answer',
            ],
            'score' => fake()->numberBetween(0, 100),
            'started_at' => $startedAt,
            'completed_at' => $isCompleted ? fake()->dateTimeBetween($startedAt, 'now') : null,
        ];
    }
}