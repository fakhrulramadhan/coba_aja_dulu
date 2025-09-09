import React from "react";
import Select from "react-select";

// component seperti reusable widget lagi di flutter
export default function Select2({options, onChange, placeholder, defaultOptions}) {
  
    // buat custom styles (css)
    const customStyles = {
        control: (provided, state) => ({
            ...provided, 
            borderColor: state.isFocused ? '#4CAF50' : '#ccc', //warna border saat fokus
            boxShadow: state.isFocused ? '0 0 5px rgba(76, 175, 80, 0.5)' : 'none',
            outline: 'none', //menghilangkan garis file
            '&hover' : {
                borderColor: '#4CAF50'
            },
        }),
    };
  
    return (
     <Select
        options={options}
        onChange={onchange}
        className="basic-multi-select"
        defaultValue={defaultOptions || null} //set nilai default
        classNamePrefix="select"
        placeholder={placeholder || "Pilih Opsi"}
        isMulti //aktifkan fitur multiple select
        styles={customStyles}
     />
        
  )
}

// kalau di html biasa seperti ini
{/* <select>
    <option>Select Dropdown</option>
    <option>Pilihan 1</option>
    <option>Pilihan 2</option>
    <option>Pilihan 3</option>
</select> */}