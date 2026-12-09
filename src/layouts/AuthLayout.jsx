import React from 'react'

function AuthLayout({Children}) {
  return (
    <div className='min-h-screen bg-muted/50 flex items-center justify-center'>
        {Children}
    </div>
  )
}

export default AuthLayout