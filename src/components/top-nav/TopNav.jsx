import React from 'react'
import { Button } from '../ui/button'
import { useLocation, useNavigate } from 'react-router-dom'
import { routes } from '@/data/routes'
import ViewSwitchButton from './ViewSwitchButton'

function TopNav() {

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const pageTitle = routes.find(({ route }) => route === pathname)?.title;

  return (
    <header className='sticky top-0 z-50 h-16 w-full bg-background border-b border-border px-6 hover:cursor-pointer m-0 flex items-center justify-between'>
        {/* <div className='font-semibold text-foreground' onClick={()=>navigate("/")}>Stockflow</div> */}
        <h1 className="min-w-0 truncate font-semibold text-foreground">{pageTitle}</h1>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ViewSwitchButton/>
          <Button onClick={()=>navigate("/login")}>Login</Button>
          {/* <Button className="cursor-pointer" onClick={()=>navigate("/login")}>Login</Button> */}
        </div>
        
    </header>
  )
}

export default TopNav