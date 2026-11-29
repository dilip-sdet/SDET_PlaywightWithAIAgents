let hasStatus = (...codes)=>{
    let errorstatus = codes.some(status => status>=400);
    console.log(errorstatus);
}

let responseCode=[200,201,400]
hasStatus(...responseCode);