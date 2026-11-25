import React from 'react'



export default function FormsErrors({children}: {children: React.ReactNode}) {
  return (
    <p className='text-red-500 text-sm mt-1'>
   {children}
    </p>
  )
}
