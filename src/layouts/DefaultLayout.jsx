import Sidebar from '../components/sidebar/Sidebar'
import TopNav from '../components/top-nav/TopNav'
import React from 'react'

function DefaultLayout({children}) {
  return (
    <div className='flex flex-row min-h-screen'>
        <Sidebar/>
       
        <div className='flex-1 bg-gray-100'>
            <TopNav/>
            <div className='px-30 py-5'>               
                {children}
            </div>
        </div>
    </div>
  )
}

export default DefaultLayout