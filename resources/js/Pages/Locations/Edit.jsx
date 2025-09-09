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
 const { location, categories, tickets } = usePage().props;

//  definisi dtate dengan helper inertia (utk simpan state form):
 const [data, setData, post, errors] = useForm({
    title: location.title,
    description: location.description,
    officehours: location.officehours,
    category_id: location.category_id,
    ticket_id:location.ticket_id,
    phone:location.phone,
    address:location.address,
    latitude:location.latitude,
    longitude:location.longitude,
    image: null, //wajib upload ulang
    _method: 'put' //method utk update
 });

//  define method handleUpdateData
    const handleSubmit = async (e) => {
        e.preventDefault();

        // pada saat submit, maka jalankan function store di modul permissions
        // kalau update bawa id nya
        post(route('locations.update', permission.id), {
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
                 <form onSubmit={handleSubmit}>
                              <Input label="Title" value={data.title} onchange={e => setData("title", e.target.value)} errors={errors.title}/>
                              <label className="block mb-1 font-semibold" for="">Description</label>
                              {/* TinyMce Editor, api key dari tinycloud */}
                              <Editor apiKey="nxfcr7w40lsx7h59yfp5wyi3963ek6epg81zk25rvlzeuvl5"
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
                                  <select value={data.category_id} onchange={e => setData("category_id", e.target.value)} className="w-full border rounded mb-4">
                                      <option value="">Select Category</option>
                                      {categories.map(category => {
                                          <option key={category.id} value={category.id}>{category.name}</option>
                                      })}
                                      <option value=""><Select> Category</Select></option>
                                  </select>
                                  {errors.category_id && <div className="text-red-500 text-sm mt-1">{errors.category_id}</div>}
                               {/* Category Select */}
                               <label className="block">Ticket</label>
                                      <select value={data.ticket_id} onchange={e => setData("ticket_id", e.target.value)} className="w-full border rounded mb-4">
                                          <option value="">Select Ticket</option>
                                          {tickets.map(ticket => {
                                              <option key={ticket.id} value={ticket.id}>{ticket.ticket_code}</option>
                                          })}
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
