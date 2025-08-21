import adminJson from "@/data/admin.json";

export default async function AdminPage() {
	
	console.log(adminJson);
	return (
		<div>
		  <h1>Admin Page</h1>
		  {
			 adminJson.roots.map((root) => (
				<p key={root.id}>{root.name} // {root.email}</p>
			 ))
			 
		  }		
		</div>
	)
}