// call back function
// first of all , callback function ki jarurat kya hai , jabki sare kaam normal tarike se bhi kara sakta hu
// iska ye fayda hai , ki me code ko ek hi bar likhunga lekin  it can be used to more functions


// A callback function in JavaScript is a function that is passed as an argument to another function and is executed after the completion of that function's operation. It allows functions to run asynchronously or in a specific order.

// Characteristics of a Callback Function:-
// Passed as an argument: A callback is passed as an argument to another function.
// Executed later: It is invoked after some kind of action has been performed or after the parent function completes.

// call back Hell


// callback function:
// function fetchuser1(){
//     console.log("Fetching the user Detail.....")
//     setTimeout(()=>{
//      console.log("Data fetched succesfully");
//      const name = "Rohit";
//     //   Data fetched from backend
    
//     greet(name);
//     },2000)
// }

// function fetchuser2(){
//     console.log("Fetching the user Detail.....")
//     setTimeout(()=>{
//      console.log("Data fetched succesfully");
//      const name = "Rohit";
//     //   Data fetched from backend
    
//     meet(name);
//     },2000)
// } 


// function fetchuser(){
//     console.log("Fetching the user Detail.....")
//     setTimeout(()=>{
//      console.log("Data fetched succesfully");
//      const obj = {
//         name: "Rohit",
//         age:28,
//         city:"Delhi",
//      }
//     //   Data fetched from backend
    
//     greet(obj);
//     },2000)
// }


// function fetchuser1(){
//     console.log("Fetching the user Detail.....")
//     setTimeout(()=>{
//      console.log("Data fetched succesfully");
//      const obj = {
//         name: "Rohit",
//         age:28,
//         city:"Delhi",
//      }
//     //   Data fetched from backend
    
//     printAge(obj);
//     },2000)
// }

function greet(obj){
    console.log(`Hello ${obj.name}`);
}

// fetchuser();
// fetchuser1();


function meet(obj){
    console.log(`Hello ${obj.name}, I will meet you in Delhi`);
}

function edit(obj){
    console.log(`Edit ${obj.name}, of the user`)
}

function printAge(obj){
    console.log(`User ${obj.age}`)
}

// fetchuser(greet);
// fetchuser(meet);
// fetchuser(greet);
// fetchuser(edit);


//  User data fectch: 
// {
//         name: "Rohit",
//         age:28,
//         city:"Delhi",
//  }
// 1: greet
// 2: meet
// 3: edit
// 4: age

function fetchdata(callback){
    console.log("Fetched info of user");

    setTimeout(()=>{
      console.log("User detail fetched succesfully");
      const obj = {
                name: "Rohit",
                age:28,
                city:"Delhi",
         }

        callback(obj);
    },2000)
}

fetchdata(edit);
  




