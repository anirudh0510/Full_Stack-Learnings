//fetch() is a asynchronous task(means it take s some time to execute , not implemented imidiately)
 
const obj=fetch(`http://api.weatherapi.com/v1/current.json?key=5f7f072f79894b6e89e140111250301&q=Delhi&aqi=no`);
// console.log(obj);

 //ye upper wali comment ka out put ayega := Promise { <pending> };  (because it is an asynchronous task)

// setTimeout(()=>{
//     console.log(obj);
// },2000);

// but  above method also have its own issues , so we dont use it instead we use:-

// obj.then((data)=>{
//     console.log(data);
// })

//This obj is called promise
//promises ahve three statet(pending , resolve , reject)

//ye code tabhi chalega jab uss fetch ke andar value aa chuki hogi

// abb iske andar hame eroe milagaya , to usko handle karna bhi aana chahiye , usi catch wale method se

obj.then((response)=>{
    console.log(response);
     console.log(response.json());         //this is also a async task
}).catch((error)=>{
    console.log(error);
})


//promisies chaining
// obj
// .then(response=>response.json())
// .then(data=>console.log(data))
.catch((error)=>console.log(error));


