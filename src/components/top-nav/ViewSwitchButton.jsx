import React from 'react'
import { Button } from '../ui/button'
import { useLocation } from 'react-router-dom'
import { ArrowLeftRight } from 'lucide-react'

function ViewSwitchButton() {

    const { pathname } = useLocation()
    const isFDOView = pathname.startsWith("/fdo")

  return (
    <Button
        type="button"
        variant='outline'
        aria-label={`Switch to ${isFDOView ? "Warehouse" : "FDO"} view`}
        title={`Switch to ${isFDOView ? "Warehouse" : "FDO"} view`}
        onClick={()=>window.location.replace(isFDOView ? "/" : "/fdo")}
        className="gap-2 rounded-lg border-border bg-white px-2.5 text-sm font-semibold text-slate-700"
    >
        <span aria-hidden="true" className='size-2.5 rounded-full bg-amber-500'></span>
        <span className="hidden sm:inline">{isFDOView ? "FDO view" : "SM view"}</span>
        <span className="sm:hidden">{isFDOView ? "FDO" : "SM"}</span>
        <ArrowLeftRight aria-hidden="true" className="size-4"/>
    </Button>
  )
}

export default ViewSwitchButton