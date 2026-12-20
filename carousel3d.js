import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const accentColors=['#00dff5','#7c8cff','#ff8a65','#a78bfa','#55dfb2','#f5c451'];
const products=(window.NEXT_SHOP_PRODUCTS||[]).map((p,i)=>({
 name:p.name||'Mahsulot',
 category:p.category||'Mahsulot',
 price:p.price||'Narx ko‘rsatilmagan',
 image:p.image||'',
 accent:accentColors[i%accentColors.length]
}));
if(!products.length){
 const heading=document.querySelector('.showcase3d-heading p');
 if(heading) heading.textContent='Hozircha mahsulotlar ro‘yxati bo‘sh.';
 throw new Error('NEXT_SHOP_PRODUCTS topilmadi. script.js yuklanishini tekshiring.');
}
const wrap=document.getElementById('threeCarouselWrap');
const canvas=document.getElementById('carousel3dCanvas');
if(!wrap||!canvas) throw new Error('Three.js carousel canvas is missing');
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x081221,0.025);
const camera=new THREE.PerspectiveCamera(36,1,0.1,100);
camera.position.set(0,0.15,10.8);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.2;
scene.add(new THREE.HemisphereLight(0x9bdfff,0x11182b,2.2));
const keyLight=new THREE.PointLight(0x00dff5,35,24);keyLight.position.set(-4,3,5);scene.add(keyLight);
const rimLight=new THREE.PointLight(0x735bff,42,24);rimLight.position.set(4,1,-3);scene.add(rimLight);
const floor=new THREE.Mesh(new THREE.CircleGeometry(4.5,64),new THREE.MeshBasicMaterial({color:0x0b2337,transparent:true,opacity:.48,side:THREE.DoubleSide}));
floor.rotation.x=-Math.PI/2;floor.position.y=-2.3;floor.scale.set(1.7,1,0.5);scene.add(floor);
const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.012,8,120),new THREE.MeshBasicMaterial({color:0x00cfe8,transparent:true,opacity:.55}));
ring.rotation.x=Math.PI/2;ring.position.y=-1.85;ring.scale.set(1.5,1,0.65);scene.add(ring);
const group=new THREE.Group();scene.add(group);
const cards=[];
function cardTexture(p){
 const cv=document.createElement('canvas');cv.width=512;cv.height=700;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,512,700);g.addColorStop(0,'#213951');g.addColorStop(1,'#091321');x.fillStyle=g;x.fillRect(0,0,512,700);
 x.fillStyle=p.accent+'20';x.beginPath();x.arc(420,75,190,0,Math.PI*2);x.fill();
 x.strokeStyle=p.accent+'88';x.lineWidth=3;x.strokeRect(18,18,476,664);
 x.fillStyle='#dffaff';x.font='bold 26px Arial';x.fillText('NEXT SHOP AI',30,55);
 x.fillStyle=p.accent;x.font='bold 19px Arial';x.fillText(String(p.category).toUpperCase(),30,95);
 x.fillStyle='#fff';x.font='bold 30px Arial';x.textAlign='center';
 const words=String(p.name).split(' ');let line='';const lines=[];
 for(const word of words){const test=line?line+' '+word:word;if(x.measureText(test).width>450){lines.push(line);line=word}else line=test}if(line)lines.push(line);
 lines.slice(0,2).forEach((l,i)=>x.fillText(l,256,530+i*38));
 x.fillStyle=p.accent;x.font='bold 28px Arial';x.fillText(String(p.price),256,635);x.textAlign='left';
 const texture=new THREE.CanvasTexture(cv);texture.colorSpace=THREE.SRGBColorSpace;
 if(p.image){const image=new Image();image.crossOrigin='anonymous';image.onload=()=>{try{
   const crop=document.createElement('canvas');crop.width=460;crop.height=360;const cx=crop.getContext('2d');
   const scale=Math.max(460/image.width,360/image.height),w=image.width*scale,h=image.height*scale;
   cx.drawImage(image,(460-w)/2,(360-h)/2,w,h);
   x.save();x.beginPath();x.roundRect(26,125,460,360,18);x.clip();x.drawImage(crop,26,125,460,360);x.restore();texture.needsUpdate=true;
  }catch(e){/* Remote image restrictions: keep the product name/price card. */}};
  image.onerror=()=>{};image.src=p.image;
 }
 return texture;
}
function roundedShape(w,h,r){const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s}
const visibleSlots=5;
for(let slot=0;slot<visibleSlots;slot++){
 const material=new THREE.MeshStandardMaterial({map:null,roughness:.38,metalness:.12,side:THREE.DoubleSide});
 const geometry=new THREE.ShapeGeometry(roundedShape(2.55,3.45,.12),8);
 const mesh=new THREE.Mesh(geometry,material);
 const edge=new THREE.LineSegments(new THREE.EdgesGeometry(geometry),new THREE.LineBasicMaterial({color:0x00dff5,transparent:true,opacity:.68}));
 mesh.add(edge);mesh.userData={slot};group.add(mesh);cards.push(mesh);
 const back=new THREE.Mesh(new THREE.PlaneGeometry(2.55,3.45),new THREE.MeshBasicMaterial({color:0x101e31,side:THREE.DoubleSide}));
 back.position.z=-.018;mesh.add(back);
}
let active=0,targetRotation=0,dragging=false,lastX=0,dragDelta=0,autoTimer=0,paused=false;
const dots=document.getElementById('carouselDots');
products.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Mahsulot '+(i+1));b.addEventListener('click',()=>select(i));dots.appendChild(b)});
function productAt(i){return products[(i+products.length)%products.length]}
function updateSlots(){
 cards.forEach((mesh,slot)=>{
  const offset=slot-2,p=productAt(active+offset);
  if(mesh.material.map)mesh.material.map.dispose();
  mesh.material.map=cardTexture(p);mesh.material.needsUpdate=true;
  mesh.children[0].material.color.set(p.accent);
  const angle=offset*.52;
  mesh.position.set(Math.sin(angle)*3.55,Math.sin(angle*1.5)*.08,Math.cos(angle)*1.05-1.05);
  mesh.rotation.y=-angle*.72;
  const scale=offset===0?1:.79;
  mesh.scale.setScalar(scale);
  mesh.userData.productIndex=(active+offset+products.length)%products.length;
 });
}
function select(i){active=(i+products.length)%products.length;targetRotation=0;group.rotation.y=0;autoTimer=0;updateInfo();updateSlots()}
function updateInfo(){
 const p=products[active];document.getElementById('threeProductCategory').textContent=String(p.category).toUpperCase();
 document.getElementById('threeProductName').textContent=p.name;document.getElementById('threeProductPrice').textContent=p.price;
 [...dots.children].forEach((d,i)=>d.setAttribute('aria-current',String(i===active)));
}
document.getElementById('carouselPrev').addEventListener('click',()=>select(active-1));
document.getElementById('carouselNext').addEventListener('click',()=>select(active+1));
updateInfo();updateSlots();
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;dragDelta=0;paused=true;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX;lastX=e.clientX;dragDelta+=dx;targetRotation+=dx*.006;});
function endDrag(){if(!dragging)return;dragging=false;if(Math.abs(dragDelta)>18){select(active+(dragDelta<0?1:-1));}else{select(active)}paused=false;autoTimer=0}
canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
wrap.addEventListener('mouseenter',()=>paused=true);wrap.addEventListener('mouseleave',()=>paused=false);
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock=new THREE.Clock();
function resize(){const w=Math.max(320,wrap.clientWidth),h=Math.max(310,wrap.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w<560?12.5:w<900?11.5:10.8;camera.updateProjectionMatrix()}
const ro=new ResizeObserver(resize);ro.observe(wrap);resize();updateInfo();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);if(!paused&&!reduced){autoTimer+=dt;if(autoTimer>5.5){select(active+1)}}group.rotation.y+= (targetRotation-group.rotation.y)*Math.min(1,dt*5);group.position.y=Math.sin(clock.elapsedTime*.8)*.055;
 cards.forEach((mesh,slot)=>{const offset=slot-2;const angle=offset*.52+group.rotation.y;mesh.position.x=Math.sin(angle)*3.55;mesh.position.z=Math.cos(angle)*1.05-1.05;mesh.rotation.y=-angle*.72;const scale=offset===0?1:.79;mesh.scale.setScalar(scale)});
 ring.rotation.z+=dt*.07;renderer.render(scene,camera)}
animate();
document.addEventListener('visibilitychange',()=>{paused=document.hidden});
window.addEventListener('beforeunload',()=>{ro.disconnect();renderer.dispose();cards.forEach(c=>{c.geometry.dispose();c.material.dispose()})});
