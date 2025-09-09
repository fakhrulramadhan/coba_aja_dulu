<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;

class TestPermissionsCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:permissions {user_id?}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test user permissions';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $userId = $this->argument('user_id') ?? 1;
        
        $user = User::find($userId);
        
        if (!$user) {
            $this->error("User with ID {$userId} not found");
            return;
        }
        
        $this->info("Testing permissions for user: {$user->name} ({$user->email})");
        $this->info("User ID: {$user->id}");
        
        // Test roles
        $this->info("\n=== ROLES ===");
        $roles = $user->getRoleNames();
        foreach($roles as $role) {
            $this->info("- {$role}");
        }
        
        // Test permissions
        $this->info("\n=== PERMISSIONS ===");
        $permissions = $user->getAllPermissions();
        foreach($permissions as $permission) {
            $this->info("- {$permission->name}");
        }
        
        // Test specific permission
        $this->info("\n=== SPECIFIC TESTS ===");
        $testPermissions = ['permissions edit', 'permissions create', 'permissions delete', 'permissions index'];
        
        foreach($testPermissions as $perm) {
            $hasPermission = $user->can($perm);
            $status = $hasPermission ? 'YES' : 'NO';
            $this->info("Can {$perm}: {$status}");
        }
    }
}