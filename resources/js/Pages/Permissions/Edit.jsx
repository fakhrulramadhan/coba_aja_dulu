// ketik rfc
import React from "react";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Container from '@/Components/Container';
import { Head, useForm, usePage } from '@inertiajs/react';
import Input from '@/Components/Input';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import Swal from 'sweetalert2';
import hasAnyPermission from '@/Utils/Permissions';

export default function Edit({auth}) {

//   destruct permissions from usepage props
// hapus izin dari properti usepage
 const { permission } = usePage().props;

//  definisi dtate dengan helper inertia (utk simpan state form):
 const [data, setData, post, errors] = useForm({
    name: permission.name || '',
    _method: 'PUT' //method utk update
 });

 // Tambahkan di component untuk debug
console.log('Permission data:', permission);
console.log('useForm data:', data);

//  define method handleUpdateData
    const handleUpdateData = async (e) => {
        e.preventDefault();

        // pada saat submit, maka jalankan function store di modul permissions
        // kalau update bawa id nya
        post(route('permissions.update', permission.id), {
            onSuccess: () => {
                Swal.fire({
                    title: 'Success',
                    text: 'Data updated successfully',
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
          header={<h2 className='font-semibold text-xl text-gray-800 leading-tight'>Edit Permissions</h2>}
       >
        <Head title={'Create Permissions'}/>
    
        <Container>
            <Card title={'Edit permission'}>
                {/* kalau klik button submit, maka akan diarahkan ke handlestoredata (onsubmit) */}
                <form onSubmit={handleUpdateData}>
                    <div className='mb-4'>
                        <Input label={'Permission Name'} type={'text'} value={data.name}
                        onChange={e => setData('name', e.target.value)} errors={errors.name}
                        placeholder="Input permission name.."/>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Button type={'submit'}/>
                        {/* kalau tekan cancel maka diarahkan ke halaman permissions index */}
                        <Button type={'cancel'} url={route('permissions.index')}/>
                    </div>
                </form>
            </Card>
        </Container>
       </AuthenticatedLayout>
  );
}
