import React from 'react'

// <> </> namanya fragment (react), props = properties, di react className = class
export default function Input({label,type, className, errors, ...props}) {
  return (
    <>
    {/* jarak antar kolom 2 */}
    <div className='flex flex-col gap-2'>
      <label for= "" className='text-gray-600 text-sm'>
       {/* param label (teks) pakai kurawal */}
        {label}
      </label>
      {/* inputan teks */}
      <input 
      type={type}
      className={`w-full py-2 border text-sm rounded-md focus:outline-none focus:ring-0 bg-white text-gray-700 focus:border-gray-200 border-gray-200 border-gray-200 ${className}`}
      {...props}
      />

      {errors && (
        <small className='text-xs text-red-500'>{errors}</small>
      )}
    </div>
    </>
  )
}
