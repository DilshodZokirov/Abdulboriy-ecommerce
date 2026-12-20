const products = [
    // KIYIMLAR
    {
        name: "Nike Sport Krossovka",
        category: "Kiyim",
        price: "450 000 so‘m",
        image: "https://images.uzum.uz/d6itbmq1146th72s4n4g/t_product_540_high.jpg"
    },
    {
        name: "Oq futbolka",
        category: "Kiyim",
        price: "95 000 so‘m",
        image: "https://images.uzum.uz/d23hmqd2lln1ps3bjhsg/t_product_540_high.jpg"
    },
    {
        name: "Qora huddi",
        category: "Kiyim",
        price: "220 000 so‘m",
        image: "https://images.uzum.uz/d9d1eobsv8vsdeua4bl0/t_product_540_high.jpg"
    },
    {
        name: "Klassik ko‘ylak",
        category: "Kiyim",
        price: "180 000 so‘m",
        image: "https://images.uzum.uz/d9eaada1146g73hu6u8g/t_product_540_high.jpg"
    },
    {
        name: "Jinsi shim",
        category: "Kiyim",
        price: "250 000 so‘m",
        image: "https://images.uzum.uz/dafr7fpe6phbsqqofqkg/t_product_540_high.jpg"
    },
    {
        name: "Sport kiyim",
        category: "Kiyim",
        price: "300 000 so‘m",
        image: "https://images.uzum.uz/d74mi3i1146ojv9a75rg/t_product_540_high.jpg"
    },
    {
        name: "Qishki kurtka",
        category: "Kiyim",
        price: "550 000 so‘m",
        image: "https://images.uzum.uz/dba8rj9ndubc73ckol80/t_product_540_high.jpg"
    },
    {
        name: "Ayollar sumkasi",
        category: "Kiyim",
        price: "280 000 so‘m",
        image: "https://images.uzum.uz/d6004vjq345o6s417ka0/t_product_540_high.jpg"
    },
    {
        name: "Quyosh ko‘zoynagi",
        category: "Kiyim",
        price: "120 000 so‘m",
        image: "https://images.uzum.uz/d8he7ok9g1ktqmlrvde0/t_product_540_high.jpg"
    },
    {
        name: "Qo‘l soati",
        category: "Kiyim",
        price: "350 000 so‘m",
        image: "https://images.uzum.uz/dadg3hhe6phbsqqnf7c0/t_product_540_high.jpg"
    },
    {
        name: "Oq kepka",
        category: "Kiyim",
        price: "75 000 so‘m",
        image: "https://images.uzum.uz/d9gvd5c9g1ku9j5lv5v0/t_product_540_high.jpg"
    },
    {
        name: "Krossovka",
        category: "Kiyim",
        price: "390 000 so‘m",
        image: "https://images.uzum.uz/dafnnv1e6phbsqqoe18g/t_product_540_high.jpg"
    },
    {
        name: "Qora futbolka",
        category: "Kiyim",
        price: "190 000 so‘m",
        image: "https://images.uzum.uz/d23hn0d2lln1ps3bjhu0/t_product_540_high.jpg"
    },
    {
        name: "Ryukzak",
        category: "Kiyim",
        price: "210 000 so‘m",
        image: "https://images.uzum.uz/d9oadss9g1ku9j5pcbe0/t_product_540_high.jpg"
    },
    {
        name: "Sport shim",
        category: "Kiyim",
        price: "160 000 so‘m",
        image: "https://images.uzum.uz/db7tm421kggc73ead48g/t_product_540_high.jpg"
    },

    // GADJETLAR
    {
        name: "iPhone",
        category: "Gadjet",
        price: "8 500 000 so‘m",
        image: "https://images.uzum.uz/dcicbcr48nfc73auqa00/t_product_540_high.jpg"
    },
    {
        name: "Samsung telefon",
        category: "Gadjet",
        price: "5 200 000 so‘m",
        image: "https://images.uzum.uz/dal52kvvj3hq80c1r48g/t_product_540_high.jpg"
    },
    {
        name: "AirPods",
        category: "Gadjet",
        price: "1 100 000 so‘m",
        image: "https://images.uzum.uz/dchad948jgjs73etam0g/t_product_540_high.jpg"
    },
    {
        name: "Noutbuk",
        category: "Gadjet",
        price: "7 000 000 so‘m",
        image: "https://images.uzum.uz/dbesjnilq9qc73fea3sg/t_product_540_high.jpg"
    },
    {
        name: "Smart soat",
        category: "Gadjet",
        price: "650 000 so‘m",
        image: "https://images.uzum.uz/dbq6i6rf7bnc73c753fg/t_product_540_high.jpg"
    },
    {
        name: "Planshet",
        category: "Gadjet",
        price: "3 200 000 so‘m",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"
    },
    {
        name: "Bluetooth kolonka",
        category: "Gadjet",
        price: "450 000 so‘m",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        name: "Gaming klaviatura",
        category: "Gadjet",
        price: "550 000 so‘m",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        name: "Kompyuter sichqonchasi",
        category: "Gadjet",
        price: "180 000 so‘m",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        name: "Foto kamera",
        category: "Gadjet",
        price: "6 500 000 so‘m",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        name: "Monitor",
        category: "Gadjet",
        price: "2 100 000 so‘m",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600"
    },
    {
        name: "PlayStation",
        category: "Gadjet",
        price: "6 000 000 so‘m",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600"
    },
    {
        name: "Powerbank",
        category: "Gadjet",
        price: "230 000 so‘m",
        image: "https://images.unsplash.com/photo-1609592806596-b43bada2f3c7?w=600"
    },
    {
        name: "VR ko‘zoynak",
        category: "Gadjet",
        price: "2 800 000 so‘m",
        image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600"
    },
    {
        name: "Mikrofon",
        category: "Gadjet",
        price: "750 000 so‘m",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600"
    }
];
(() => {
"use strict";
const $=id=>document.getElementById(id);
const grid=$("productsGrid"), search=$("productSearch"), category=$("productCategory"), sort=$("productSort");
const money=n=>new Intl.NumberFormat("uz-UZ").format(n)+" so‘m";
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let cart=read("nextshop_cart",[]).map(x=>({...x,price:Number(x.price)||0,qty:Number(x.qty)||1}));
let favorites=new Set(read("nextshop_favorites",[])),onlyFavorites=false;
const latestClothes=products.filter(p=>p.category==="Kiyim").slice(-6);
const priceOf=p=>Number(String(p.price).replace(/[^0-9]/g,""))||0;
const save=()=>{localStorage.setItem("nextshop_cart",JSON.stringify(cart));localStorage.setItem("nextshop_favorites",JSON.stringify([...favorites]))};
function updateCart(){
 const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.price*p.qty,0);
 $("cartCount").textContent=count;$("cartCountTop").textContent=count;$("cartTotal").textContent=money(total);
 const headerCount=document.getElementById("headerCartCount");if(headerCount)headerCount.textContent=count;
 const host=$("cartItems");host.replaceChildren();
 if(!cart.length){const p=document.createElement("p");p.className="cart-empty";p.textContent="Savatcha hozircha bo‘sh. Mahsulot tanlab boshlang!";host.append(p)}
 cart.forEach(item=>{const row=document.createElement("div");row.className="cart-item catalog-cart-item";const title=document.createElement("span");title.textContent=item.name+" × "+item.qty;const price=document.createElement("strong");price.textContent=money(item.price*item.qty);const controls=document.createElement("div");controls.className="qty-controls";[["−",-1],["+",1]].forEach(([label,delta])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.setAttribute("aria-label",label+" "+item.name);b.onclick=()=>{const found=cart.find(x=>x.name===item.name);if(!found)return;found.qty+=delta;if(found.qty<1)cart=cart.filter(x=>x.name!==item.name);save();updateCart()};controls.append(b)});row.append(title,price,controls);host.append(row)});
 $("checkoutOpen").disabled=!cart.length;
}
function render(){
 const q=search.value.trim().toLocaleLowerCase("uz"),cat=category.value;
 let list=products.filter(p=>(p.name.toLocaleLowerCase("uz").includes(q))&&(cat==="all"||p.category===cat||(cat==="latest-clothes"&&latestClothes.includes(p)))&&(!onlyFavorites||favorites.has(p.name)));
 if(sort.value==="price-asc")list.sort((a,b)=>priceOf(a)-priceOf(b));if(sort.value==="price-desc")list.sort((a,b)=>priceOf(b)-priceOf(a));if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"uz"));
 grid.replaceChildren();$("resultCount").textContent=list.length+" ta mahsulot";
 if(!list.length){const p=document.createElement("p");p.className="catalog-empty";p.textContent="Mahsulot topilmadi.";grid.append(p);return}
 list.forEach(p=>{const card=document.createElement("article");card.className="product-card";const detailUrl="product.html?id="+products.indexOf(p);const imgLink=document.createElement("a");imgLink.href=detailUrl;imgLink.className="product-detail-link";const img=document.createElement("img");img.src=p.image;img.alt=p.name;img.loading="lazy";img.onerror=()=>{img.onerror=null;img.src="https://placehold.co/600x400/111d31/00eaff?text=Product"};imgLink.append(img);const info=document.createElement("div");info.className="product-info";const catEl=document.createElement("span");catEl.className="product-category";catEl.textContent=p.category;const title=document.createElement("h3");const titleLink=document.createElement("a");titleLink.href=detailUrl;titleLink.className="product-detail-link";titleLink.textContent=p.name;title.append(titleLink);const price=document.createElement("p");price.textContent=money(priceOf(p));const actions=document.createElement("div");actions.className="catalog-actions";const fav=document.createElement("button");fav.type="button";fav.className="favorite-button";const sync=()=>{fav.textContent=favorites.has(p.name)?"♥ Sevimlilarda":"♡ Sevimliga";fav.classList.toggle("is-favorite",favorites.has(p.name))};sync();fav.onclick=()=>{favorites.has(p.name)?favorites.delete(p.name):favorites.add(p.name);save();render()};const add=document.createElement("button");add.type="button";add.className="add-cart-button";add.textContent="🛒 Savatchaga";add.onclick=()=>addCart(p);const buy=document.createElement("button");buy.type="button";buy.className="buy-btn";buy.textContent="Sotib olish →";buy.onclick=()=>{addCart(p);$("cart").scrollIntoView({behavior:"smooth"});$("customerName").focus({preventScroll:true})};actions.append(fav,add);const details=document.createElement("a");details.href=detailUrl;details.className="detail-card-link";details.textContent="Mahsulot haqida ↗";info.append(catEl,title,price,actions,details,buy);card.append(imgLink,info);grid.append(card)});
}
function addCart(p){const item=cart.find(x=>x.name===p.name);if(item)item.qty++;else cart.push({name:p.name,price:priceOf(p),qty:1});save();updateCart();$("shopStatus").textContent=p.name+" savatchaga qo‘shildi."}
search.addEventListener("input",render);category.addEventListener("change",render);sort.addEventListener("change",render);
$("favoritesToggle").addEventListener("click",()=>{onlyFavorites=!onlyFavorites;$("favoritesToggle").textContent=onlyFavorites?"♥ Barcha mahsulotlar":"♡ Sevimlilar";render()});
$("clearCart").addEventListener("click",()=>{cart=[];save();updateCart()});
$("checkoutOpen").addEventListener("click",()=>{if(cart.length)$("checkoutForm").scrollIntoView({behavior:"smooth",block:"center"})});
$("topCartButton").addEventListener("click",e=>{e.preventDefault();$("cart").scrollIntoView({behavior:"smooth"})});
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){$("checkoutMessage").textContent="Avval savatchaga mahsulot qo‘shing.";return}const order={id:"NS-"+Date.now().toString().slice(-8),createdAt:new Date().toISOString(),customer:$("customerName").value.trim(),phone:$("customerPhone").value.trim(),address:$("customerAddress").value.trim(),items:cart.map(x=>({...x})),total:cart.reduce((s,x)=>s+x.price*x.qty,0),status:"Yangi"};const orders=read("nextshop_orders",[]);orders.unshift(order);localStorage.setItem("nextshop_orders",JSON.stringify(orders));cart=[];save();updateCart();$("checkoutForm").reset();$("checkoutMessage").textContent="Rahmat! Buyurtmangiz "+order.id+" raqami bilan saqlandi.";});
const params=new URLSearchParams(location.search);if(params.has("category"))category.value=params.get("category");render();updateCart();
})();