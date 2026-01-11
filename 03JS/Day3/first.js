//non-primitive datatype
//array,object,function

// array
let arr=[10,20,50];
console.log(arr);
console.log(typeof arr);

//object
//key:value pair
let obj={user_name:"anirudh",age:19,acc_no:4352};
console.log(obj);

//function
let fun=function(){
    console.log("anirudh rajput army");
    return 20;

}
console.log(fun());


// Type conversion
// string to number
let account_balance="1000";
let num=Number(account_balance);
console.log(num);

// Boolean to number
let x=true;
console.log(Number(x));

// error case(NAN(not a number))
let account="1000rs";
let numm=Number(account);
console.log(numm);

// conversion into String
let ab=200;
console.log(String(ab));
let ax=true;
console.log(String(ax));

// just like this conversion into boolean is also possible in the same way