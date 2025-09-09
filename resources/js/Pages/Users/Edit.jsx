import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm, usePage } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
import Swal from "sweetalert2";
import Select2 from "@/Components/Select2";
export default function Edit({auth}) {

    // ambil data dari controller edit utk var user dan roles
    const {user, roles} = usePage().props;

    // define state with helper inertia utk state menampung data
    const {data, setData, post, errors} = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone,
        selectedRoles: user.roles.map(role => role.name),
        filterROle: user.roles.map(role => ({
            value: role.name,
            label: role.name
        })),
        _method: "put"
    });

    const formattedRoles = roles.map(role => ({
        value: role.name,
        label: role.name
    }));

    // define method handleSelectedRoles 
    const handleSelectedRoles = (selected) => {
        const selectedValues = selected.map(option => option.value);
        setData("selectedRoles", selectedValues);
    };

    // define method handleUpdateData 
    const handleUpdateData = async (e) => {
        e.preventDefault();

        post(route("users.update", user.id), {
            onSuccess: () => {
                Swal.fire({
                  title: "Success",
                  text: "Data Updated Successfully",
                  icon: "success",
                  showConfirmButton: false,
                  timer: 1500  
                })
            }
        });
    };
    // 06:21 - 20
  return (
   <AuthenticatedLayout
    user={auth.user}
    header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit User</h2>}
   >
    <Head title={"Create Users"}>
        <Container>
            <Card title={"Create new user"}>
                 <form action={handleUpdateData}>
             <div className="mb-4">
                <Input label={"Name"} type={"text"} value={data.name} onChange={e => setData("name", e.target.value)} errors={errors.name} placeholder="Input user name..."></Input>
            </div>
            <div className="mb-4">
                <Input label={"Email"} type={"email"} value={data.email} onChange={e => setData("email", e.target.value)} errors={errors.name} placeholder="Input Email"></Input>
            </div>
            <div className="mb-4">
                <Input label={"Phone"} type={"phone"} value={data.phone} onChange={e => setData("phone", e.target.value)} errors={errors.phone} placeholder="Input Phone"></Input>
            </div>
            <div className="mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-700">Roles</div>
                <Select2 onChange={handleSelectedRoles} options={formatedRoles} placeholder="Pilih Role..."></Select2>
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
       
    </Head>
   </AuthenticatedLayout>
  )
}
