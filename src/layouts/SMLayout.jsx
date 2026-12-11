import { sidebarHeaderSM, sidebarNavSM, sidebarProfileSM } from '@/data/sidebar/sidebar-nav-sm'
import Sidebar from '../components/sidebar/Sidebar'
import TopNav from '../components/top-nav/TopNav'
import React from 'react'

function SMLayout({children}) {
  return (
    <div className='flex flex-row min-h-screen'>
        <Sidebar header={sidebarHeaderSM} nav={sidebarNavSM} profile={sidebarProfileSM}/>
       
        <div className='flex-1 bg-gray-100'>
            <TopNav/>
            <div className='px-30 py-5'>               
                {children}
            </div>
        </div>
    </div>
  )
}

export default SMLayout