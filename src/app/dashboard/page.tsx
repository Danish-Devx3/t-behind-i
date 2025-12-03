'use client'

import { signOut } from 'next-auth/react'
import React from 'react'
import { Button } from '~/components/ui/button'

function Page() {
  return (
    <div>
      <Button onClick={async()=>{
        await signOut()
      }}>LogOut</Button>
    </div>
  )
}

export default Page
