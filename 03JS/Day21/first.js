//  i want to create an element like an extra LI in the UL using  javascript 

// *****************************Creating element ********************************************

//crerated an element
const element=document.createElement('li');
element.innerHTML="TS";

// we have created but not attached it , now we will apppend in it 
const parent=document.getElementById("root");
parent.appendChild(element);
// parent.append(element);       appenchild and append does the same thing but the diff is that , append can give multiple entries but apendchild can only one


// ye kaam ham bar bar na karna pade to ham iska function bhi bana sakte hain , fir usse call karke karke add karte jayenge elements
// function attach(content){
//     const element=document.createElement('li');
// element.innerHTML=content;

// const parent=document.getElementById("root");
// parent.appendChild(element);
// };

//**********************Text Node********************************************** */

// we can also create text Node
const txxt=document.createTextNode("Hello behen ke lode");
const par=document.getElementById("root");
par.append(txxt);

//************************Attribute Node********************************************** */

const ele=document.createAttribute("id");
ele.value='first';

const current_list=document.querySelector('li');
current_list.setAttributeNode(ele);

// access to second list
const pa=document.getElementById("root");
pa.children[1].setAttributeNode(ele);

//************************** access attribute of element*************************/
const el=document.getElementById("root");
el.getAttribute("style");

// adding value to attribute
el.setAttribute("custom","20"); // ("custom"-> name of class,"20"->its value)

// removing getAttribute
el.removeAttribute("custom");

//********************************Add nodes to DOm********************* */
const pare=document.getElementById("root");
const elem=document.createElement('li');
elem=document.innerHTML='NS';

pare.prepend(elem);

const child2=pare.children[1];
pare.insertBefore(elem,child2);

// same atsk can be done with innerhtml also
pare.innerHTML+="<li>NODEJS</li>";
