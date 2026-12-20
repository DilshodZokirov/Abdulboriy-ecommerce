(function(){
 const $=id=>document.getElementById(id);
 const money=n=>new Intl.NumberFormat("uz-UZ").format(n)+" so‘m";
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch{return fallback}};
 let cart=read("nextshop_cart",[]).map(p=>({...p,price:Number(p.price)||0,qty:Number(p.qty)||1}));
 const host=$("checkoutItems");
 function render(){
  host.replaceChildren();
  if(!cart.length){const empty=document.createElement("div");empty.className="checkout-empty";empty.innerHTML='<p>Savatchangiz hozircha bo‘sh.</p><a href="products.html#catalog">Mahsulotlarni ko‘rish →</a>';host.append(empty)}
  cart.forEach(item=>{const row=document.createElement("article");row.className="checkout-summary-item";const details=document.createElement("div");const name=document.createElement("strong");name.textContent=item.name;const qty=document.createElement("span");qty.textContent="Miqdori: "+item.qty;details.append(name,qty);const price=document.createElement("b");price.textContent=money(item.price*item.qty);row.append(details,price);host.append(row)});
  $("checkoutTotal").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));
  $("checkoutForm").querySelector('button[type="submit"]').disabled=!cart.length;
 }
 render();
 $("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length){$("checkoutMessage").textContent="Savatchangiz bo‘sh. Avval mahsulot tanlang.";return}
  const order={id:"NS-"+Date.now().toString().slice(-8),createdAt:new Date().toISOString(),customer:$("customerName").value.trim(),phone:$("customerPhone").value.trim(),address:$("customerAddress").value.trim(),items:cart.map(x=>({...x})),total:cart.reduce((s,x)=>s+x.price*x.qty,0),status:"Yangi"};
  const orders=read("nextshop_orders",[]);orders.unshift(order);localStorage.setItem("nextshop_orders",JSON.stringify(orders));localStorage.setItem("nextshop_cart","[]");
  $("checkoutForm").hidden=true;
  const summary=document.createElement("section");summary.className="checkout-success";const icon=document.createElement("div");icon.className="checkout-success-icon";icon.textContent="✓";const h=document.createElement("h2");h.textContent="Buyurtmangiz qabul qilindi!";const p=document.createElement("p");p.textContent="Buyurtma raqami: "+order.id;const amount=document.createElement("strong");amount.textContent="Jami: "+money(order.total);const link=document.createElement("a");link.href="products.html";link.className="buy-btn";link.textContent="Xaridni davom ettirish";summary.append(icon,h,p,amount,link);document.querySelector(".checkout-page-grid").replaceChildren(summary);
 });
})();