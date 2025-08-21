import { getAdmin } from "@/actions/getLogin";
import adminJson from "@/lib/admin.json";

export default async function AdminPage() {
	console.log(adminJson)
	// const admins = JSON.parse(JSON.stringify(adminJson));
	// return admins;
	// let data = await fetch('http://localhost:3001/lib/admin.json')
	// let list = data.json()
	let admins = Object.values(adminJson)
	let mapAdmnins = admins.map(item => item);
	console.log(mapAdmnins);
  return (
	<div>
	  <h1>Admin Page</h1>
	  {
		 mapAdmnins.map((admin) => (
			<p key={admin.id}>{admin.name}</p>
			
		 ))
		 
	  }
	</div>
  )
}