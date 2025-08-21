import NextAuth from "next-auth";

import authConfig from "@/auth.config"; 

export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
	  signIn: "/auth/signin",
	  error: "/auth/error",
  },
  callbacks: {
	  // 6. mengolah callbacks dan session
	  jwt({token, user}) {
		  if (user) {
			  token.id = user.id;
			  token.email = user.email
			  // token.username = user.usernme;
		  }
		  return token;
	  },
	  session({ session, token }) {
		  session.user.id = token.id as string;
		  session.user.email = token.email as string;
		  //session.user.username = token.username as string;
		  return session;
	  },
  },
  session: {
	strategy: 'jwt'  
  },
  ...authConfig
})