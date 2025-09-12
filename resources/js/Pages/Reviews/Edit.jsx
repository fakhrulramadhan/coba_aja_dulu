import React from "react";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Container from "@/Components/Container";
import { Head, useForm, usePage } from "@inertiajs/react";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import Card from "@/Components/Card";
import Swal from "sweetalert2";

 const InteractiveRatingStars = ({label, rating, max = 5, onchange}) => {
        return (
            <div className="mb-4">
                <label className="block font-medium text-sm text-gray-700 mb-1">{label}</label>
                <div className="flex gap-1">
                    {Array.from({length: max}, (_, index) => {
                        const starValue = index + 1;
                        return (
                            <span 
                            key={index}
                            onClick={() => onchange(starValue)} //XXXXX
                            className={`text-3xl cursor-pointer ${starValue <= rating ? "text-yellow-400": "text-gray-300"}`}
                            ></span>
                        );
                    })}

                    <span className="ml-2 text-gray-600 text-sm">({rating} / {max})</span>
                </div>
            </div>
        );
    };

export default function Edit({auth}) {

    //   destruct permissions from usepage props
    // hapus izin dari properti usepage
     const { review, locations, transactions } = usePage().props;
    
    //  definisi dtate dengan helper inertia (utk simpan state form):
     const [data, setData, put, errors] = useForm({
        location_id: review.location_id,
        transaction_id: review.transaction_id,
        review: review.review,
        rate_kebersihan: review.rate_kebersihan,
        rate_keakuratan: review.rate_keakuratan,
        rate_checkin: review.rate_checkin,
        rate_komunikasi: review.rate_komunikasi,
        rate_lokasi: review.rate_lokasi,
        rate_nilaiekonomis: review.rate_nilaiekonomis,
        _method: "put" //method utk update
     });
    
     // Tambahkan di component untuk debug
    console.log("Review data:", review);
    console.log("useForm data:", data);
    
    //  define method handleUpdateData
    const handleUpdateData = async (e) => {
        e.preventDefault();
    
            // pada saat submit, maka jalankan function store di modul permissions
            // kalau update bawa id nya
            put(route("reviews.update", review.id), {
                onSuccess: () => {
                    Swal.fire({
                        title: "Success",
                        text: "Data updated successfully",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500 //1,5 detik
                    })
                }
            })
        };

    const selectedLocation = locations.find(location => location.id == data.location.id);
    const selectedTransaction = transactions.find(transaction => transaction.id == data.transaction.id);




      return (
          <AuthenticatedLayout
             user={auth.user}
              header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Permissions</h2>}
           >
            <Head title={"Create Review"}/>
        
            <Container>
                <Card title={"Edit Review"}>
                    {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
                    <form onSubmit={handleUpdateData}>
                    <div className="mb-4">
                      <label className="block font-medium text-sm text-gray-700">User</label>
                      <input type="text" 
                      className="w-full border-gray-300 rounded-md shadow-sm bg-gray-100"
                      value={auth.user.name}
                      disabled
                      />
                   </div>
                   <div className="mb-4">
                    <label className="block font-medium text-sm text-gray-700">Location</label>
                    <input type="text"
                        className="w-full border-gray-300 rounded-md shadow-sm bg-gray-100"
                        value={selectedLocation ? selectedLocation.title : "Unknown"}
                        disabled
                    />
                   </div>
                   {/* disabled tidak bisa diedit */}
                    <div className="mb-4">
                    <label className="block font-medium text-sm text-gray-700">Location</label>
                    <input type="text"
                        className="w-full border-gray-300 rounded-md shadow-sm bg-gray-100"
                        value={selectedLocation ? selectedLocation.title : "Unknown"}
                        disabled
                    />
                   </div>
                   <div className="mb-4">
                    <label className="block font-medium text-sm text-gray-700">Transaction</label>
                    <input type="text"
                        className="w-full border-gray-300 rounded-md shadow-sm bg-gray-100"
                        value={selectedTransaction ? selectedTransaction.code : "Unknown"}
                        disabled
                    />
                   </div>
                    <InteractiveRatingStars
                        label="Kebersihan"
                        rating={data.rate_kebersihan}
                        onchange={(val) => setData("rate_kebersihan", val)}
                    />
                    <InteractiveRatingStars
                        label="Keakuratan"
                        rating={data.rate_keakuratan}
                        onchange={(val) => setData("rate_keakuratan", val)}
                    />
                    <InteractiveRatingStars
                        label="Check In"
                        rating={data.rate_checkin}
                        onchange={(val) =>setData("rate_checkin", val)}
                    />
                    <InteractiveRatingStars
                        label="Komunikasi"
                        rating={data.rate_komunikasi}
                        onchange={(val) => setData("rate_komunikasi", val)}
                    />
                    <InteractiveRatingStars
                        label="Lokasi"
                        rating={data.rate_lokasi}
                        onchange={(val) => setData("rate_lokasi", val)}
                    />
                        <div className="flex items-center gap-2">
                            <Button type={"submit"}>Update</Button>
                            {/* kalau tekan cancel maka diarahkan ke halaman Reviews index */}
                            <Button type={"cancel"} url={route("reviews.index")}>Cancel</Button>
                        </div>
                    </form>
                </Card>
            </Container>
           </AuthenticatedLayout>
      );
    }
