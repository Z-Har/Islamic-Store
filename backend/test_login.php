<?php

// Test login functionality
require_once 'vendor/autoload.php';

use App\Models\User;
use Illuminate\Support\Facades\Hash;

// Bootstrap Laravel
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Testing login functionality...\n";

// Find the admin user
$user = User::where('email', 'admin@islamic.com')->first();

if ($user) {
    echo "Found user: " . $user->name . " (" . $user->email . ")\n";
    
    // Test password verification
    if (Hash::check('password', $user->password)) {
        echo "Password verification: PASSED\n";
        
        // Create token
        $token = $user->createToken('admin-token')->plainTextToken;
        echo "Token created: " . substr($token, 0, 20) . "...\n";
        
        echo "Login test: SUCCESS\n";
    } else {
        echo "Password verification: FAILED\n";
    }
} else {
    echo "Admin user not found!\n";
}

echo "\nTesting products...\n";
$products = \App\Models\Product::with('category')->get();
echo "Found " . $products->count() . " products:\n";
foreach ($products as $product) {
    echo "- " . $product->name . " (Category: " . $product->category->name . ") - $" . $product->price . "\n";
}
