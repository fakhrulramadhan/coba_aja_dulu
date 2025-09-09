<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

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
        'region_id',
        'phone',
        'address',
        'latitude',
        'longitude'
    ];

    //tambahkan agar otomatis muncul saat diambil datanya
    protected $appends = ['image_urls'];

    // pisahkan berdasarkan "|", lalu ubah jadi url storage 
    //(karena jumlah image bisa lebih dari 1)
    public function getImageUrlIsAttribute() {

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
    public function category() {
        return $this->belongsTo(Categories::class, 'category_id');
    }
    
    // join ke table tiket (1 lokasi, banyak tiket)
    public function ticket() {
        // buat picot table ticket_category_id
        return $this->belongsToMany(Ticket::class, 'location_ticket', 'location_id', 'ticket_id')
            ->withPivot('ticket_category_id')
            ->withTimestamps();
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