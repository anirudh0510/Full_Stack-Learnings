
// function

function greet(){
    console.log("Hello , my name is anirudh chauahan");
    console.log("Hello , my name is Rajput Don");
}
greet();

// add program
function sum(number1,number2){
    console.log(number1+number2);
}
sum(45,67);
sum(234,453);

//multiply
function mult(n1,n2){
    return n1*n2;
}
let result=mult(34,65);
console.log(result);


//also can be saved in a variable
const funn=function(){
    console.log("asdhjkbasjds,bn,sjkn");
}


// arrow function
const funnc=()=>{
    console.log("ye ek naya tareeka hai function banane ka");
}
funnc();

// rest operator
const ssu=function(...number){

}

let obj = {
    name: "Rohit",
    age:30,
    amount:420,
}

// const {name , amount} = obj;
// console.log(name,amount);
// Homework pass by value or pass by reference

// function fun({name, amount}){
//    console.log(name , amount);
// }

// fun(obj);

// function love(obj1){
//     console.log(obj1);
// }

// love(obj);


let obj1 = {
    a:1,
    b:2,
}

let obj2 = {
    c:1,
    d:2,
}


obj2 = Object.create(obj1);

// obj2.__proto__ = obj1;
// console.log(obj2.__proto__)



