import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { CSS3DRenderer, CSS3DObject } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/renderers/CSS3DRenderer.js';

const products=(window.NEXT_SHOP_PRODUCTS||[]).map((p,i)=>({
 name:p.name||'Mahsulot',category:p.category||'Mahsulot',price:p.price||'Narx ko‘rsatilmagan',
 image:p.image||'',index:i
}));
const wrap=document.getElementById('threeCarouselWrap');
const canvas=document.getElementById('carousel3dCanvas');
if(!wrap||!products.length){console.error('3D carousel: mahsulotlar yoki konteyner topilmadi');}
else {
 if(canvas) canvas.style.display='none';
 const style=document.createElement('style');
 style.textContent=`
 .css3d-stage{position:absolute!important;inset:0;width:100%;height:100%;overflow:hidden}
 .css3d-stage>div{width:100%;height:100%}
 .ns3d-card{width:245px;height:330px;border-radius:18px;overflow:hidden;box-sizing:border-box;position:relative;background:linear-gradient(150deg,#142b43,#07111f 78%);border:1px solid #00dff588;box-shadow:0 18px 48px #0009,0 0 24px #00dff51b;color:#f7fbff;font-family:Arial,sans-serif;backface-visibility:hidden}
 .ns3d-card:after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:18px;box-shadow:inset 0 0 0 1px #ffffff0c}
 .ns3d-card .ns3d-image{height:205px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse,#253e54,#101b2a 72%);overflow:hidden}
 .ns3d-card img{width:100%;height:100%;object-fit:contain;display:block}
 .ns3d-card .ns3d-fallback{display:none;align-items:center;justify-content:center;width:100%;height:100%;font-size:65px;background:linear-gradient(140deg,#142b43,#07111f)}
 .ns3d-card .ns3d-info{padding:13px 15px 14px}
 .ns3d-card .ns3d-category{color:#00eaff;font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;margin-bottom:7px}
 .ns3d-card .ns3d-name{font-size:17px;line-height:1.25;font-weight:800;min-height:42px;display:flex;align-items:center}
 .ns3d-card .ns3d-price{font-size:14px;font-weight:800;color:#d6e5f2;margin-top:7px}
 .ns3d-card.ns3d-active{border-color:#00eaff;box-shadow:0 22px 65px #000b,0 0 30px #00dff52b}
 .ns3d-stage-ring{position:absolute;left:50%;top:72%;width:min(68%,650px);height:65px;border:1px solid #00eaff77;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 0 25px #00eaff12}
 @media(max-width:600px){.ns3d-card{width:205px;height:290px}.ns3d-card .ns3d-image{height:170px}.ns3d-card .ns3d-info{padding:10px 12px}.ns3d-card .ns3d-name{font-size:15px;min-height:36px}.ns3d-card .ns3d-price{font-size:13px}}
 `;
 document.head.appendChild(style);
 const stage=document.createElement('div');stage.className='css3d-stage';wrap.appendChild(stage);
 const ring=document.createElement('div');ring.className='ns3d-stage-ring';stage.appendChild(ring);
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(42,1,1,3000);camera.position.set(0,0,1050);
 const renderer=new CSS3DRenderer();renderer.setSize(wrap.clientWidth,wrap.clientHeight);renderer.domElement.style.position='absolute';renderer.domElement.style.inset='0';renderer.domElement.style.zIndex='1';renderer.domElement.style.overflow='hidden';stage.appendChild(renderer.domElement);
 const group=new THREE.Group();scene.add(group);
 const objects=[];
 let active=0,dragging=false,startX=0,deltaX=0,paused=false,elapsed=0;
 function makeCard(p){
  const el=document.createElement('article');el.className='ns3d-card';
  const imageBox=document.createElement('div');imageBox.className='ns3d-image';
  const img=document.createElement('img');img.src=p.image;img.alt=p.name;img.loading='eager';img.decoding='async';
  img.onerror=()=>{img.style.display='none';fallback.style.display='flex'};
  const fallback=document.createElement('div');fallback.className='ns3d-fallback';fallback.textContent=/kross|shoes|oyoq/i.test(p.name)?'👟':/telefon|iphone|samsung/i.test(p.name)?'📱':/shim|futbolka|ko‘ylak|kiyim|kurtka|huddi/i.test(p.name)?'👕':'🛍️';
  imageBox.append(img,fallback);
  const info=document.createElement('div');info.className='ns3d-info';
  const category=document.createElement('div');category.className='ns3d-category';category.textContent=p.category;
  const name=document.createElement('div');name.className='ns3d-name';name.textContent=p.name;
  const price=document.createElement('div');price.className='ns3d-price';price.textContent=p.price;
  info.append(category,name,price);el.append(imageBox,info);
  const obj=new CSS3DObject(el);obj.userData.product=p;return obj;
 }
 products.forEach(p=>{const obj=makeCard(p);group.add(obj);objects.push(obj)});
 const dots=document.getElementById('carouselDots');
 if(dots){dots.replaceChildren();products.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Mahsulot '+(i+1));b.addEventListener('click',()=>select(i));dots.appendChild(b)})}
 function updatePositions(){
  const count=objects.length;
  objects.forEach((obj,i)=>{
   let offset=i-active;
   while(offset>count/2)offset-=count;
   while(offset< -count/2)offset+=count;
   const angle=offset*.62;
   obj.position.set(Math.sin(angle)*340,Math.sin(angle*1.4)*18,Math.cos(angle)*150-30);
   obj.rotation.set(0,-angle*.68,0);
   const scale=offset===0?1.12:Math.max(.72, .84-Math.abs(offset)*.015);
   obj.scale.setScalar(scale);
   obj.element.style.opacity=Math.abs(offset)>3?'.48':'1';
   obj.element.classList.toggle('ns3d-active',offset===0);
   obj.element.style.pointerEvents=Math.abs(offset)<=1?'auto':'none';
  });
 }
 function updateInfo(){
  const p=products[active];
  const cat=document.getElementById('threeProductCategory'),name=document.getElementById('threeProductName'),price=document.getElementById('threeProductPrice');
  if(cat)cat.textContent=String(p.category).toUpperCase();if(name)name.textContent=p.name;if(price)price.textContent=p.price;
  if(dots)[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));
 }
 function select(i){active=(i+products.length)%products.length;elapsed=0;updatePositions();updateInfo()}
 document.getElementById('carouselPrev')?.addEventListener('click',()=>select(active-1));
 document.getElementById('carouselNext')?.addEventListener('click',()=>select(active+1));
 renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;deltaX=0;paused=true;renderer.domElement.setPointerCapture?.(e.pointerId)});
 renderer.domElement.addEventListener('pointermove',e=>{if(dragging)deltaX=e.clientX-startX});
 function endDrag(){if(!dragging)return;dragging=false;if(Math.abs(deltaX)>28)select(active+(deltaX<0?1:-1));paused=false}
 renderer.domElement.addEventListener('pointerup',endDrag);renderer.domElement.addEventListener('pointercancel',endDrag);
 wrap.addEventListener('mouseenter',()=>paused=true);wrap.addEventListener('mouseleave',()=>paused=false);
 function resize(){const w=Math.max(320,wrap.clientWidth),h=Math.max(300,wrap.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.position.z=w<560?1150:w<900?1080:1050;camera.updateProjectionMatrix()}
 const ro=new ResizeObserver(resize);ro.observe(wrap);resize();updatePositions();updateInfo();
 let last=performance.now();
 function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.05);last=now;if(!paused&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){elapsed+=dt;if(elapsed>5.2)select(active+1);group.rotation.y=Math.sin(now*.00025)*.018}renderer.render(scene,camera)}
 requestAnimationFrame(animate);
 document.addEventListener('visibilitychange',()=>{paused=document.hidden});
}
