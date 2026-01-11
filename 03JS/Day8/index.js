const arr=[2,3,5,1,8,9,"Anirudh"];
console.log(arr[0]); // cant take -ve index
console.log(arr.at(0)); //at se bhi ham index ki value dekh sakte hain (latest feature) which also can take negative indexes

//length
console.log(arr.length);

const arr2=arr;
console.log(arr2);

const arr3=structuredClone(arr);
console.log(arr3);
console.log(arr==arr3);

//push
arr.push(30);
console.log(arr);

//pop (push and pop both remove and add element in last)
arr.pop();
console.log(arr);

//unshift , add element in start
arr.unshift(10);
console.log(arr);

//shift
arr.shift();
console.log(arr);

// delete element of a particular index
delete arr[0];
console.log(arr); //this have a disadvantage that it will delete element but not its space it will show <empty space>

//index , lastindexof
console.log(arr.indexOf(9));
console.log(arr.lastIndexOf(1));
console.log(arr.includes(90));


//slice
console.log(arr.slice(0,4));

//spice
console.log(arr2.splice(0,4));

//splice
console.log(arr3.splice(2,2));

//tostring
console.log(arr.toString());

//join
console.log(arr.join("*"));

//concat
let arr1=[2,4,3,5];
let arr4=[6,7,45,67];
let arr5=arr1.concat(arr2);
console.log(arr5);

//2D aray
let arr2d=[[1,2,3],[4,5,6],[7,8,9]];
console.log(arr2d);
console.log(arr2d[0]);
console.log(arr2d[0][2]);
let newl=arr2d.flat();//will convert 2d to 1d array 

//3D ar