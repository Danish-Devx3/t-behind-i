import React from 'react'
import {useSession} from "next-auth/react"
import { auth } from '~/server/auth'
import { redirect } from 'next/navigation'
import Login from '~/components/login'

export default async function page() {

    const serverSession = await auth()
    if (serverSession?.user){
        redirect("/dashboard");
    }

  return (
    <>
     <Login/>
    </>
  )
}
