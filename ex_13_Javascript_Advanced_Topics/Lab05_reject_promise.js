let apiCall = new Promise(function(resolve,reject){
    //reject({page: "404 Page"})
    resolve("{page: 200 status code}")
})
apiCall.then(function(response){
    console.log(response)
}).catch(function(error){
    console.log(error);
}).finally(function(){
    console.log("I will fix the issue")
})

