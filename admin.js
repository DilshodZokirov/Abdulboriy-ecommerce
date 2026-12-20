(() => {
 const ADMIN_PASSWORD = 'aaaa1111';
 const ADMIN_SESSION_KEY = 'nextshop-admin-session';
 const loginScreen = document.getElementById('adminLoginScreen');
 const adminShell = document.getElementById('adminShell');
 const loginForm = document.getElementById('adminLoginForm');
 const passwordInput = document.getElementById('adminPassword');
 const loginError = document.getElementById('adminLoginError');
 const showAdmin = () => {
  const authenticated = sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  loginScreen.hidden = authenticated;
  adminShell.hidden = !authenticated;
 };
 document.getElementById('toggleAdminPassword').addEventListener('click', () => {
  passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
 });
 loginForm.addEventListener('submit', event => {
  event.preventDefault();
  if (passwordInput.value === ADMIN_PASSWORD) {
   sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
   loginError.textContent = '';
   passwordInput.value = '';
   showAdmin();
  } else {
   loginError.textContent = 'Parol noto‘g‘ri. Qaytadan urinib ko‘ring.';
   passwordInput.select();
  }
 });
 document.getElementById('adminLogout').addEventListener('click', () => {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  showAdmin();
 });
 showAdmin();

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
 const orders=read('nextshop_orders',[]);
 const orderTotal=Array.isArray(orders)?orders.reduce((sum,order)=>sum+Number(order.total||0),0):0;
 const statOrders=document.getElementById('statOrders');if(statOrders)statOrders.textContent=moneyCount(Array.isArray(orders)?orders.length:0);
 const statRevenue=document.getElementById('statRevenue');if(statRevenue)statRevenue.textContent=moneyCount(orderTotal);
 const orderBadge=document.getElementById('ordersBadge');if(orderBadge)orderBadge.textContent=(Array.isArray(orders)?orders.length:0)+' TA';
 const orderBody=document.getElementById('ordersTableBody');
 if(orderBody){
  orderBody.replaceChildren();
  if(!Array.isArray(orders)||!orders.length){const row=document.createElement('tr');const cell=document.createElement('td');cell.colSpan=7;cell.textContent='Hozircha buyurtma yo‘q.';row.append(cell);orderBody.append(row)}
  else orders.forEach(order=>{
   const row=document.createElement('tr');
   const values=[order.id||'—',order.customer||'—',order.phone||'—',(Array.isArray(order.items)?order.items.map(item=>(item.name||'Mahsulot')+' × '+(item.qty||1)).join(', '):'—'),moneyCount(Number(order.total)||0)+' so‘m',order.status||'Yangi',order.createdAt?new Date(order.createdAt).toLocaleString('uz-UZ'):'—'];
   values.forEach(value=>{const cell=document.createElement('td');cell.textContent=String(value);row.append(cell)});
   orderBody.append(row);
  });
 }

 const list=document.getElementById('userList');
 if(Array.isArray(users)&&users.length){list.innerHTML=users.map((user,i)=>'<div class="user-row"><span>'+String(user.name||user.fullName||('Foydalanuvchi '+(i+1))).replace(/[&<>"]/g,'')+'</span><small>'+String(user.email||'Email mavjud emas').replace(/[&<>"]/g,'')+'</small></div>').join('')}else{list.innerHTML='<p class="muted">Hozircha ushbu brauzerda ro‘yxatdan o‘tgan hisob topilmadi.</p>'}
 const titles={dashboard:'Umumiy statistika',products:'Mahsulotlar',orders:'Buyurtmalar',users:'Foydalanuvchilar'};
 function show(view){document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id==='view-'+view));document.querySelectorAll('.side-link').forEach(el=>el.classList.toggle('active',el.dataset.view===view));document.getElementById('pageTitle').textContent=titles[view]||titles.dashboard}
 document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.view)));
 document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.go)));
})();