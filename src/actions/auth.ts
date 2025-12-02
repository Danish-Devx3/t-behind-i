"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { loginSchema } from "~/schemas/auth";
import { db } from "~/server/db";

export const signUp = async (email: string, password: string) => {
    // Here you would typically interact with your database to create a new user
    const isValid = loginSchema.safeParse({ email, password });
    if (!isValid.success) {
        return "Invalid email or password format";
    }

    const user = await db.user.findUnique({
        where: {
            email
        },
    });

    if (user) {
        return "User already exists";
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await db.user.create({
        data: {
            email,
            password: hashedPassword, // In a real application, make sure to hash the password before storing it
        },
    });

    redirect("/login");

}