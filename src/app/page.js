'use client'

import React from 'react';
import InputField from './Components/InputField';

function page() {

  const formFields = [
    {
      inputType: 'text',
      placeholder: 'Enter creator name',
      label: 'creator :',
      id: '#01'
    },
    {
      inputType: 'text',
      placeholder: 'Enter title',
      label: 'title :',
      id: '#02'
    },
  ]

const handleFormSubmit = ()=>{
  console.log("Form submited");
}

  return (
    <main className='w-full min-h-screen grid place-items-center'>

      <section className='w-1/2'> 

      <form method='POST' onSubmit={handleFormSubmit} className='w-full px-6'>

        {formFields.map((field) => (
          <InputField key={field.id} label={field.label} placeholder={field.placeholder} inputType={field.inputType} InputId={field.id} />
        ))}

        <div className='p-2'>
          <label className='uppercase tracking-wider font-bold pl-1'>Description :</label>
          <textarea className='w-full mt-2 py-3.5 px-3 text-sm transition-all duration-300 bg-transparent focus:outline-none placeholder:text-gray-400 text-white border border-gray-400 hover:border-gray-300 rounded-xl' rows={5} />
        </div>

        <button className='m-2 py-2 px-4 rounded-xl bg-amber-50 text-black tracking-wider uppercase font-bold cursor-pointer' name='description' type='submit'>submit</button>

      </form>

      </section>

    </main>
  )
}

export default page;