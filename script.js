const desktop=document.querySelector('.window');
const menu=document.querySelector('.context-menu')
const stBtn=document.querySelector('.start-btn');
const stMenu=document.querySelector('.start-menu');

stBtn.addEventListener('click',(e)=>{
      e.preventDefault();
      if(stMenu.style.display==='block'){
          stMenu.style.display='none';
      }else{
          stMenu.style.display='block';
      }
});

document.addEventListener('click',(e)=>{
    stBtn.style.display='block';
});

desktop.addEventListener('contextmenu',(e)=>{
    e.preventDefault();

    let x=e.clientX;
    let y=e.clientY;

    menu.style.left=x+'px';
    menu.style.top=y+'px';
    menu.style.display='block';
});

document.addEventListener('click',()=>{
    menu.style.display='none';
});
