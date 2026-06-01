
//Promises :
/*States Of Promises:
    1.resolve
    2.reject
    3.pending
    */

    //APPROACH :1 
    
const prom1 = new Promise ((resolve,reject)=>{
let payment = true;
if(payment){
    resolve("Tr done")
}else{
    reject("Tr fails")
}
})

//console.log(prom1)
prom1.then((res)=>console.log(res)).catch((err)=>console.log(err))
    .finally(()=>console.log('This is Finally'))