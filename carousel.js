(() => {
 const track=document.getElementById('carousel3d');
 if(!track) return;
 const cards=[...track.querySelectorAll('.carousel3d-card')];
 const dots=document.getElementById('carouselDots');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let active=0,timer=null;
 cards.forEach((card,i)=>{card.style.setProperty('--i',i);const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label','Slayd '+(i+1));dot.addEventListener('click',()=>go(i));dots.appendChild(dot)});
 function go(index){active=(index+cards.length)%cards.length;track.style.transform='rotateY('+(-active*72)+'deg)';[...dots.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===active)));cards.forEach((card,i)=>{card.style.filter=i===active?'brightness(1)':'brightness(.65)';card.setAttribute('aria-hidden',String(i!==active))})}
 function stop(){if(timer){clearInterval(timer);timer=null}}
 function start(){stop();if(!reduced)timer=setInterval(()=>go(active+1),4500)}
 document.getElementById('carouselPrev')?.addEventListener('click',()=>{go(active-1);start()});
 document.getElementById('carouselNext')?.addEventListener('click',()=>{go(active+1);start()});
 track.addEventListener('mouseenter',stop);track.addEventListener('mouseleave',start);
 track.addEventListener('focusin',stop);track.addEventListener('focusout',start);
 go(0);start();
})();