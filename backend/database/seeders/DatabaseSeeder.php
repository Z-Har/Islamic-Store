<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@islamic.com',
            'password' => Hash::make('password'),
        ]);

        // Create Islamic categories
        $categories = [
            ['name' => 'Prayer Mats'],
            ['name' => 'Islamic Books'],
            ['name' => 'Prayer Beads (Tasbih)'],
            ['name' => 'Islamic Clothing'],
            ['name' => 'Attar/Oud'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }

        // Create sample products
        $prayerMats = Category::where('name', 'Prayer Mats')->first();
        $islamicBooks = Category::where('name', 'Islamic Books')->first();
        $tasbih = Category::where('name', 'Prayer Beads (Tasbih)')->first();

        Product::create([
            'name' => 'Premium Prayer Mat - Mecca Design',
            'description' => 'High quality prayer mat with beautiful Mecca design',
            'price' => 29.99,
            'stock' => 50,
            'category_id' => $prayerMats->id,
        ]);

        Product::create([
            'name' => 'Quran with Translation',
            'description' => 'Holy Quran with English translation',
            'price' => 19.99,
            'stock' => 30,
            'category_id' => $islamicBooks->id,
        ]);

        Product::create([
            'name' => '33 Bead Tasbih - Black',
            'description' => 'Traditional 33 bead prayer beads in black',
            'price' => 9.99,
            'stock' => 100,
            'category_id' => $tasbih->id,
        ]);
    }
}
