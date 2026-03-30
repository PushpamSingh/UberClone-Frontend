import React from 'react'
import { Outlet } from 'react-router-dom'

function RootLayout() {
  return (
    <div className='max-h-200 max-w-150 mx-auto'>
      <header>
      </header>
      <main className='h-full w-full'>
        <Outlet/>
      </main>
    </div>
  )
}

export default RootLayout
