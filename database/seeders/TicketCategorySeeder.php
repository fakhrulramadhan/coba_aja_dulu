<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\TicketCategory;

class TicketCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Regular'],
            ['name' => 'VIP'], 
            ['name' => 'Premium'],
            ['name' => 'Economy'],
        ];

        foreach ($categories as $category) {
            TicketCategory::create($category);
        }
    }
}