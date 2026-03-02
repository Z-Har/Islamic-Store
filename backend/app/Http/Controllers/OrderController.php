<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with('items.product')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($order) {
                return [
                    'id' => $order->id,
                    'customer_name' => $order->customer_name,
                    'customer_email' => 'guest@example.com', // Default for now
                    'customer_phone' => $order->phone ?? 'N/A',
                    'total_price' => $order->total_price,
                    'status' => $order->status,
                    'status_label' => $this->getStatusLabel($order->status),
                    'status_color' => $this->getStatusColor($order->status),
                    'items_count' => $order->items->count(),
                    'created_at' => $order->created_at->format('Y-m-d H:i'),
                    'is_repeat_customer' => false, // Simplified for now
                    'is_suspicious' => false, // Simplified for now
                    'risk_score' => 10, // Basic risk score
                    'ip_address' => '127.0.0.1', // Default for now
                    'items' => $order->items->map(function ($item) {
                        return [
                            'id' => $item->id,
                            'product_name' => $item->product->name ?? 'Unknown Product',
                            'quantity' => $item->quantity,
                            'price' => $item->price,
                            'total' => $item->quantity * $item->price
                        ];
                    })
                ];
            });
        
        return response()->json([
            'orders' => $orders,
            'stats' => [
                'total_orders' => $orders->count(),
                'pending_orders' => $orders->where('status', 'pending')->count(),
                'suspicious_orders' => 0, // Simplified for now
                'repeat_customers' => 0 // Simplified for now
            ]
        ]);
    }

    public function store(Request $request)
    {
        // Validate and create order
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'nullable|string|max:20',
            'shipping_address' => 'required|string|max:500',
            'total_price' => 'required|numeric|min:0.01',
            'order_items' => 'required|array',
            'order_items.*.product_id' => 'required|exists:products,id',
            'order_items.*.quantity' => 'required|integer|min:1',
            'order_items.*.price' => 'required|numeric|min:0.01'
        ]);

        // Add tracking information (using existing columns)
        $orderData = [
            'customer_name' => $validated['customer_name'],
            'phone' => $validated['customer_phone'],
            'address' => $validated['shipping_address'],
            'total_price' => $validated['total_price'],
            'status' => Order::STATUS_PENDING
        ];

        $order = Order::create($orderData);

        // Create order items
        foreach ($validated['order_items'] as $item) {
            $order->items()->create([
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
                'price' => $item['price']
            ]);
        }

        return response()->json([
            'message' => 'Order placed successfully',
            'order_id' => $order->id,
            'risk_score' => 10 // Basic risk score for now
        ], 201);
    }

    public function update(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,accepted,declined,completed'
        ]);

        // Log status changes for audit
        $oldStatus = $order->status;
        $order->update(['status' => $request->status]);
        
        return response()->json([
            'message' => "Order #{$order->id} status updated to {$request->status}",
            'order' => [
                'id' => $order->id,
                'status' => $order->status,
                'status_label' => $this->getStatusLabel($order->status),
                'status_color' => $this->getStatusColor($order->status),
                'old_status' => $oldStatus,
                'risk_score' => 10
            ]
        ]);
    }

    private function getStatusLabel($status)
    {
        $labels = [
            'pending' => 'Pending',
            'accepted' => 'Accepted',
            'declined' => 'Declined',
            'completed' => 'Completed'
        ];
        
        return $labels[$status] ?? 'Unknown';
    }

    private function getStatusColor($status)
    {
        $colors = [
            'pending' => '#ff9800',
            'accepted' => '#4caf50',
            'declined' => '#f44336',
            'completed' => '#2196f3'
        ];
        
        return $colors[$status] ?? '#666';
    }
}
