import NextAuth from "next-auth"
import { ZodError } from "zod"
import Credentials from "next-auth/providers/credentials"
import { signInSchema } from "@/lib/zod"
// Your own logic for dealing with plaintext password strings; be careful!
//import { saltAndHashPassword } from "@/utils/password"
import { getUserFromDb } from "@/utils/db"
 
export default {
  
  providers: [
    Credentials({
		name: "Credentials",
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
			// 1. nol-kan user
          let user = null;
		  
		  // 2.validate Credentials
		  /*
		  const parsedCredentials = signInSchema.safeParse(credentials);
		  if (!parsedCredentials.success) {
			  console.error("Invalid credentials:", parsedCredentials.error.errors);
			  return null;
		  }
		  */
		  if (credentials === null) return null;
		  
		  // 3.get user
		  const { email, password } = credentials;
		user = await getUserFromDb(email, password)
		// 4. user data
		  /*
		  user ={
			  id: '1',
			  name: 'jojo@jojo.com',
			  password: "password",
			  role: "admin"			  
		  }
		  */
		  if (!user) {
			  console.log("Invalid kredentials");
			  return null;
		  }
		  // 5. user tersimpan
          return user
         
      },
    }),
  ],
} satisfies NextAuthConfig