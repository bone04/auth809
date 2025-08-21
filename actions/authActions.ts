"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

export async function handleCredentialsSignin(formData) {
	try {
		await signIn("credentials", { 
			email:formData.get("email"), 
			password:formData.get("password"), 
			redirectTo: "/" 
			});
	} catch (error) {
		if (error instanceof AuthError) {
			switch (error.type) {
				case 'credentialsSignin':
					return {
						message: 'Invalid credentials',
					}
				default:
					return {
						message: 'something went wrong.',
					}
			}
		}
		throw error;
	}
}

export async function handleGithubSignin() {
	await signIn("github", { redirectTo: "/" });
}

export async function handleSignOut() {
	await signOut();
}