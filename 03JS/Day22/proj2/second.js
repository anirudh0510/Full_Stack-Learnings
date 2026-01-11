document.body.addEventListener("click",(event)=>{
    const circle=document.createElement('div')
    circle.className='circle';

    circle.textContent='HI';

    const x=event.clientX;
    const y=event.clientY;
    circle.style.left=`${x-25}px`;
    circle.style.top=`${y-25}px`;
    
    
    document.body.appendChild(circle);

    const color=['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'cyan', 'brown', 'magenta'];
    circle.style.backgroundColor=color[Math.floor(Math.random()*color.length)];

    setTimeout(()=>{
        circle.remove();
    },5000)
})