import { BarChart3 } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function SidebarHeader({header}) {
  const navigate = useNavigate()
  return (
    <div className='flex gap-3 h-16 items-center px-5 border-b border-border cursor-pointer' onClick={()=>navigate("/")}>
      <div className='flex items-center justify-center rounded-lg size-8 bg-orange-500 shadow-sm text-white'>
        <BarChart3 className='size-4' strokeWidth={2.25}/>
      </div>
     
      <div className='leading-tight'>
        <p className='text-sm font-semibold text-foreground'>{header.title || "StockFlow"}</p>
        <p className='text-[11px] text-muted-foreground'>{header.subtitle || "Inventory Management"}</p>
      </div>
    </div>
  )
}

export default SidebarHeader