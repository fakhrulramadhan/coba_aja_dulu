// ketik rfc
import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm, usePage } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
import Swal from "sweetalert2";
import hasAnyPermission from "@/Utils/Permissions";
import Select2 from "@/Components/Select2";

export default function Create({auth}) {
    
// Kode tersebut adalah cara untuk mengambil data roles dari props yang dikirimkan oleh backend Laravel ke frontend React melalui Inertia.js.
    const {roles} = usePage().props;

    // define state with helper inertia, utk state data form
    const {data, setData, post, errors} = useForm({
        name: "",
        email: "",
        phone: "",
        selectedRoles: [],
        password: "",
        password_confirmation: ""
    });

    // define method handleSelectedRoles
    const formatedRoles = roles.map(role => ({
        value: role.name,
        label: role.name
    }));

    // const handleSelectedRoles = (selected) => {
    //     const selectedValues = selected.map(option => option.value);
    //     setData("selectedRoles", selectedValues);
    // };

      const handleSelectedRoles = (e) => {
        // const selectedValues = selected ? selected.map(option => option.value) : [];
        let items = data.selectedRoles;

        items.push(e.target.value); //tambahkan datanya dengan push

        // simpan data items yang dipilih ke selectedperm..
        setData("selectedRoles", items);
        // setData("selectedRoles", selectedValues);
    };


    // define method handleStoreData
    const handleStoreData = async (e) => {
        e.preventDefault();

        console.log('Data yang dikirim:', data);

        // pada saat submit, maka jalankan function store di modul store
        post(route("users.store"), {
            onSuccess: () => {
                Swal.fire({
                    title: "Success",
                    text: "Data created successfully",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500 //1,5 detik
                })
            },
              onError: (message) => {
                Swal.fire({
                    title: "Error",
                    text: message.text,
                    icon: "error",
                    showConfirmButton: false,
                    timer: 1500 //1,5 detik
                })
            },
        })
    };
  return (
   <AuthenticatedLayout
     user={auth.user}
      header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Users</h2>}
   >
    <Head title={"Create Users"}/>

    <Container>
        <Card title={"Create new User"}>
            {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
            <form onSubmit={handleStoreData}>
                <div className="mb-4">
                    <Input label={"Name"} type={"text"} value={data.name} onChange={e => setData("name", e.target.value)} errors={errors.name} placeholder="Input user name..."></Input>
                </div>
                <div className="mb-4">
                    <Input label={"Email"} type={"email"} value={data.email} onChange={e => setData("email", e.target.value)} errors={errors.email} placeholder="Input Email"></Input>
                </div>
                <div className="mb-4">
                    <Input label={"Phone"} type={"phone"} value={data.phone} onChange={e => setData("phone", e.target.value)} errors={errors.phone} placeholder="Input Phone"></Input>
                </div>
                <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">Roles</div>
                     <div className="text-xs text-gray-500 mb-2">
                                Available roles: {JSON.stringify(formatedRoles)}
                            </div>
                            <div className="text-xs text-gray-500 mb-2">
                                Selected roles: {JSON.stringify(data.selectedRoles)}
                            </div>
                             <div className="text-xs text-gray-500 mb-2">
                                Selected phone: {JSON.stringify(data.phone)}
                            </div>
                    {/* <Select2 onChange={handleSelectedRoles} options={formatedRoles} placeholder="Pilih Role..."></Select2> */}
                       {/* <Select2 
                                onChange={handleSelectedRoles} 
                                options={formatedRoles} 
                                placeholder="Pilih Role..."
                                isMulti={true}
                                value={formatedRoles.filter(option => data.selectedRoles.includes(option.value))}
                                closeMenu
                                OnSelect={false}
                            />

                    {errors.selectedRoles && (
                                <div className="text-red-500 text-sm mt-1">
                                    {errors.selectedRoles}
                                </div>
                            )} */}

                             <div className="space-y-2 border border-gray-300 rounded-md p-3">
                                {formatedRoles.map((role, index) => (
                                    <label key={index} className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-1 rounded">
                                        <input
                                            type="checkbox"
                                            value={role.value}
                                            checked={data.selectedRoles.includes(role.value)}
                                            onChange={(e) => {
                                                const { value, checked } = e.target;
                                                let updatedRoles = [...data.selectedRoles];
                                                
                                                if (checked) {
                                                    updatedRoles.push(value);
                                                } else {
                                                    updatedRoles = updatedRoles.filter(r => r !== value);
                                                }
                                                
                                                console.log('Checkbox changed:', { value, checked, updatedRoles });
                                                setData("selectedRoles", updatedRoles);
                                            }}
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                        />
                                        <span className="text-sm text-gray-700 font-medium">{role.label}</span>
                                    </label>
                                ))}
                            </div>
                            
                            {errors.selectedRoles && (
                                <div className="text-red-500 text-sm mt-1">
                                    {Array.isArray(errors.selectedRoles) ? errors.selectedRoles[0] : errors.selectedRoles}
                                </div>
                            )}
                </div>
                <div className="mb-4">
                    <Input label={"Password"} type={"password"} value={data.password} onChange={e => setData("password", e.target.value)} errors={errors.password} placeholder="Input Password"></Input>
                </div>
                <div className="mb-4">
                    <Input label={"Password Confimation"} type={"password"} value={data.password_confirmation} onChange={e => setData("password_confirmation", e.target.value)} errors={errors.password_confirmation} placeholder="Input Password Confirmation"></Input>
                </div>

                <div className="mb-4"></div>
                <div className="flex items-center gap-2">
                    <Button type={"submit"}/>
                    {/* kalau tekan cancel maka diarahkan ke halaman Users index */}
                    <Button type={"cancel"} url={route("users.index")}/>
                </div>
            </form>
        </Card>
    </Container>
   </AuthenticatedLayout>
  );
}
