import { auth } from "@/auth"
import UserAvatar from "@/components/UserAvatar";
import { SignOut } from "@/components/signout-button";
export default async function DashboardPage() {
 
  return (
    <div>
		<h1>Dashboard Page</h1>
		<SignOut />
		<UserAvatar />
	  
    </div>
  )
}
	