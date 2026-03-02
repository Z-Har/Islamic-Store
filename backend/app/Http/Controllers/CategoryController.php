<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;


class CategoryController extends Controller
{

public function index(){ return Category::all(); }

    public function store(Request $request){
        $request->validate(['name'=>'required']);
        return Category::create($request->all());
    }

    public function update(Request $request, $id){
        $request->validate(['name'=>'required']);
        $category = Category::findOrFail($id);
        $category->update($request->all());
        return response()->json($category);
    }

    public function destroy($id){
        try {
            $category = Category::findOrFail($id);
            $categoryName = $category->name;
            
            // Check if category has products
            $productCount = \App\Models\Product::where('category_id', $id)->count();
            if ($productCount > 0) {
                return response()->json([
                    'message' => "Cannot delete category '$categoryName' because it has $productCount associated products. Please delete or reassign these products first.",
                    'product_count' => $productCount,
                    'category_name' => $categoryName
                ], 400);
            }
            
            $category->delete();
            return response()->json([
                'message' => "Category '$categoryName' deleted successfully"
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error deleting category',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

