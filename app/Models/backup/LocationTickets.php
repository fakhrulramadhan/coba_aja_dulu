<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * @property-read \App\Models\TicketCategory|null $category
 * @property-read \App\Models\Locations|null $location
 * @method static \Illuminate\Database\Eloquent\Builder<static>|LocationTickets newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|LocationTickets newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|LocationTickets query()
 * @mixin \Eloquent
 */
class LocationTickets extends Model
{
    //definisi nama tabel
    protected $table = 'location_tickets';

    protected $fillable = [
        'location_id',
        'ticket_id',
        // 'ticket_category_id'
    ];

    // join ke tabel locations
    public function location() {
        return $this->belongsTo(Locations::class);
    }

    public function ticket(){
        return $this-> belongsTo(Ticket::class);
    }

    // public function category() {
    //     return $this->belongsTo(TicketCategory::class, 'ticket_category_id');
    // }
}
