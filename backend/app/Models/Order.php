<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_name',
        'phone',
        'address',
        'total_price',
        'status'
    ];

    protected $casts = [
        'total_price' => 'decimal:2',
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];

    // Status constants
    const STATUS_PENDING = 'pending';
    const STATUS_ACCEPTED = 'accepted';
    const STATUS_DECLINED = 'declined';
    const STATUS_COMPLETED = 'completed';

    public function getStatusLabel()
    {
        return [
            self::STATUS_PENDING => 'Pending',
            self::STATUS_ACCEPTED => 'Accepted',
            self::STATUS_DECLINED => 'Declined',
            self::STATUS_COMPLETED => 'Completed'
        ][$this->status] ?? 'Unknown';
    }

    public function getStatusColor()
    {
        return [
            self::STATUS_PENDING => '#ff9800',
            self::STATUS_ACCEPTED => '#4caf50',
            self::STATUS_DECLINED => '#f44336',
            self::STATUS_COMPLETED => '#2196f3'
        ][$this->status] ?? '#666';
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
}
