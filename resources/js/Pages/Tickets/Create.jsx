import React from "react"
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
import Swal from "sweetalert2";

//categories dari create (ticket controller) 
export default function Create({auth, categories}) {

  const {data, setData, post, errors, processing} = useForm({
      // ticket_category_id: "",
      name: "",
      qty: "",
      price_per_pack: ""
  });

  // handle submit form 
  const handleStoreData = (e) => {

    e.preventDefault();

    post(route("tickets.store"), {
      onSuccess: () => {
        Swal.fire({
          title: "Success!",
          text: "Ticket created successfully!",
          icon: "success",
          showConfirmButton: false,
          timer: 1500
        })
      }
    });
  };
  return (
      <AuthenticatedLayout
         user={auth.user}
          header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Tickets</h2>}
       >
        <Head title={"Create Tickets"}/>
    
        <Container>
            <Card title={"Create new tickets"}>
          
                {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
                <form onSubmit={handleStoreData}>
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
                      {errors.ticket_category_id && <div className="text-red-500 text-sm mt-1">{errors.ticket_category_id}</div>}
                  </div> */}
                  {/* pilihan jenis tiket */}
                    <div className="mb-4">
                        <label className="block font-medium text-sm text-gray-700">Ticket Type</label>
                        <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        value={data.name}
                        onChange={e => setData("name", e.target.value)}
                        >
                          <option value="">Select Ticket Type</option>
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
                      // 100000 menjadi 100.000
                      onChange={e => setData("price_per_pack", e.target.value ? parseFloat(e.target.value) : "")}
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
                      // 100000 menjadi 100.000
                      onChange={e => setData("qty", e.target.value ? parseInt(e.target.value) : "")}
                      errors={errors.qty}
                      placeholder="Enter Ticket quantity..."
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Save */}
                        <Button type={"submit"}> {processing ? "Saving..." : "Save"}  </Button>
                        {/* kalau tekan cancel maka diarahkan ke halaman Tickets index */}
                        <Button type={"cancel"} url={route("tickets.index")}>Cancel </Button>
                    </div>
                </form>
            </Card>
        </Container>
       </AuthenticatedLayout>
  )
}
