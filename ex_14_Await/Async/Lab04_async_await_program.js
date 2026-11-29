let apiCall=(name)=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
           resolve(`${name} :"Pass"`);
        },1000)
    })
}

let apiPromise = async ()=>{
	console.log(await apiCall("Login"));
	console.log(await apiCall("Dashboard"));
	console.log(await apiCall("Logout"));
}

apiPromise();