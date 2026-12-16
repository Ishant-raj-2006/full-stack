let doHomework = new Promise((resolve,reject)=>{
    let completed = false; // agr hame reject featers test krna hoga toh true false se replace krna hoga
   console.log("Starting the my HomeWork ");
   setTimeout(()=>{
    if(completed){
        // console.log("Home Work finished")
        resolve("Home Work finished")
    }
    else{
        reject(`Did't Finish Homework`)
    }
   },5000); // 5 sec only
})
doHomework.then(msg => console.log(msg)).catch(msg => console.log(msg))