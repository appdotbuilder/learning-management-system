<?php

namespace Database\Factories;

use App\Models\Assignment;
use App\Models\AssignmentSubmission;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\AssignmentSubmission>
 */
class AssignmentSubmissionFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\AssignmentSubmission>
     */
    protected $model = AssignmentSubmission::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $submittedAt = fake()->dateTimeBetween('-2 months', 'now');
        $isGraded = fake()->boolean(70);

        return [
            'assignment_id' => Assignment::factory(),
            'student_id' => User::factory()->student(),
            'content' => fake()->paragraphs(2, true),
            'file_path' => fake()->boolean(30) ? fake()->filePath() : null,
            'submitted_at' => $submittedAt,
            'points' => $isGraded ? fake()->numberBetween(0, 100) : null,
            'feedback' => $isGraded ? fake()->paragraph() : null,
            'graded_at' => $isGraded ? fake()->dateTimeBetween($submittedAt, 'now') : null,
        ];
    }
}