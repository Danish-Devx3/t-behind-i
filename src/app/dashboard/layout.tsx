import React from 'react'

export default function layout({children}: {children: React.ReactNode}) {
  return (
    <div className='flex flex-col min-h-screen w-full items-center overflow-y-scroll px-6 py-6 '>
      {children}
    </div>
  )
}
