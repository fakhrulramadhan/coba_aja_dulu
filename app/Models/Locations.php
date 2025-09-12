<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $title
 * @property string $image
 * @property string $description
 * @property string $officehours
 * @property string $phone
 * @property string $address
 * @property string $latitude
 * @property string $longitude
 * @property int $category_id
 * @property int|null $region_id
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Categories $category
 * @property-read mixed $image_url_is
 * @property-read \App\Models\Region|null $region
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Reviews> $reviews
 * @property-read int|null $reviews_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Ticket> $ticket
 * @property-read int|null $ticket_count
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereAddress($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereCategoryId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereImage($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereLatitude($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereLongitude($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereOfficehours($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations wherePhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereRegionId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereTitle($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Locations whereUpdatedAt($value)
 * @mixin \Eloquent
 */
class Locations extends Model
{
    use HasFactory;

    protected $table = 'locations';
    //kolom yang boleh diisi
    protected $fillable = [
        'image',
        'title',
        'description',
        'officehours',
        'category_id',
        'ticket_id', //ternyata belum dipasang
        // 'region_id', //comment dulu
        'phone',
        'address',
        'latitude',
        'longitude'
    ];

    //tambahkan agar otomatis muncul saat diambil datanya
    protected $appends = ['image_urls'];

    // pisahkan berdasarkan "|", lalu ubah jadi url storage 
    //(karena jumlah image bisa lebih dari 1)
    // ternyata salah di nama function nya, kalau fieldnya image_urls maka namanya getimageurlsat..
    public function getImageUrlsAttribute() {

        // jika image kosong, return array kosong
        if (!$this->image) {
            # code...
            return [];
        }

        // pisahkan berdasarkan "|", lalu ubah jadi url storage 
        //(karena jumlah image bisa lebih dari 1) image1.png|image2.png
        // image1.png 
        //image2.png
        return array_map(function ($image) {
            return asset('storage/' . $image);
        }, explode('|', $this->image));

    }
    
    // field category_id (tabel locations) adalah foreign key ke id di tabel categories
    // public function category() {
    //     return $this->belongsTo(Categories::class, 'category_id');
    // }
    
    // join ke table tiket (1 lokasi, banyak tiket)
    // public function ticket() {
    //     // buat picot table ticket_category_id
    //     return $this->belongsToMany(Ticket::class, 'location_tickets', 'location_id', 'ticket_id')
    //         // ->withPivot('ticket_category_id')
    //         ->withTimestamps();
    // }

    // Locations.php - relationship category
public function category() {
    return $this->belongsTo(Categories::class, 'category_id');
}

// Locations.php - relationship ticket (berdasarkan migration)
public function ticket() {
    return $this->belongsTo(Ticket::class, 'ticket_id');
}

    // join ke tabel review, 1 lokasi banyak review based location_id
    public function reviews() {
        return $this->hasMany(Reviews::class, 'location_id');
    }

    // tiket dikelompkkan berdasarkan kategori
    public function getTicketGroupsByCategory() {

        // this tickets (dari nama tabel tickets)
        return $this->tickets->groupBy(function ($ticket) {
            return $ticket->pivot->ticket_category_id;
        });
    }

    public function region() {
        return $this->belongsTo(Region::class);
    }
}