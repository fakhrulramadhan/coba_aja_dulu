<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use App\Models\Ticket;
use App\Models\TicketCategory;

// agar function middlewarenya kebaca, pakai hasMuddleware
class TicketController extends Controller implements HasMiddleware
{

    public static function middleware()
    {
        return [
            new Middleware("permission:tickets index", only: ["index"]),
            new Middleware("permission:tickets create", only:["create", "store"]),
            new Middleware("permission:tickets edit", only:["edit", "update"]),
            new Middleware("permission:tickets delete", only:["destroy"])
        ];
    }
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // request untuk pencarian
        $tickets = Ticket::select("id", "ticket_code", "name", "price_per_pack", "qty")
            ->when($request->search, fn($query) => $query->where("ticket_code", "like", "%".$request->search."%"))
            ->latest()
            ->paginate()
            ->withQueryString();

        // konversi path gambar ke url agar bisa ditampilkan di tabel
        foreach ($tickets as $ticket) {
            $ticket->image_url = $ticket->image ? asset("storage/".$ticket->image) : null;
        }

        // render view inertia
        return inertia("Tickets/Index", [
            "tickets" => $tickets,
            "filters" => $request->only(["search"])
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // TAMBAHKAN: Kirim data categories ke form
        // $categories = TicketCategory::all();

          // Jika tidak ada kategori, redirect dengan pesan error
        // if ($categories->isEmpty()) {
        //     return back()->with("error", "Harap buat kategori tiket terlebih dahulu!");
        // }

        //
        // return inertia("Tickets/Create", [
        //     "categories" => $categories
        // ]);

          return inertia("Tickets/Create");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // validasi request
        $request->validate([
            //  "ticket_category_id" => "required|exists:ticket_categories,id",
            "name" => "required|in:Regular,VIP",
            "price_per_pack" => "required|integer|min:0",
            "qty" => "required|integer|min:1"
        ]);

        // Ticket::create([
        //    "ticket_category_id" => $request->ticket_category_id, 
        //     "name" => $request->name,
        //     "ticket_code" => "T".mt_rand(1000, 9999), //T0123
        //     "name" => $request->name,
        //     "price_per_pack" => $request->price_per_pack,
        //     "qty" => $request->qty
        // ]);

        // return to_route("tickets.index")->with("success", "Ticket berhasil ditambahkan");

         try {
            Ticket::create([
                "ticket_code" => "T".mt_rand(1000, 9999),
                "ticket_category_id" => $request->ticket_category_id,
                "name" => $request->name,
                "price_per_pack" => $request->price_per_pack,
                "qty" => $request->qty
            ]);

            return to_route("tickets.index")->with("success", "Ticket berhasil ditambahkan");
            
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Gagal menyimpan tiket: ' . $e->getMessage()]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Ticket $ticket)
    {
        //
         // TAMBAHKAN: Kirim data categories ke form edit juga
        $categories = TicketCategory::all();

        return inertia("Tickets/Edit", [
            "ticket" => $ticket,
            "categories" => $categories
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Ticket $ticket)
    {
        //validasi requests
        $request->validate([
            // "ticket_category_id" => "required|exists:ticket_categories,id",
            "name" => "required|in:Regular,VIP",
            "price_per_pack" => "required|integer|min:0",
            "qty" => "required|integer|min:1"
        ]);

        $ticket->update([
            "name" => $request->name,
            "price_per_pack" => $request->price_per_pack,
            "qty" => $request->qty
        ]);

        return to_route("tickets.index")->with("success", "Ticket berhasil diperbaharui");

        
        // try {
        //     $ticket->update([
        //         // "ticket_category_id" => $request->ticket_category_id,
        //         "name" => $request->name,
        //         "price_per_pack" => $request->price_per_pack,
        //         "qty" => $request->qty
        //     ]);

        //     return to_route("tickets.index")->with("success", "Ticket berhasil diperbaharui");
            
        // } catch (\Exception $e) {
        //     return back()->withErrors(['error' => 'Gagal mengupdate tiket: ' . $e->getMessage()]);
        // }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ticket $ticket)
    {
        //
        $ticket->delete();
        return back()->with("success", "ticket berhasil dihapus");
    }
}
