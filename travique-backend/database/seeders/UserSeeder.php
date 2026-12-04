<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin Travique',
                'username' => 'admintravique',
                'email' => 'admin@travique.com',
                'role' => 'admin',
                'password' => Hash::make('password123'),
            ],
            [
                'name' => 'Budi Santoso',
                'username' => 'budisantoso',
                'email' => 'budi@gmail.com',
                'role' => 'user',
                'password' => Hash::make('password123'),
            ],
            [
                'name' => 'Juan Karim',
                'username' => 'juankarim',
                'email' => 'juan@gmail.com',
                'role' => 'user',
                'password' => Hash::make('password123'),
            ],
        ];

        foreach ($users as $user) {
            User::create($user);
        }
    }
}
