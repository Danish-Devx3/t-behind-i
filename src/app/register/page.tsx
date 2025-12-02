
import { redirect } from 'next/navigation';
import React from 'react'
import { auth } from '~/server/auth';

async function Page() {
    const serverSession = await auth();

    if (serverSession?.user){
        redirect("/dashboard");
    }
  return (
    <div>
      
    </div>
  )
}

export default Page
