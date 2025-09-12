<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $code
 * @property string $external_id
 * @property string|null $validation_token
 * @property string $checkout_link
 * @property string|null $payment_method
 * @property string|null $payment_status
 * @property int $user_id
 * @property int $ticket_id
 * @property int $location_id
 * @property int $price_per_pack
 * @property int $ppn
 * @property int $total
 * @property int $qty
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Locations $location
 * @property-read \App\Models\Ticket $ticket
 * @property-read \App\Models\User $user
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereCheckoutLink($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereExternalId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereLocationId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePaymentMethod($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePaymentStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePpn($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction wherePricePerPack($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereQty($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereTicketId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereTotal($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereUserId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Transaction whereValidationToken($value)
 * @mixin \Eloquent
 */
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
        'payment_status', //tambahin ini
        'user_id',
        'ticket_id', 
        'price_per_pack',
        // 'location_id',
        // 'validation_token', //comment dulu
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
