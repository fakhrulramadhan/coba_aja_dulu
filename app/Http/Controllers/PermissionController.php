<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Spatie\Permission\Models\Permission;


class PermissionController extends Controller
{

    // function utk mengatur hak akses (middleware)
    public static function middleware() 
    {
        return [
        new Middleware('permission:permissions index', only: ['index']),
        new Middleware('permission:permissions create', only:['create', 'store']),
        new Middleware('permission:permissions edit', only:['edit', 'update']),
        new Middleware('permission:permissions delete', only:['destroy'])
        ];
    }
    /**
     * Display a listing of the resource., karena butuh reuqest dari inputan
     */
    public function index(Request $request)
    {
        //pilih id dan name nya
        $permissions = Permission::select('id', 'name')
            ->when($request->search, fn($search) => $search->where('name', 'like', '%' . $request->search . '%'))
            ->latest()
            ->paginate(6) //setiap 6 data
            ->withQueryString();

            // hanya bisa akses fungsi index
        return inertia('Permissions/Index', ['permissions' => $permissions, 'filters' => $request->only(['search'])]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //render view
        return inertia('Permissions/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //validasi request, nama permissions nya harus beda
        $request->validate(['name' => 'required|min:3|max:255|unique:permissions']);

        // create new permission data
        Permission::create(['name' => $request->name]);

        // render view (route di web.php)
        return to_route('permissions.index');
    }

    /**
     * Display the specified resource.
     */
    public function show()
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Permission $permission)
    {
        //render view
        // dd('Edit method called with ID: ' . $permission->id);
        return inertia('Permissions/Edit', ['permission' => $permission]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Permission $permission)
    {
        //validasi (request) update
        $request->validate(['name' => 'required|min:3|max:255|unique:permissions.name,' .$permission->id]);

        // update permission data 
        $permission->update(['name' => $request->name]);

        // render view setelah update, harus name routenya menjadi permissions
        return to_route('permissions.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Permission $permission)
    {
        //delete permissions data
        $permission->delete();

        // render view, kembali back 1 halaman
        return back();
    }
}
