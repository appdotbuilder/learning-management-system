<?php

namespace Database\Factories;

use App\Models\Quiz;
use App\Models\QuizQuestion;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\QuizQuestion>
 */
class QuizQuestionFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\QuizQuestion>
     */
    protected $model = QuizQuestion::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = fake()->randomElement(['multiple_choice', 'true_false', 'short_answer']);
        
        $options = null;
        $correctAnswer = '';

        if ($type === 'multiple_choice') {
            $options = [
                'A' => fake()->sentence(3),
                'B' => fake()->sentence(3),
                'C' => fake()->sentence(3),
                'D' => fake()->sentence(3),
            ];
            $correctAnswer = fake()->randomElement(['A', 'B', 'C', 'D']);
        } elseif ($type === 'true_false') {
            $options = ['True', 'False'];
            $correctAnswer = fake()->randomElement(['True', 'False']);
        } else {
            $correctAnswer = fake()->sentence();
        }

        return [
            'quiz_id' => Quiz::factory(),
            'question' => fake()->sentence() . '?',
            'type' => $type,
            'options' => $options,
            'correct_answer' => $correctAnswer,
            'points' => fake()->numberBetween(1, 10),
            'order' => fake()->numberBetween(1, 20),
        ];
    }
}