// ketik rfc
import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm, usePage } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
// import Swal from "sweetalert2";
import hasAnyPermission from "@/Utils/Permissions";
import {Editor} from "@tinymce/tinymce-react";

export default function Create({auth}) {

    const {categories, tickets} = usePage().props;
    
    // define state with helper inertia, data setData digunakan untuk field name
    const {data, setData, post, errors, progress} = useForm({
        title: "",
        description: "",
        officehours: "",
        category_id: "",
        ticket_id:"",
        phone:"",
        address:"",
        latitude:"",
        longitude:"",
        image: [] //di set array karena multiple images
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // membuat FormData manual supaya file multiple bisa dikirim, fungsi submit
        const formData = new FormData();
        formData.append("title", data.title); //kirim data title
        formData.append("description", data.description);
        formData.append("officehours", data.officehours);
        formData.append("category_id", data.category_id);
        formData.append("ticket_id", data.ticket_id);
        formData.append("address", data.address);
        formData.append("latitude", data.latitude);
        formData.append("longitude", data.longitude);

        // loop file dan tambahkan ke formdata
        for (let i = 0; i < data.image.length; i++) {
           
           formData.append("image[]",data.image[i]); 
        }

        post(route("locations.store"), {
            data:formData,
            forceFormData: true //spy inertia tahu ini adalah formdata
        });
    }
    

    // define method handleStoreData
    // const handleStoreData = async (e) => {
    //     e.preventDefault();

    //     // pada saat submit, maka jalankan function store di modul permissions
    //     post(route("locations.store"), {
    //         onSuccess: () => {
    //             Swal.fire({
    //                 title: "Success",
    //                 text: "Data created successfully",
    //                 icon: "success",
    //                 showConfirmButton: false,
    //                 timer: 1500 //1,5 detik
    //             })
    //         }
    //     })
    // };
  return (
   <AuthenticatedLayout
     user={auth.user}
      header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Locations</h2>}
   >
    <Head title={"Create Locations"}/>

    {/*  30 - 00:20 */}
    <Container>
        <Card title={"Create new locations"}>
            {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
            <form onSubmit={handleSubmit}>
                <Input label="Title" value={data.title} onchange={e => setData("title", e.target.value)} errors={errors.title}/>

                <label className="block mb-1 font-semibold" for="">Description</label>
                {/* TinyMce Editor, api key dari tinycloud 
                    didaftarin dulu kesini https://www.tiny.cloud/my-account/domains/?utm_campaign=editor_onboarding_exp&utm_source=tinymce&utm_medium=referral&utm_term=editor_onboarding
                */}
                <Editor 
                apiKey="nxfcr7w40lsx7h59yfp5wyi3963ek6epg81zk25rvlzeuvl5"
                value={data.description}
                init={{
                    height: 300,
                    menubar: false,
                    plugins: [
                    "advlist autolink lists link image charmap print preview anchor",
                    "searchreplace visualblocks code fullscreen",
                    "insertdatetime media table paste code help wordcount"
                    ],
                    toolbar: 
                        "undo redo | formatselect | bold italic backcolor | " +
                        "alignleft aligncenter alignright alignjustify |" +
                        "bullist numlist outdent indent | removeformat | help"
                    }}

                    onEditorChange={(content) => setData("description", content)}
                />
                {errors.description && <div className="text-red-500 text-sm mt-1">{errors.description}</div>}
                
                <Input label="Office Hours" value={data.officehours} onchange={e => setData("officehours", e.target.value)} errors={errors.officehours}/>
                <Input label="Phone" value={data.phone} onchange={e => setData("phone", e.target.value)} errors={errors.phone}/>
                <Input label="Address" value={data.address} onchange={e => setData("address", e.target.value)} errors={errors.address}/>
                <Input label="Latitude" value={data.latitude} onchange={e => setData("latitude", e.target.value)} errors={errors.latitude}/>
                <Input label="Longitude" value={data.longitude} onchange={e => setData("longitude", e.target.value)} errors={errors.longitude}/>
                {/* Category Select */}
                <label className="block">Category</label>
                      <select 
                    value={data.category_id} 
                    onChange={e => setData("category_id", e.target.value)} 
                    className="w-full border rounded mb-4 px-3 py-2"
                >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>
                    {errors.category_id && <div className="text-red-500 text-sm mt-1">{errors.category_id}</div>}
                 {/* Category Select */}
                 <label className="block">Ticket</label>
                        <select 
                    value={data.ticket_id} 
                    onChange={e => setData("ticket_id", e.target.value)} 
                    className="w-full border rounded mb-4 px-3 py-2"
                >
                    <option value="">Select Ticket</option>
                    {tickets.map(ticket => (
                        <option key={ticket.id} value={ticket.id}>{ticket.ticket_code}</option>
                    ))}
                </select>
                        {errors.ticket_id && <div className="text-red-500 text-sm mt-1">{errors.ticket_id}</div>}
                {/* multiple image upload */}
                <label className="block mb-1 font-semibold">Images (multiple allowed)</label>
                    <input type="file" multiple onchange={e => setData("image", e.target.files)}
                    className="mt-2"/>
                {errors.image && <div className="text-red-500 text-sm mt-1">{errors.image}</div>}
                {/* upload progress */}
                {progress && (
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%`}}></div>
                    </div>
                )}
                <div className="flex items-center gap-2">
                    <Button type={"submit"} label="Submit"/>
                    {/* kalau tekan cancel maka diarahkan ke halaman permissions index */}
                    <Button type={"cancel"} url={route("locations.index")}/>
                </div>
            </form>
        </Card>
    </Container>
   </AuthenticatedLayout>
  );
}
