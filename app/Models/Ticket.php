<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $ticket_category_id
 * @property string $name
 * @property string $ticket_code
 * @property int $price_per_pack
 * @property int $qty
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\TicketCategory $category
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Locations> $location
 * @property-read int|null $location_count
 * @property-read \App\Models\TicketCategory $ticketCategory
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket wherePricePerPack($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereQty($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereTicketCategoryId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereTicketCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Ticket whereUpdatedAt($value)
 * @mixin \Eloquent
 */
class Ticket extends Model
{
    use HasFactory;

    
    protected $table = 'tickets';
    //
    protected $fillable = [
        'ticket_code',
        'name',
        // 'ticket_category_id',  //apakah ini dipakai? comment dulu
        'price_per_pack',
        'qty'
    ];

    // comment dulu
    // public function category() {
    //     return $this->belongsTo(TicketCategory::class, 'ticket_category_id');
    // }

    // // join ke tabel locations melalui tabel pivot location_ticket
    public function location() {
        return $this->belongsToMany(Locations::class, 'location_tickets')
            ->withPivot('ticket_category_id')
            ->withTimestamps();
    }

    // // join ke tabel ticket_category
    // public function ticketCategory() {
    //     return $this->belongsTo(TicketCategory::class, 'ticket_category_id');
    // }
}
