<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;



class UserTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //create user, admin password
        $user = User::create([
            'name' => 'admin',
            'email' => 'admin@gmail.com',
            'phone' => '-',
            'password' => Hash::make('password')
        ]);

        // dapat semua permission
        $permissions = Permission::all();

        // dapatin role admin
        $role = Role::find(1);

        // assign (sinkronkan) semua permission ke role admin
        $role->syncPermissions($permissions);

        // assign role ke user
        $user->assignRole($role);
    }
}
