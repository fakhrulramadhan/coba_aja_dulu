import React from "react";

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
//   membuat properties permissions, usepage utk pagination data
  const { permissions, filters} = usePage().props;

   console.log('Auth object:', auth);
    console.log('User permissions:', auth.permissions);
    console.log('Has locations edit?', hasAnyPermission(['locations edit']));
    

  return (
    <AuthenticatedLayout
        user={auth.user}
        header={<h2 className='font-semibold text-xl text-gray-800 leading-tight'>Permissions</h2>}
    >
        <Head title={'Permissions'}></Head>
        <Container>
            {/* rata tengah (justify), kalau sdh punya permission create maka bisa akses */}
            <div className='mb-4 flex items-center justify-between gap-4'>
                {hasAnyPermission(['permissions create']) &&
                <Button type={'add'} url={route('permissions.create')}/>
                }

                <div className='w-full md:w-4.6'>
                     <Search url={route('permissions.index')} placeholder={'Search permissions data by name...'} filter={filters} />
                </div>
            </div>

            <Table.Card title={'Permissions'}> 
                <Table>
                    {/* judulnya */}
                    <Table.Thead>
                        <tr>
                            <Table.Th>#</Table.Th>
                            <Table.Th>Permissions Name</Table.Th>
                            <Table.Th>Action</Table.Th>
                             <Table.Th>Action</Table.Th>
                        </tr>
                    </Table.Thead>

                    {/* isinya (data permissions) */}
                    <Table.Tbody>
                        {permissions.data.map((permission, i) => (
                            <tr key={i}>
                                {/* utk nomor */}
                                <Table.Td>{++i + (permissions.current_page-1) * permissions.per_page }</Table.Td>
                                {/* utk nama action nya */}
                                <Table.Td>{permission.name}</Table.Td>
                                <Table.Td>
                                    <div className='flex items-center gap-2'>
                                        {/* {hasAnyPermission(['permissions edit']) && 
                                            <Button type={'edit'} url={route('permissions.edit', permission.id)} />
                                        } */}

                                    {/* <Button type={'edit'} url={route('permissions.edit', permission.id)} /> */}

                                        {hasAnyPermission(['permissions delete']) &&  
                                            <Button type={'delete'} url={route('permissions.destroy', permission.id)}/>
                                        }

                                    </div>
                                </Table.Td>
                                <Table.Td>
                                   {  <Button type='button' url={route('permissions.edit', permission.id)} />}
                                </Table.Td>
                             
                            </tr>
                        ))}
                    </Table.Tbody>
                </Table>
            </Table.Card>

            <div className='flex items-center justify-center'>
                {permissions.last_page !== 1 &&
                    (<Pagination links={permissions.links}/>)
                }
            </div>
        </Container>
    </AuthenticatedLayout>
  );
}