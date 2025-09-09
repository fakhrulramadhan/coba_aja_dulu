import React, { useState } from "react";

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Container from '@/Components/Container';
import Table from '@/Components/Table';
import Button from '@/Components/Button';
import Pagination from '@/Components/Pagination';
import { Head, usePage } from '@inertiajs/react'; 
import Search from '@/Components/Search';
import hasAnyPermission from '@/Utils/Permissions';

// hanya yg sudah login yang bisa akses index perm
export default function index({auth}) {
//   membuat properties locations, usepage utk pagination data yg diambil dari index controller
  const { locations, filters} = usePage().props;
  const { selectedImage, setSelectedImage} = useState(null); //state utk image preview, set... sebagai pengubah nilainya

  return (
    <AuthenticatedLayout
        user={auth.user}
        header={<h2 className='font-semibold text-xl text-gray-800 leading-tight'>Locations</h2>}
    >
        <Head title={'Locations'}></Head>
        <Container>
            {/* rata tengah (justify), kalau sdh punya permission create maka bisa akses */}
            <div className='mb-4 flex items-center justify-between gap-4'>
                {hasAnyPermission(['locations create']) &&
                <Button type={'add'} url={route('locations.create')}/>
                }

                <div className='w-full md:w-4.6'>
                     <Search url={route('locations.index')} placeholder={'Search locations data by name...'} filter={filters} />
                </div>
            </div>

            <Table.Card title={'Locations'}> 
                <Table>
                    {/* judulnya */}
                    <Table.Thead>
                        <tr>
                            <Table.Th>#</Table.Th>
                            <Table.Th>Title</Table.Th>
                            <Table.Th>Image</Table.Th>
                            <Table.Th>Description</Table.Th>
                            <Table.Th>Office Hours</Table.Th>
                            <Table.Th>Phone</Table.Th>
                            <Table.Th>Address</Table.Th>
                            <Table.Th>Latitude</Table.Th>
                            <Table.Th>Longitude</Table.Th>
                            <Table.Th>Category</Table.Th>
                            <Table.Th>Ticket Code</Table.Th>
                            <Table.Th>Action</Table.Th>
                        </tr>
                    </Table.Thead>

                    {/* isinya (data Locations) */}
                    <Table.Tbody>
                        {locations.data.map((location, i) => (
                            <tr key={i}>
                                {/* utk nomor */}
                                <Table.Td>{++i + (locations.current_page-1) * locations.per_page }</Table.Td>
                                {/* utk nama action nya */}
                                <Table.Td>{location.title}</Table.Td>
                                <Table.Td>
                                    {location.image ? (
                                        <div className='flex flex-col gap-2'>
                                        {location.image.split('|').map((img, idx) => (
                                            <img key={idx} 
                                            src={`/storage/${img}`} 
                                            alt={`Image ${idx + 1}`}
                                            className="w-16 h-16 object-cover rounded-md cursor-pointer hover:opacity-75 transition"
                                            // preview image onclick
                                            onClick={() => setSelectedImage(`/storage/${img}`)}
                                            />
                                        ))}
                                    </div>
                                    ) :
                                    (
                                        // else
                                        <span className="text-gray-500">No Image</span>
                                    )
                                    }
                                </Table.Td>
                                {/* dibuat formatnya ke dalam html */}
                                <Table.Td>
                                    <div dangerouslySetInnerHTML={{ __html: location.description }}></div>
                                </Table.Td>
                                <Table.Td>{location.officehours}</Table.Td>
                                <Table.Td>{location.phone}</Table.Td>
                                <Table.Td>{location.address}</Table.Td>
                                <Table.Td>{location.latitude}</Table.Td>
                                <Table.Td>{location.longitude}</Table.Td>
                                <Table.Td>{location.category ? location.category_name : "N/A"}</Table.Td>
                                <Table.Td>{location.ticket ? location.ticket.ticket_code : "N/A"}</Table.Td>
                                  <Table.Td>
                                <div className="flex items-center gap-2">
                                    {hasAnyPermission(["locations edit"]) &&
                                        <Button type={"edit"} url={route("locations.edit", location.id)} />
                                    }

                                    {hasAnyPermission(["locations delete"]) && 
                                        <Button type={"delete"} url={route("locations.destroy", location.id)}/>
                                    
                                    }
                                </div>
                            </Table.Td>
                            </tr>
                        ))}
                    </Table.Tbody>
                </Table>
            </Table.Card>

            <div className='flex items-center justify-center'>
                {locations.last_page !== 1 &&
                    (<Pagination links={locations.links}/>)
                }
            </div>
        </Container>

        {/* modal image preview*/}
        {selectedImage && (
            <div className="fixed inset-0 bg-black opacity-75 flex items-center justify-center z-50" onClick={() => setSelectedImage(null)}> //klik luar modal close
                <div className="relative max-w-4xl mx-auto">
                    <img src={selectedImage} alt="Preview" className="max-w-full max-h-[90vh] rounded-lg shadow-lg"/>
                    <button onClick={() => setSelectedImage(null)}
                        className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full shadow-lg"    
                    >x</button> //button close
                </div>
            </div>
        )}
    </AuthenticatedLayout>
  );
}