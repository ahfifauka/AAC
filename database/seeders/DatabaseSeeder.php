<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $name = env('USER_NAME');
        $email = env('USER_EMAIL');
        $pasword = Hash::make(env('USER_PASSWORD'));

        User::create([
            'name' => $name,
            'email' => $email,
            'password' => $pasword
        ]);
    }
}
