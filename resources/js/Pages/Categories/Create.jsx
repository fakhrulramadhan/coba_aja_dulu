// ketik rfc
import React from "react";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Container from '@/Components/Container';
import { Head, useForm } from '@inertiajs/react';
import Input from '@/Components/Input';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import Swal from 'sweetalert2';
import hasAnyPermission from '@/Utils/Permissions';

export default function Create({auth}) {
    
    // define state with helper inertia, data setData digunakan untuk field name dan image
    const {data, setData, post, errors, progress} = useForm({
        name: '',
        image: null
    });

    // define method handleStoreData
    const handleStoreData = async (e) => {
        e.preventDefault();

        // pada saat submit, maka jalankan function store di modul categories
        post(route('categories.store'), {
            onSuccess: () => {
                Swal.fire({
                    title: 'Success',
                    text: 'Data created successfully',
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1500 //1,5 detik
                })
            }
        })
    };


  return (
   <AuthenticatedLayout
     user={auth.user}
      header={<h2 className='font-semibold text-xl text-gray-800 leading-tight'>Create Categories</h2>}
   >
    <Head title={'Create Categories'}/>

    <Container>
        <Card title={'Create new Category'}>
            {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
            <form onSubmit={handleStoreData}>
                <div className='mb-4'>
                    <Input label={'Category Name'} type={'text'} value={data.name}
                    onChange={e => setData('name', e.target.value)} errors={errors.name}
                    placeholder="Input category name.."/>
                </div>

                {/* input gambar */}
                <div className="mb-4">
                    <label className="block font-medium text-sm text-gray-700">Category Image</label>
                    <input type="file" className="mt-1 block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-lg file:border-0 
                        file:text-sm  file:font-semibold 
                        file:bg-blue-50 file:text-blue-700
                        hover:file:bg-blue-100
                    " onChange={e => setData("image", e.target.files[0])}/>
                    {errors.image && <div className="text-red-500 text-sm mt-1">{errors.image}</div>}
                </div>

                {/* progress bar upload, kalau progressnya ada maka tampilin div nya */}
                {progress && (
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                        <div className="bg-blue-600 h-2.5 rounded-full"
                        style={{ width: `${progress}%` }}
                        ></div>
                    </div>    
                )}
                <div className='flex items-center gap-2'>
                    <Button type={'submit'}/>
                    {/* kalau tekan cancel maka diarahkan ke halaman permissions index */}
                    <Button type={'cancel'} url={route('categories.index')}/>
                </div>
            </form>
        </Card>
    </Container>
   </AuthenticatedLayout>
  );
}
