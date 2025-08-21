"use server";
import adminJson from "@/lib/admin.json";

import { LoginSchema, loginSchema } from "@/schema/login";
import { signIn } from "@/auth";

export const aksiLogin = async (formData: FormData) => {
	const email = formData['email'] as string
	const password = formData['password'] as string
	
	console.log(password)
}
/*
export const login = async (formData: LoginSchema) => {
	const email = formData['email'] as string
	const password = formData['password'] as string
	
	const validatedFields = loginSchema.safeParse({
		email: formData.email as string,
		password: formData.password as string
	})
	
	if (!validatedFields.success) {
		return {
			errors: validatedFields.error.flatten().fieldErrors,
			message: 'Login field. Please check your input.'
		}
	}
	
	try {
		const result = await signIn('credentials', {
			redirect: false,
			callbackUrl: '/setup',
			email,
			password
		})
		
		if (result?.error) {
			return { error : 'Invalid email or password' }
		} else {
			return { success : 'Login successfully' }
		}
	} catch {
		return { error : 'Login failed' }
	}	
}
*/
export function getUserByEmail(email) {
	const foundItem = adminJson.rootjson.find(item => item.email === email)
	console.log(foundItem);
}

/*
export const getUserByEmail2 = (email) => {
	const found = users.find(user => user.email === email)
	return found;
}
*/