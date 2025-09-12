<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            // $table->unsignedBigInteger('ticket_category_id');
            $table->string('name');
            $table->string('ticket_code');
            $table->integer('price_per_pack');
            $table->integer('qty');
            // join ticket_category_id dengan id yang ada ticket_categories
            // jika data ticket_categories dihapus, maka data tickets yang terkait juga akan dihapus
            // $table->foreign('ticket_category_id')
            // ->references('id')
            // ->on('ticket_categories')
            // ->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
