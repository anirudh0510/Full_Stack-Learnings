//how to create object
const obj={
    name:"Anirudh",
    account_balance:22000,
    gender:"purush",
    age:19,
    1:8345757896,
}
console.log(obj);
console.log(obj.name);
console.log(obj["account_balance"]);
console.log(obj[1]);


// second  method to create object
const person=new Object();
// in this also we can do property add , delete , modify
person.name="Putin";
person.gender=55;
console.log(person);
delete person.age;

//third method to create an object
class People{
    constructor(name,age,gender){
        this.name=name;
        this.age=age;
        this.gender=gender;
    }
}
let per1=new People("rohit",20,"Male");
let per2=new People("Ankita",20,"Female"); 
console.log(per1);
console.log(per2);

//keys,object
const arr=Object.keys(obj);
const arr1=Object.values(obj);
console.log(arr);
console.log(arr1);

// Keys;value
const arr2=Object.entries(obj);
console.log(arr2);

// assign usecase
const obj1={a:1,b:2,c:3};
const obj2={a:11,b:22,c:33};
const obj3=Object.assign({},obj1,obj2);
console.log(obj3,obj2);
