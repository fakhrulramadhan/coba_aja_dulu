<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Spatie\Permission\Models\Role;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class UserController extends Controller implements HasMiddleware
{

   // function utk mengatur hak akses (middleware)
    public static function middleware() 
    {
        return [
        new Middleware('permission:users index', only: ['index']),
        new Middleware('permission:users create', only:['create', 'store']),
        new Middleware('permission:users edit', only:['edit', 'update']),
        new Middleware('permission:users delete', only:['destroy'])
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $users = User::with('roles')
                ->when(request('search'), fn($query) => $query->where('name', 'like', '%' .request('search').'%'))
                // ->latest()
                ->orderBy('id', 'ASC')
                ->paginate(6);

        return inertia('Users/Index', ['users' => $users, 'filters' => $request->only(['search'])]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // get role
        $roles = Role::latest()->get();

        // render view
        return inertia('Users/Create', ['roles' => $roles]);
    }

    /**
     * Store a newly created resource in storage.
     */
    // public function store(Request $request)
    // {
    //     //validasi request 
    //     $request->validate([
    //         'name' => 'required|min:3|max:255',
    //         'email' => 'required|email|unique:users',
    //         'password' => 'required|confirmed|min:4',
    //         'selectedRoles' => 'required|array|min:1'
    //     ]);
        
    //     // dd("pas request $request");

    //     // create user 
    //     $user = User::create([
    //         'name' => $request->name,
    //         'email' => $request->email,
    //         // 'password' => Hash::make($request->password)
    //         'password' => bcrypt($request->password),
    //     ]);

    //     // dd("pas create $user");

    //     // mencantumkan roles
    //     $user->assignRole($request->selectedRoles);

    //     // dd($user);

    //     // render view 
    //     return to_route('users.index');
    // }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        Log::info('Request data:', $request->all());
        try {
            // validasi request 
            $validated = $request->validate([
                'name' => 'required|string|min:3|max:255',
                'email' => 'required|email|unique:users,email',
                // 'phone' => 'nullable|string|max:20',
                'phone' => 'required',
                'password' => 'required|confirmed|min:4',
                'selectedRoles' => 'required|array|min:1',
            ]);

            // Gunakan database transaction untuk memastikan konsistensi data
            DB::beginTransaction();

            // create user 
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'password' => Hash::make($validated['password']),
            ]);

            // mencantumkan roles
            $user->assignRole($validated['selectedRoles']);

            DB::commit();

            // render view 
            return to_route('users.index');

        } catch (\Illuminate\Validation\ValidationException $e) {
            DB::rollBack();
            
            // Return validation errors to frontend
            return back()->withErrors($e->errors())->withInput();
            
        } catch (\Exception $e) {
            DB::rollBack();
            
            // Log error untuk debugging
            Log::error('Error creating user: ' . $e->getMessage());
            
            return back()->withErrors([
                'error' => 'Terjadi kesalahan saat menyimpan data user.'
            ])->withInput();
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
    public function edit(User $user)
    {
        //get roles
        $roles = Role::where('name', '=', 'admin')->get();

        // memuat roles
        $user->load('roles');

        // render view
        return inertia('Users/Edit', ['user' =>$user, 'roles' => $roles]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        //validasi request
        $request->validate([
            'name' => 'required|min:3|max:255',
            'email' => 'required|email|unique:users,email,'.$user->id,
            'phone' => 'required',
            'selectedRoles' => 'required|array|min:1'
        ]);

        // update user data
        $user->update([
            'name' => $request->name,
            'phone' => $request->phone,
            'email' => $request->email
        ]);

        // attach roles
        $user->assignRole($request->selectedRoles);

        // render view 
        return to_route('users.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        //hapus data user 
        $user->delete();

        // render view, kembali ke halaman sebelumnya
        return back();
    }
}
