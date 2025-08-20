<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Complaint>
 */
class ComplaintFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'category' => $this->faker->randomElement(['plumbing', 'listrik', 'kebersihan', 'keamanan']),
            'description' => $this->faker->sentence(10),
            'unit_location' => 'Tower ' . $this->faker->randomElement(['A', 'B', 'C', 'D']) . ' - Unit ' . $this->faker->numberBetween(101, 250),
            'photo_url' => $this->faker->optional()->imageUrl(640, 480, 'complaint'),
            'status' => $this->faker->randomElement(['open', 'closed']),
        ];
    }
}
