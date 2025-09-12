// ketik rfc
import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
import Swal from "sweetalert2";
import hasAnyPermission from "@/Utils/Permissions";

export default function Create({auth}) {
    
    // define state with helper inertia, data setData digunakan untuk field name
    const {data, setData, post, errors} = useForm({
        name: ""
    });

    // define method handleStoreData
    const handleStoreData = async (e) => {
        e.preventDefault();

        // pada saat submit, maka jalankan function store di modul permissions
        post(route("permissions.store"), {
            onSuccess: () => {
                Swal.fire({
                    title: "Success",
                    text: "Data created successfully",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500 //1,5 detik
                })
            }
        })
    };
  return (
   <AuthenticatedLayout
     user={auth.user}
      header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Permissions</h2>}
   >
    <Head title={"Create Permissions"}/>

    <Container>
        <Card title={"Create new permission"}>
            {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
            <form onSubmit={handleStoreData}>
                <div className="mb-4">
                    <Input label={"Permission Name"} type={"text"} value={data.name}
                    onChange={e => setData("name", e.target.value)} errors={errors.name}
                    placeholder="Input permission name.."/>
                </div>
                <div className="flex items-center gap-2">
                    <Button type={"submit"}/>
                    {/* kalau tekan cancel maka diarahkan ke halaman permissions index */}
                    <Button type={"cancel"} url={route("permissions.index")}/>
                </div>
            </form>
        </Card>
    </Container>
   </AuthenticatedLayout>
  );
}
