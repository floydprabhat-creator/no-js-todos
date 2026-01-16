import React from 'react';
import InputField from './Components/InputField';
import {addTodo} from '../api/actions/actions.js';

function page() {

  const formFields = [
    {
      inputType: 'text',
      placeholder: 'Enter creator name',
      label: 'creator :',
      name: 'creator',
      id: '#01'
    },
    {
      inputType: 'text',
      placeholder: 'Enter title',
      label: 'title :',
      name:'title',
      id: '#02'
    },
  ]

  return (
    <main className='w-full min-h-screen grid place-items-center'>

      <section className='w-1/2'>

        <form action={addTodo} className='w-full px-6'>

          {formFields.map((field) => (
            <InputField key={field.id} label={field.label} inputName={field.name} placeholder={field.placeholder} inputType={field.inputType} InputId={field.id} />
          ))}

          <div className='p-2'>
            <label className='uppercase tracking-wider font-bold pl-1'>Description :</label>
            <textarea name='description' className='w-full mt-2 py-3.5 px-3 text-sm transition-all duration-300 bg-transparent focus:outline-none placeholder:text-gray-400 text-white border border-gray-400 hover:border-gray-300 rounded-xl' rows={5} />
          </div>

          <button className='m-2 py-2 px-4 rounded-xl bg-amber-50 text-black tracking-wider uppercase font-bold cursor-pointer' type='submit'>submit</button>

        </form>

      </section>

    </main>
  )
}

export default page;