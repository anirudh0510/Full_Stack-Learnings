const button=document.querySelector('button');

button.addEventListener('click',()=>{

    //read the data
    const input1=document.getElementById("first");
    const number1=Number(input1.value);       //hame sare data string me milte hain tooo , haamra pehla akam hota hai to convert them into value(integer)

    const input2=document.getElementById("second");
    const number2=Number(input2.value);

    // ..add the readings and display
    const result=number1+number2;
    const re=document.getElementById('result');
    re.textContent="Result: "+result;
})