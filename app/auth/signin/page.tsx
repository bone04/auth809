"use client"
import { signIn } from "next-auth/react"
import { handleCredentialsSignin, handleGithubSignin, } from "@/actions/authActions"; 
import { useState } from "react";

export default function SignIn() {
	const [globalError, setGlobalError] = useState<string>("");
	
  const credentialsAction = async (formData: FormData) => {
     try {
			// const email = formData.get("email");
			const password = formData.get("password");
			console.log("page", password);
            const result = await handleCredentialsSignin(formData);
            if (result?.message) {
                setGlobalError(result.message);
            }
        } catch (error) {
            console.log("An unexpected error occurred. Please try again.");
        }
  }
 
  return (
    <form action={credentialsAction}>
      <label htmlFor="credentials-email">
        Email
        <input type="email" id="credentials-email" name="email" />
      </label>
      <label htmlFor="credentials-password">
        Password
        <input type="password" id="credentials-password" name="password" />
      </label>
      <input type="submit" value="Sign In" />
    </form>
  )
}