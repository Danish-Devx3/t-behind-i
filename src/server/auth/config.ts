import { PrismaAdapter } from "@auth/prisma-adapter";
import { type DefaultSession, type NextAuthConfig } from "next-auth";
import Credential from "next-auth/providers/credentials";
import { loginSchema } from "~/schemas/auth";

import { db } from "~/server/db";
import bcrypt from "bcryptjs";
import { any, ZodArray } from "zod";

/**
 * Module augmentation for `next-auth` types. Allows us to add custom properties to the `session`
 * object and keep type safety.
 *
 * @see https://next-auth.js.org/getting-started/typescript#module-augmentation
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      // ...other properties
      // role: UserRole;
    } & DefaultSession["user"];
  }

  // interface User {
  //   // ...other properties
  //   // role: UserRole;
  // }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
  }
}

// export const authOptions: NextAuthO = {
//   callbacks: {
//     jwt({token, user}){
      
//     }
//   }
// };


/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authConfig = {
  providers: [
    Credential({
      credentials: {
        email: {},
        password: {}
      },
      async authorize(credentials){
        try {
          const {email, password} = await loginSchema.parseAsync(credentials);

          const user = await db.user.findUnique({
            where: {
              email: email
            }
          })

          
          if(!user){
            throw new Error("User not found")
          }

          const validPassword = await bcrypt.compare(password, user.password);

          if(!validPassword){
            return null;
          }

          return user
        } catch (error) {
          if(error instanceof ZodArray){
            return null
          }
        }

        return null
      }
    }),
    /**
     * ...add more providers here.
     *
     * Most other providers require a bit more work than the Discord provider. For example, the
     * GitHub provider requires you to add the `refresh_token_expires_in` field to the Account
     * model. Refer to the NextAuth.js docs for the provider you want to use. Example:
     *
     * @see https://next-auth.js.org/providers/github
     */
  ],

    

  session: {
    strategy: "jwt",
  },


  pages: {
    signIn: "/login",
  },
  adapter: PrismaAdapter(db as unknown as import("@prisma/client").PrismaClient),
  
  callbacks: {
    jwt: ({token, user})=>{
      if(user){
        token.id = user.id
      }

      return token;
    },

    session: ({ session, token }) => {
      session.user.id= token.id as string
      return session;
    },

    
  },
} satisfies NextAuthConfig;
