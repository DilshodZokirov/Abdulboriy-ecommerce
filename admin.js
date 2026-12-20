(() => {
 const moneyCount=(value)=>Number.isFinite(value)?value.toLocaleString('uz-UZ'):'0';
 const read=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}};
 const users=read('nextshop-users',[]);
 const cart=read('nextshop_cart',[]);
 const favorites=read('nextshop_favorites',[]);
 const userCount=Array.isArray(users)?users.length:Object.keys(users||{}).length;
 const cartCount=Array.isArray(cart)?cart.reduce((sum,item)=>sum+Number(item.qty||item.quantity||item.count||1),0):Object.values(cart||{}).reduce((sum,item)=>sum+Number(typeof item==='number'?item:item.qty||item.quantity||item.count||1),0);
 const favoriteCount=Array.isArray(favorites)?favorites.length:Object.keys(favorites||{}).length;
 document.getElementById('statUsers').textContent=moneyCount(userCount);
 document.getElementById('statCart').textContent=moneyCount(cartCount);
 document.getElementById('statFavorites').textContent=moneyCount(favoriteCount);
 const list=document.getElementById('userList');
 if(Array.isArray(users)&&users.length){list.innerHTML=users.map((user,i)=>'<div class="user-row"><span>'+String(user.name||user.fullName||('Foydalanuvchi '+(i+1))).replace(/[&<>"]/g,'')+'</span><small>'+String(user.email||'Email mavjud emas').replace(/[&<>"]/g,'')+'</small></div>').join('')}else{list.innerHTML='<p class="muted">Hozircha ushbu brauzerda ro‘yxatdan o‘tgan hisob topilmadi.</p>'}
 const titles={dashboard:'Umumiy statistika',products:'Mahsulotlar',orders:'Buyurtmalar',users:'Foydalanuvchilar'};
 function show(view){document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id==='view-'+view));document.querySelectorAll('.side-link').forEach(el=>el.classList.toggle('active',el.dataset.view===view));document.getElementById('pageTitle').textContent=titles[view]||titles.dashboard}
 document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.view)));
 document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.go)));
})();