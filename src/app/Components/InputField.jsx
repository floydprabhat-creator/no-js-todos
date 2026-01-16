import React from 'react'

function InputField({InputId, inputOnChange, inputType, placeholder, label, inputName, ...props}) {
  return (
    <div className='w-full p-2'>
        <label className='uppercase tracking-wider font-bold pl-1' htmlFor={InputId}>{label}</label>
        <input className='mt-2 w-full py-3.5 px-3 text-sm transition-all duration-300 bg-transparent focus:outline-none placeholder:text-gray-400 text-white border border-gray-400 hover:border-gray-300 rounded-xl' id={InputId} type={inputType} name={inputName} onChange={inputOnChange} {...props}/>
    </div>
  )
}

export default InputField;