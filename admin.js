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

 let customProducts=read('nextshop_custom_products',[]);
 if(!Array.isArray(customProducts))customProducts=[];
 const statProducts=document.getElementById('statProducts'),ringValue=document.getElementById('ringValue');
 const customBody=document.getElementById('customProductsBody'),customBadge=document.getElementById('customProductsBadge');
 function renderCustomProducts(){
  if(statProducts)statProducts.textContent=moneyCount(30+customProducts.length);
  if(ringValue)ringValue.textContent=moneyCount(30+customProducts.length);
  if(customBadge)customBadge.textContent=customProducts.length+' TA';
  if(!customBody)return;customBody.replaceChildren();
  if(!customProducts.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=4;td.textContent='Hali yangi mahsulot qo‘shilmagan.';tr.append(td);customBody.append(tr);return}
  customProducts.forEach((product,index)=>{
   const tr=document.createElement('tr'),name=document.createElement('td'),cat=document.createElement('td'),price=document.createElement('td'),action=document.createElement('td');
   name.textContent=product.name;cat.textContent=product.category||'Kiyim';price.textContent=moneyCount(Number(product.price)||0)+' so‘m';
   const del=document.createElement('button');del.type='button';del.className='delete-custom-product';del.textContent='O‘chirish';
   del.addEventListener('click',()=>{customProducts.splice(index,1);localStorage.setItem('nextshop_custom_products',JSON.stringify(customProducts));renderCustomProducts()});
   action.append(del);tr.append(name,cat,price,action);customBody.append(tr);
  });
 }
 const productForm=document.getElementById('addProductForm');
 if(productForm)productForm.addEventListener('submit',event=>{
  event.preventDefault();
  const name=document.getElementById('newProductName').value.trim(),category=document.getElementById('newProductCategory').value,price=Number(document.getElementById('newProductPrice').value),image=document.getElementById('newProductImage').value.trim();
  if(!name||!Number.isFinite(price)||price<=0)return;
  customProducts.push({id:'custom-'+Date.now(),name,category,price,image:image||'https://placehold.co/600x400/111d31/00eaff?text=Next+Shop',createdAt:new Date().toISOString()});
  localStorage.setItem('nextshop_custom_products',JSON.stringify(customProducts));productForm.reset();
  document.getElementById('productFormMessage').textContent='Mahsulot qo‘shildi. Katalog sahifasini yangilang.';
  renderCustomProducts();
 });
 renderCustomProducts();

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

 const chartHost=document.getElementById('activityChart'),chartModes=[...document.querySelectorAll('[data-chart-mode]')];
 let chartMode='bar';
 function drawActivityChart(){
  if(!chartHost)return;
  const validOrders=Array.isArray(orders)?orders:[];
  const today=new Date();today.setHours(0,0,0,0);
  const days=Array.from({length:7},(_,i)=>{const date=new Date(today);date.setDate(today.getDate()-6+i);return date});
  const labels=days.map(d=>['Ya','Du','Se','Cho','Pay','Ju','Sha'][d.getDay()]);
  const data=days.map((date,i)=>({label:labels[i],count:validOrders.filter(o=>{if(!o.createdAt)return false;const d=new Date(o.createdAt);return !Number.isNaN(d.getTime())&&d.toDateString()===date.toDateString()}).length}));
  const max=Math.max(1,...data.map(x=>x.count)),W=700,H=230,L=35,R=15,T=18,B=32,ph=H-T-B,pw=W-L-R;
  const pts=data.map((d,i)=>({x:L+i*pw/6,y:T+ph-(d.count/max)*ph,...d}));
  let svg='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Oxirgi yetti kun buyurtmalari"><defs><linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#63f5ff"/><stop offset="100%" stop-color="#087eac"/></linearGradient><linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#22e7f5" stop-opacity=".45"/><stop offset="100%" stop-color="#22e7f5" stop-opacity="0"/></linearGradient></defs>';
  for(let i=0;i<5;i++){const y=T+i*ph/4;svg+='<line class="grid-line" x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'"/>'}
  if(chartMode==='bar'){
   pts.forEach(pt=>{const bw=42,bh=Math.max(3,pt.count/max*ph),x=pt.x-bw/2,y=T+ph-bh;svg+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="7" fill="url(#barFill)" stroke="rgba(76,242,255,.55)"/><text class="chart-value" x="'+pt.x+'" y="'+Math.max(12,y-7)+'" text-anchor="middle">'+pt.count+'</text>'});
  }else{
   const line=pts.map((pt,i)=>(i?'L':'M')+' '+pt.x+' '+pt.y).join(' ');
   svg+='<path class="line-area" d="'+line+' L '+pts[6].x+' '+(T+ph)+' L '+pts[0].x+' '+(T+ph)+' Z"/><path class="line-path" d="'+line+'"/>';
   pts.forEach(pt=>{svg+='<circle class="line-point" cx="'+pt.x+'" cy="'+pt.y+'" r="5"/><text class="chart-value" x="'+pt.x+'" y="'+Math.max(12,pt.y-12)+'" text-anchor="middle">'+pt.count+'</text>'});
  }
  pts.forEach(pt=>{svg+='<text class="chart-label" x="'+pt.x+'" y="'+(H-8)+'" text-anchor="middle">'+pt.label+'</text>'});svg+='</svg>';chartHost.innerHTML=svg;
  const caption=document.getElementById('chartCaption');if(caption)caption.textContent='Oxirgi 7 kun ichida '+validOrders.length+' ta jami buyurtma saqlangan. Grafik kunlik buyurtmalar sonini ko‘rsatadi.';
  chartModes.forEach(b=>b.classList.toggle('active',b.dataset.chartMode===chartMode));
 }
 chartModes.forEach(b=>b.addEventListener('click',()=>{chartMode=b.dataset.chartMode;drawActivityChart()}));drawActivityChart();

 const titles={dashboard:'Umumiy statistika',products:'Mahsulotlar',orders:'Buyurtmalar',users:'Foydalanuvchilar'};
 function show(view){document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id==='view-'+view));document.querySelectorAll('.side-link').forEach(el=>el.classList.toggle('active',el.dataset.view===view));document.getElementById('pageTitle').textContent=titles[view]||titles.dashboard}
 document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.view)));
 document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.go)));
})();