<?php

require_once 'vendor/autoload.php';

use Illuminate\Http\Request;

// Test basic functionality
echo "Testing API...\n";

// Test database connection
try {
    $users = \App\Models\User::count();
    echo "Users in database: $users\n";
} catch (Exception $e) {
    echo "Database error: " . $e->getMessage() . "\n";
}

// Test categories
try {
    $categories = \App\Models\Category::count();
    echo "Categories in database: $categories\n";
} catch (Exception $e) {
    echo "Categories error: " . $e->getMessage() . "\n";
}

// Test products
try {
    $products = \App\Models\Product::with('category')->count();
    echo "Products in database: $products\n";
} catch (Exception $e) {
    echo "Products error: " . $e->getMessage() . "\n";
}

echo "API test completed.\n";
