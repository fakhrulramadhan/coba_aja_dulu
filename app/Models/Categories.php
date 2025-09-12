<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string $image
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read mixed $image_url
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories whereImage($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Categories whereUpdatedAt($value)
 * @mixin \Eloquent
 */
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
