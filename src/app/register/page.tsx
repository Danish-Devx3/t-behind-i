
import { redirect } from 'next/navigation';
import React from 'react'
import Register from '~/components/register';
import { auth } from '~/server/auth';

async function Page() {
    const serverSession = await auth();

    if (serverSession?.user){
        redirect("/dashboard");
    }
  return (
    <>
      <Register />
    </>
  )
}

export default Page
