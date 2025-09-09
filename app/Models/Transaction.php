<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    // definisi nama tabel
    protected $table = 'transactions';
    //definisi field yang boleh diisi
    protected $fillable = [
        'code',
        'external_id',
        'checkout_link',
        'payment_method',
        'user_id',
        'ticket_id', 
        'price_per_pack',
        'location_id',
        'validation_token',
        'qty',
        'ppn',
        'total'
    ];

    // join ke tabel user
    public function user() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function ticket() {
        return $this->belongsTo(Ticket::class, 'ticket_id');
    }

    public function location() {
        return $this->belongsTo(Locations::class, 'location_id');
    }
}
