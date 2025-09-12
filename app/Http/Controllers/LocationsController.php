<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Categories;
use App\Models\Locations;
use App\Models\Ticket;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Storage;

class LocationsController extends Controller implements HasMiddleware
{

      public static function middleware()
    {
        return [
            new Middleware("permission:locations index", only: ["index"]),
            new Middleware("permission:locations create", only:["create", "store"]),
            new Middleware("permission:locations edit", only:["edit", "update"]),
            new Middleware("permission:locations delete", only:["destroy"])
        ];
    }
    
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $locations = Locations::with(["category", "ticket"])
                    ->when($request->search, fn($query) => $query->where("title", "like", "%".$request->search."%"))
                    ->orderBy("title", "ASC")
                    ->paginate(5);

        return inertia("Locations/Index", [
            "locations" => $locations,
            "filters" => $request->only(["search"]) //hanya ambil searchnya aja
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //substring index (ticket_code, "T", -1)
        // fungsi ini memecah string berdasarkan delimiter "T"
        // -1 artinya ambil bagian setelah T yang terakhir

        // contoh, jika tiket kode = "T00123", maka hasilnya 00123
        //  jika tiket kode = "abcT456", maka hasilnya 456

        $categories = Categories::orderBy("name", "ASC")->get(); //asc maju
        $tickets = Ticket::orderByRaw('CAST(SUBSTRING_INDEX(ticket_code, "T", -1) AS UNSIGNED) ASC')->get();

        return inertia("Locations/Create", [
            "categories" => $categories,
            "tickets" => $tickets
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $request->validate([
            "title" => "required|string",
            "image" => "required|array",
            "image.*" => "image|mimes:jpg,jpeg,png",
            "description" => "required|string",
            "officehours" => "required|string",
            "category_id" => "required|exists:categories,id",
            "ticket_id" => "required|exists:tickets,id",
            "phone" => "required|string",
            "address" => "required|string",
            "latitude" => "required|numeric",
            "longitude" => "required|numeric"
        ]);

        $imagePaths = []; //image1.png

        // upload semua gambar
        foreach ($request->file("image") as $imageFile) {
            # code...
            $path = $imageFile->store("image", "public");
            $imagePaths[] = $path;
        }

        // simpan ke database
        Locations::create([
            "title" => $request->title,
            "description" => $request->description,
            "officehours" => $request->officehours,
            "category_id" => $request->category_id,
            "ticket_id" => $request->ticket_id,
            "phone" => $request->phone,
            "address" => $request->address,
            "latitude" => $request->latitude,
            "longitude" => $request->longitude,
            "image" => implode("|", $imagePaths) //index 0 image1.png|index 1 image2.jpg
        ]);

        return to_route("locations.index");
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
    public function edit(Locations $location)
    {
        //
        $categories = Categories::orderBy("name", "ASC")->get();
        $tickets = Ticket::orderByRaw('CAST(SUBSTRING_INDEX(ticket_code, "T", -1) AS UNSIGNED) ASC')->get();

        return inertia("Location/Edit", [
            "location" => $location,
            "categories" => $categories,
            "tickets" => $tickets
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Locations $location)
    {
        //
           $request->validate([
            "title" => "required|string",
            "image" => "required|array", //wajib upload ulang gambar
            "image.*" => "image|mimes:jpg,jpeg,png",
            "description" => "required|string",
            "officehours" => "required|string",
            "category_id" => "required|exists:categories,id",
            "ticket_id" => "required|exists:tickets,id",
            "phone" => "required|string",
            "address" => "required|string",
            "latitude" => "required|numeric",
            "longitude" => "required|numeric"
        ]);

        // hapus semua gambar lama
        if ($location->image) {
            # code...
            $oldImages = explode("|", $location->image); //image1.png|image2.png

            foreach ($oldImages as $oldImage) {
                if (Storage::disk("public")->exists($oldImage)) {
                   Storage::disk("public")->delete($oldImage);
                }
            }
        }
        
        // upload gambar baru
        $newImagePaths = [];
        foreach ($request->file("image") as $imageFile) {
            # code...
            $path = $imageFile->store("image", "public");
            $newImagePaths[] = $path;
        }

        // update database dengan gamabr baru
       $location->update([
            "title" => $request->title,
            "description" => $request->description,
            "officehours" => $request->officehours,
            "category_id" => $request->category_id,
            "ticket_id" => $request->ticket_id,
            "phone" => $request->phone,
            "address" => $request->address,
            "latitude" => $request->latitude,
            "longitude" => $request->longitude,
            "image" => implode("|", $newImagePaths)
        ]);

        // setelah update, arahin ke locations index
        return to_route("locations.index");
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Locations $location)
    {
        //hapus semua gambar
        if ($location->image) {
            # code...
            $images = explode("|", $location->image);
            // jadi seperti ini
            // image1.png
            // image2.png
            // image3.png
            foreach ($images as $image) {
                # code...
                if (Storage::disk("public")->exists($image)) {
                    # code...
                    Storage::disk("public")->delete($image);
                }
            }

            // hapus data
            $location->delete();

            return back();
        }
    }
}
