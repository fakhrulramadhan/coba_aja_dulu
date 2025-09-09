import React from 'react';
import { useForm } from '@inertiajs/react';
import { IconSearch } from '@tabler/icons-react';
import { data } from 'autoprefixer';

export default function Search({url, placeholder}) {
  // penulisan nama var harus camelCase

  // define use form inertia
  const {data, setData, get} = useForm({
      search: ''
  });

    // define method handle search data
  const handleSearchData = (e) => {
    e.preventDefault();
    // ketika tekan enter maka akan menjalankan method get dan url yang dituju
    get(`${url}?search=${data.search}`);
  } 
  return (
    <form onSubmit={handleSearchData}>
      <div className='relative'>
        <input type="text" 
        value={data.search} 
        onChange={e => setData('search', e.target.value)}
        className='py-2 px-4 pr-11 block w-full rounded-lg text-sm border focus:outline-hidden focus:outline-none focus:ring-0 focus:ring-gray-400 text-gray-700 bg-white border-gray-200 focus:border-gray-200'
        placeholder={placeholder}
        />

        <div className='absolute inset-y-0 right-0 flex items-center pointer-events-none pr-4'>
          <IconSearch size={18} strokeWidth={1.5} />
        </div>
      </div>
    </form>
  )
}

// arrow function = fungsi yang ada tanda panah nya
// const data = () => {}