import React from 'react'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'

function TopNav() {

  const navigate = useNavigate()

  return (
    <div className='sticky top-0 z-50 h-16 w-full bg-background border-b border-border px-6 hover:cursor-pointer m-0 flex items-center justify-between'>
        <div className='font-semibold text-foreground' onClick={()=>navigate("/")}>Stockflow</div>
        <Button className="cursor-pointer" onClick={()=>navigate("/login")}>Login</Button>
    </div>
  )
}

export default TopNav