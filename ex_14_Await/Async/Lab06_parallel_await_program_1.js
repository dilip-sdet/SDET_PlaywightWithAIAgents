let apiCall=(name)=>{
	return new Promise((resolve,reject)=>{
	setTimeout(()=>{
		resolve(`${name} : "Pass"`);
},10000)
})
}

let parallelTest = async ()=>{
	console.log("Testing is started");
	let start = Date.now();
	let [r1,r2,r3] = await Promise.all([apiCall("Login"), apiCall("Dashboard"), apiCall("Logout")])
	console.log(r1);
	console.log(r2);
	console.log(r3);
	console.log("Time: ~" + (Date.now() - start) + "ms")
}

parallelTest();
