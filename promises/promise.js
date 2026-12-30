// let promise=new Promise((resolve,reject) => {
//     console.log("I am a new promise")
// });
// resolve("sucessfuly executed");
// reject("reject your request");

// function GetData(dataId)
// {
//     retuen new Promise((resolve, reject)=> {
//         setTimeout(()=>{
//             console.log("data",dataId);
//             resolve("sucessfull");
//         } , 8000);  // ye 8 second me data ko sucessecfully resolve or execute karega
    
//     });
// }
// let r=GetData(123);

...

// const GetPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("i am a promise"); //agr data mila to resolve call hoga nhi to reject hoga
//         resolve("successful");
//         reject("network error");
//     });
// };


// let promise=GetPromise();
// promise.then(()=>{
//     console.log("promise is fi=ullfilled");
// });
// promise.catch(()=>{
//     console.log("network is not working properly")
// });

    //promise chain
   function GetData(dataId){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("data", dataId);
            resolve("success");
        },3000);
    });
}
GetData(1)
.then((res)=>{
    return GetData(2);})
.then((res)=>{
    return GetData(3);})
.then((res)=>{
    return GetData(4);})

    function Api(){
        return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("weatherData, i found");
            resolve(200);
        },3000);
    });
    }

    // await Api();error because it works with async function.
    async function gateweatherData(){
        await Api();
        await Api();

    }
    gateweatherData();











