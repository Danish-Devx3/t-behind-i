"use client";
import { ArrowBigLeft, ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "@radix-ui/react-label";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import type z from "zod";
import { registerSchema } from "~/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signUp } from "~/actions/auth";

type FormValues = z.infer<typeof registerSchema>;

function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
  });

  const router = useRouter();

  const onSubmit = async (data: FormValues) => {
    const err = await signUp(data.email, data.password);

    if (err) {
      toast.error("Wrong credentials", {
        description: err,
      });
    } else {
      toast.success("Account created successfully", {
        description: "You can now log in with your credentials.",
      });
    }
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col gap-2">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeft />
          <p>Go Back</p>
        </Link>

        <Card className="w-full min-w-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Sign in</CardTitle>
            <CardDescription>
              Enter your email and password to sign in.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
            <CardContent className="grid gap-2">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input type="email" id="email" placeholder="example@exaple.com" {...register("email")} />
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input type="password" id="password" {...register("password")} />
                {errors.password && <p className="text-red-500">{errors.password.message}</p>} 
              </div>

              <div className="grid gap-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input type="password" id="confirmPassword" {...register("confirmPassword")} />
                {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
              </div>
              
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button type="submit" className="w-full">
                Sign Up
              </Button>
              <Link href="/login">
                <Button variant="link">Already have an account?</Button>
              </Link>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Register;
