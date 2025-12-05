"use client";
import { signOut } from "next-auth/react";
import Link from "next/link";
import React from "react";
import { Button } from "~/components/ui/button";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center overflow-y-scroll px-6 py-6">
      <nav className="flex w-full items-center pb-6">
        <p>1 credit left</p>
        <Link href={"/dashboard/pricing"}>
          <Button>Buy more</Button>
        </Link>

        <Button variant="ghost" onClick={() => signOut()}>
          Sign out
        </Button>
      </nav>
      {children}
    </div>
  );
}
