import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm, usePage } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
import Swal from "sweetalert2";

export default function Edit({auth}) {

    const { ticket } = usePage().props; //ambil dari controller ticket

    // state utk form dengan inertia.js
    const {data, setData, post, errors, processing} = useForm({
        // ticket_category_id: ticket.ticket_category_id || "", 
        name: ticket.name,
        qty: ticket.qty,
        price_per_pack: ticket.price_per_pack,
        _method: "put"
    });

    const handleUpdateData = (e) => {
        e.preventDefault();

        post(route("tickets.update"), {
            onSuccess: () => {
                Swal.fire({
                    title: "Success!",
                    text: "Ticket created successfully",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500
                })
            },
             onError: (errors) => {
                console.log("Update errors:", errors);
            }
        });
    };
  return (
     <AuthenticatedLayout
             user={auth.user}
              header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Ticket</h2>}
           >
            <Head title={"Edit Ticket"}/>
        
            <Container>
                <Card title={"Edit new ticket"}>
                    {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
                    <form onSubmit={handleUpdateData}>
                       {/* TAMBAHKAN: Pilihan kategori tiket */}
                        {/* <div className="mb-4">
                            <label className="block font-medium text-sm text-gray-700">Ticket Category</label>
                            <select 
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                                value={data.ticket_category_id}
                                onChange={e => setData("ticket_category_id", e.target.value)}
                            >
                                <option value="">Select Category</option>
                                {categories && categories.map(category => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            {errors.ticket_category_id && (
                                <div className="text-red-500 text-sm mt-1">{errors.ticket_category_id}</div>
                            )}
                        </div> */}
                        
                      {/* pilihan jenis tiket */}
                        <div className="mb-4">
                            <label className="block font-medium text-sm text-gray-700">Ticket Type</label>
                            <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            value={data.name}
                            onChange={e => setData("name", e.target.value)}
                            >
                              <option value="Regular">Regular</option>
                              <option value="VIP">VIP</option>
                            </select>
                          {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                        </div>
                        {/* input harga tiket */}
                        <div className="mb-4">
                          <input
                          label="Price (Rp)"
                          type="number"
                          value={data.price_per_pack}
                          // 100000 menjadi Rp.100.000
                          onChange={e => setData("price_per_pack", e.target.value ? parseFloat(e.target.value) : 0)}
                          errors={errors.price_per_pack}
                          placeholder="Enter Ticket price..."
                          />
                        </div>
                        {/* Input Jumlah TIket */}
                        <div className="mb-4">
                          <input
                          label="Quantity"
                          type="number"
                          value={data.qty}
                          // 100
                          onChange={e => setData("qty", e.target.value ? parseInt(e.target.value) : 0)}
                          errors={errors.qty}
                          placeholder="Enter Ticket quantity..."
                          />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button type={"submit"}> Save </Button>
                            {/* kalau tekan cancel maka diarahkan ke halaman Ticket index */}
                            <Button type={"cancel"} url={route("tickets.index")}>Cancel </Button>
                        </div>
                    </form>
                </Card>
            </Container>
           </AuthenticatedLayout>
  )
}
