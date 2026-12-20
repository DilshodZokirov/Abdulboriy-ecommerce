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

(function(){
 const money=n=>new Intl.NumberFormat("uz-UZ").format(n)+" so‘m";
 const priceOf=p=>Number(String(p.price).replace(/[^0-9]/g,""))||0;
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch{return fallback}};
 const params=new URLSearchParams(location.search);
 const index=Number(params.get("id"));
 const product=Number.isInteger(index)&&index>=0?products[index]:null;
 const $=id=>document.getElementById(id);
 if(!product){
   $("detailContent").innerHTML='<div class="detail-not-found"><h1>Mahsulot topilmadi</h1><p>Mahsulotlar sahifasiga qaytib, kerakli mahsulotni tanlang.</p><a class="buy-btn detail-buy" href="products.html">Mahsulotlarga qaytish</a></div>';
   return;
 }
 document.title=product.name+" — Next Shop AI";
 $("detailCategory").textContent=product.category;
 $("detailName").textContent=product.name;
 $("detailPrice").textContent=money(priceOf(product));
 $("detailImage").src=product.image;
 $("detailImage").alt=product.name;
 $("detailImage").onerror=()=>{$("detailImage").onerror=null;$("detailImage").src="https://placehold.co/800x900/111d31/00eaff?text=Next+Shop"};
 $("detailDescription").textContent=product.category==="Kiyim"
  ?"Kundalik foydalanish uchun zamonaviy tanlov. Buyurtma berishdan oldin mahsulot nomi va narxini tekshiring.":"Kundalik foydalanish uchun qulay mahsulot. Buyurtma berishdan oldin mahsulot nomi va narxini tekshiring.";
 const options=$("detailOptions");
 if(product.category==="Kiyim"){
   options.innerHTML='<label for="detailSize">Razmer</label><select id="detailSize"><option value="Universal">Universal</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option><option value="XXL">XXL</option></select><label for="detailColor">Rang</label><select id="detailColor"><option>Rasmda ko‘rsatilgan rang</option><option>Qora</option><option>Oq</option><option>Ko‘k</option><option>Kulrang</option></select>';
 }
 const qty=$("detailQty");
 $("detailAdd").addEventListener("click",()=>{
   const cart=read("nextshop_cart",[]);
   const existing=cart.find(x=>x.name===product.name);
   const amount=Math.max(1,Math.min(20,Number(qty.value)||1));
   if(existing)existing.qty=(Number(existing.qty)||1)+amount;
   else cart.push({name:product.name,price:priceOf(product),qty:amount});
   localStorage.setItem("nextshop_cart",JSON.stringify(cart));
   $("detailMessage").textContent=product.name+" savatchaga qo‘shildi.";
   $("detailCartCount").textContent=cart.reduce((sum,item)=>sum+(Number(item.qty)||1),0);
 });
 $("detailBuy").addEventListener("click",()=>{
   const cart=read("nextshop_cart",[]);
   const existing=cart.find(x=>x.name===product.name);
   const amount=Math.max(1,Math.min(20,Number(qty.value)||1));
   if(existing)existing.qty=(Number(existing.qty)||1)+amount;
   else cart.push({name:product.name,price:priceOf(product),qty:amount});
   localStorage.setItem("nextshop_cart",JSON.stringify(cart));
   location.href="products.html#cart";
 });
 const cart=read("nextshop_cart",[]);
 $("detailCartCount").textContent=cart.reduce((sum,item)=>sum+(Number(item.qty)||1),0);
})();
