let temperature = 22;
let weather = temperature>=40 ? "Too Hot" :
	      temperature>=30 ? "Hot" :
	      temperature>=20 ? "Average" :
	      temperature>=10 ? "Cold" : "Freeze";

console.log(`Temperature is ${temperature}, so I am feeling ${weather}`);