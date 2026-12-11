import React from 'react'
import TopNav from '../components/top-nav/TopNav'
import Sidebar from '../components/sidebar/Sidebar'
import { sidebarHeaderFDO, sidebarNavFDO, sidebarProfileFDO } from '@/data/sidebar/sidebar-nav-fdo'

function FDOLayout({children}) {
  return (
    <div className='flex flex-row min-h-screen'>
        <Sidebar header={sidebarHeaderFDO} nav={sidebarNavFDO} profile={sidebarProfileFDO}/>
       
        <div className='flex-1 bg-gray-100'>
            <TopNav/>
            <div className='px-30 py-5'>               
                {children}
            </div>
        </div>
    </div>
  )
}

export default FDOLayout