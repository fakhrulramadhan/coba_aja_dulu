<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;


class RoleController extends Controller implements HasMiddleware
{
    /**
     * Display a listing of the resource.
     */

       // function utk mengatur hak akses (middleware)
    public static function middleware() 
    {
        return [
        new Middleware('permission:roles index', only: ['index']),
        new Middleware('permission:roles create', only:['create', 'store']),
        new Middleware('permission:roles edit', only:['edit', 'update']),
        new Middleware('permission:roles delete', only:['destroy'])
        ];
    }


    public function index(Request $request)
    {
        //orm eloquent(get permissions)
        $roles = Role::select('id', 'name') //select id, name from role
            ->with('permissions:id,name') //select id, name from permissions
            ->when($request->search, fn($search) => $search->where('name', 'like', '%'.$request->search.'%')) //like search order by id DESC limit 6
            ->latest()
            ->paginate(6);

        // return $permissions
        
        // render view
        return inertia("Roles/Index", ['roles' => $roles, 'filters' => $request->only(['search'])]);
    }

    /**
     * Show the form for creating a new resources.
     */
    public function create()
    {
        //ambil data dari tabel permission
        $data = Permission::orderBy('name')->pluck('name', 'id');
        $collection = collect($data);

        $permissions = $collection->groupBy(function($item, $key){
            // memecah (dipecah) antara spasi string menjadi array kata - kata
            $words = explode(' ', $item);

            // mengambil kata pertama (index ke 0), sebelum spasi yang ada di permissions table seeder
            return $words[0];
        });

         // return $permissions
        //  render view
        return inertia('Roles/Create', ['permissions' => $permissions]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //validasi request
        $request->validate([
            'name' => 'required|min:3|max:255|unique:roles',
            'selectedPermissions' => 'required|array|min:1'
        ]);

        // create new role data
        $role = Role::create(['name' => $request->name]);

        // kasih permissions ke role
        $role->givePermissionTo($request->selectedPermissions);

        // render view setelah simpan data
        return to_route('roles.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
       
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Role $role)
    {
        //
         // get permissions
        $data = Permission::orderBy('name')->pluck('name', 'id');
        $collection = collect($data);
        // permissions nya dipecah kayak tadi
        $permissions = $collection->groupBy(function ($item, $key){

            // memecah string menjadi array kata kata
            $words = explode(' ', $item);

            // mengambil data pertama
            return $words[0];
        });

        // load permission
        $role->load('permissions');

        // render view, bawa data permissionsnya
        return inertia('Roles/Edit', ['role' => $role ,'permissions' => $permissions]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Role $role)
    {
        //validate request
        $request->validate([
            'name' => 'required|min:3|max:255|unique:roles,name',
            'selectedPermissions' => 'required|array|min:1',
        ]);

        // update role data
        $role->update(['name' => $request->name]);

        // give permission to role
        $role->syncPermissions($request->selectedPermissions);

        // render view
        return to_route('roles.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Role $role)
    {
        //hapus data role
        $role->delete();

        // render view
        return back(); //sama kayak nav pop di flutter
    }
}
