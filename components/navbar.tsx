import Link from "next/link";
//import { Button } from "@/components/ui/button";
import { auth } from "@/auth";
import { handleSignOut } from "@/actions/authActions";

export default async function Navbar() {
	const session = await auth();
	console.log({ session });
	return (
		<nav>
			<Link href="/">Auth.js</Link>
			{!session ? (
				<Link href="/auth/signin">
					<button>Sign In</button>
				</Link>
			) : (
				<form action={handleSignOut}>
					<button>Sign Out</button>
				</form>
			)}
		</nav>
	)
}