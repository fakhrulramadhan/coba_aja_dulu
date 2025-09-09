<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Categories extends Model
{
    use HasFactory;
    //

    //utk mendefinisikan nama tabel (opsional), kadang nama model
    //nya berbeda dgn nama tabelnya
    protected $table = 'categories';

    // daftar field yg boleh diisi
    protected $fillable = [
        'name',
        'image'
    ];

    // tidak perlu mengisi nama kolom di dalam arraynya
    // protected $guarded = [];

    // append
    protected $appends = ['image_url'];

    //utk mendapatkan alamat url image yang lengkap
    public function getImageUrlAttribute() {
        return $this->image ? asset('storage/' . $this->image) : null; 
    }
}
