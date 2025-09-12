<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property int $user_id
 * @property int $transaction_id
 * @property string|null $review
 * @property int $location_id
 * @property int $rate_kebersihan
 * @property int $rate_keakuratan
 * @property int $rate_checkin
 * @property int $rate_komunikasi
 * @property int $rate_lokasi
 * @property int $rate_nilaiekonomis
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Locations $location
 * @property-read \App\Models\Transaction $transaction
 * @property-read \App\Models\User $user
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews query()
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereLocationId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereRateCheckin($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereRateKeakuratan($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereRateKebersihan($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereRateKomunikasi($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereRateLokasi($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereRateNilaiekonomis($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereReview($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereTransactionId($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder<static>|Reviews whereUserId($value)
 * @mixin \Eloquent
 */
class Reviews extends Model
{

    use HasFactory;

    // definisi nama tabel
    protected $table = 'reviews';
    //
    protected $fillable = [
        'user_id',
        'location_id',
        'transaction_id',
        // 'review', //comment dulu
        'rate_kebersihan',
        'rate_keakuratan',
        'rate_chekin',
        'rate_komunikasi',
        'rate_lokasi',
        'rate_nilaiekonomis'
    ];

    // utk siapa user yang review
    public function user() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function location() {
        return $this->belongsTo(Locations::class, 'location_id');
    }

    public function transaction() {
        return $this->belongsTo(Transaction::class, 'transaction_id');
    }
}
