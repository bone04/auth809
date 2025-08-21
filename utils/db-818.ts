import { Users } from "@/data/usersdb";
// import adminJson from "@/data/admin.json";

export function getUserFromDb(email, password) {
	// var item = array[0].result.filter(function(selection)){}
	//const ajsArr = Object.entries(adminJson);
	//const jsonArray = JSON.parse(adminJson);
	
	// const ambilUsers = 
	console.log("password", password);
	const result = Users.filter((user) => (
			user.email === email
			));
	// Return minimal user object session callback
	// mengubah array menjadi json
	
	// const ambilUser = (jsonUser[0])
	console.log("jsonResult =", result)
	const jsonUser = JSON.stringify(result);
	console.log("stringify", jsonUser)
	 
	if (Array.isArray(result)) {
		console.log("parse array")
	} else { console.log("bukan array")}
	console.log(result[0]);
	return result[0];
	
}