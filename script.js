// =====================================
// NEXT SHOP AI - MAHSULOTLAR
// =====================================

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

// 3D karusel va boshqa modullar uchun umumiy mahsulotlar ro‘yxati.
window.NEXT_SHOP_PRODUCTS = products;

// =====================================
// MAHSULOTLARNI SAYTGA CHIQARISH
// =====================================

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function showProducts(list) {
    productsGrid.innerHTML = "";

    if (list.length === 0) {
        productsGrid.textContent = "Mahsulot topilmadi.";
        return;
    }

    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        const detailUrl = "product.html?id=" + products.indexOf(product);
        const imgLink = document.createElement("a");
        imgLink.href = detailUrl;
        imgLink.className = "product-detail-link";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        img.onerror = function () {
            this.onerror = null;
            this.src = "https://placehold.co/600x400/111d31/00eaff?text=Product";
        };

        imgLink.appendChild(img);

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        const nameLink = document.createElement("a");
        nameLink.href = detailUrl;
        nameLink.className = "product-detail-link";
        nameLink.textContent = product.name;
        name.appendChild(nameLink);

        const price = document.createElement("p");
        price.textContent = "Namuna narxi: " + product.price;

        const button = document.createElement("button");
        button.className = "buy-btn";
        button.textContent = "Do‘konga o‘tish";
        button.addEventListener("click", () => openStores(product));

        const details = document.createElement("a");
        details.href = detailUrl;
        details.className = "detail-card-link";
        details.textContent = "Mahsulot haqida ↗";

        info.append(category, name, price, details, button);
        card.append(imgLink, info);
        productsGrid.appendChild(card);
    });
}

// QIDIRUV VA FILTRLASH

function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filtered = products.filter(product => {
        const matchesName =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" ||
            product.category === category ||
            (category === "latest-clothes" && latestClothes.includes(product));

        return matchesName && matchesCategory;
    });

    showProducts(filtered);
}

// Oxirgi qo‘shilgan kiyimlar: kiyimlar ro‘yxatining so‘nggi 6 mahsuloti.
const latestClothes = products.filter(product => product.category === "Kiyim").slice(-6);
document.getElementById("latestClothesLink")?.addEventListener("click", () => {
    categoryFilter.value = "latest-clothes";
    filterProducts();
});

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// =====================================
// DO‘KONLARGA O‘TISH
// =====================================

const storeModal = document.getElementById("storeModal");
const closeModal = document.getElementById("closeModal");

const selectedProductName =
    document.getElementById("selectedProductName");

const uzumLink = document.getElementById("uzumLink");
const ozonLink = document.getElementById("ozonLink");
const wbLink = document.getElementById("wbLink");

function openStores(product) {
    const search = encodeURIComponent(product.name);

    selectedProductName.textContent =
        "Tanlangan mahsulot: " + product.name;

    uzumLink.href =
        "https://uzum.uz/uz/search?query=" + search;

    ozonLink.href =
        "https://www.ozon.ru/search/?text=" + search;

    wbLink.href =
        "https://www.wildberries.ru/catalog/0/search.aspx?search=" + search;

    storeModal.style.display = "flex";
}

function closeStores() {
    storeModal.style.display = "none";
}

closeModal.addEventListener("click", closeStores);

storeModal.addEventListener("click", function (event) {
    if (event.target === storeModal) closeStores();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeStores();
});

// =====================================
// SMART SIZE AI
// =====================================

const sizeCharts = {
    Nike: {
        top: [
            { size: "S", min: 86, max: 94 },
            { size: "M", min: 94, max: 102 },
            { size: "L", min: 102, max: 110 },
            { size: "XL", min: 110, max: 118 }
        ],
        bottom: [
            { size: "S", min: 71, max: 79 },
            { size: "M", min: 79, max: 87 },
            { size: "L", min: 87, max: 95 },
            { size: "XL", min: 95, max: 103 }
        ]
    },

    Adidas: {
        top: [
            { size: "S", min: 88, max: 96 },
            { size: "M", min: 96, max: 104 },
            { size: "L", min: 104, max: 112 },
            { size: "XL", min: 112, max: 120 }
        ],
        bottom: [
            { size: "S", min: 72, max: 80 },
            { size: "M", min: 80, max: 88 },
            { size: "L", min: 88, max: 96 },
            { size: "XL", min: 96, max: 104 }
        ]
    },

    Zara: {
        top: [
            { size: "S", min: 84, max: 92 },
            { size: "M", min: 92, max: 100 },
            { size: "L", min: 100, max: 108 },
            { size: "XL", min: 108, max: 116 }
        ],
        bottom: [
            { size: "S", min: 68, max: 76 },
            { size: "M", min: 76, max: 84 },
            { size: "L", min: 84, max: 92 },
            { size: "XL", min: 92, max: 100 }
        ]
    },

    "H&M": {
        top: [
            { size: "S", min: 86, max: 94 },
            { size: "M", min: 94, max: 102 },
            { size: "L", min: 102, max: 110 },
            { size: "XL", min: 110, max: 118 }
        ],
        bottom: [
            { size: "S", min: 70, max: 78 },
            { size: "M", min: 78, max: 86 },
            { size: "L", min: 86, max: 94 },
            { size: "XL", min: 94, max: 102 }
        ]
    },

    Universal: {
        top: [
            { size: "S", min: 86, max: 94 },
            { size: "M", min: 94, max: 102 },
            { size: "L", min: 102, max: 110 },
            { size: "XL", min: 110, max: 118 }
        ],
        bottom: [
            { size: "S", min: 70, max: 78 },
            { size: "M", min: 78, max: 86 },
            { size: "L", min: 86, max: 94 },
            { size: "XL", min: 94, max: 102 }
        ]
    }
};

function calculateSize() {
    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const chest = Number(document.getElementById("chest").value);
    const waist = Number(document.getElementById("waist").value);

    const brand = document.getElementById("brand").value;
    const type = document.getElementById("clothingType").value;
    const result = document.getElementById("sizeResult");

    if (
        !height || height < 100 || height > 230 ||
        !weight || weight < 20 || weight > 250 ||
        !chest || chest < 40 || chest > 180 ||
        !waist || waist < 40 || waist > 180
    ) {
        result.textContent =
            "Iltimos, barcha o‘lchamlarni to‘g‘ri kiriting.";
        result.style.display = "block";
        return;
    }

    const chart = sizeCharts[brand][type];
    const measurement = type === "top" ? chest : waist;

    let best = null;
    let smallestDifference = Infinity;

    chart.forEach(item => {
        let difference = 0;

        if (measurement < item.min) {
            difference = item.min - measurement;
        } else if (measurement > item.max) {
            difference = measurement - item.max;
        }

        if (difference < smallestDifference) {
            smallestDifference = difference;
            best = item;
        }
    });

    if (
        measurement < chart[0].min ||
        measurement > chart[chart.length - 1].max
    ) {
        result.innerHTML = `
            <h3>Qo‘shimcha tekshiruv kerak</h3>
            <p>Kiritilgan o‘lcham namunaviy jadvaldagi S–XL oralig‘idan tashqarida.</p>
            <p>Sotuvchining to‘liq o‘lcham jadvalini tekshiring.</p>
        `;

        result.style.display = "block";
        return;
    }

    const note = smallestDifference === 0
        ? "Kiritgan o‘lchamingiz shu razmer oralig‘iga mos."
        : "Bu eng yaqin razmer. Sotuvchining jadvalini tekshiring.";

    result.innerHTML = `
        <h3>Smart Size natijasi</h3>
        <p><strong>Brend:</strong> ${brand}</p>
        <p><strong>Tavsiya etilgan razmer:</strong> ${best.size}</p>
        <p><strong>Bo‘yingiz:</strong> ${height} cm</p>
        <p><strong>Vazningiz:</strong> ${weight} kg</p>
        <p>${note}</p>
        <small>
            Bu namunaviy kalkulyator. Jadval haqiqiy sotuvchi
            ma'lumotlari va xaridorlar sharhlariga ulanmagan.
            Xarid qilishdan oldin mahsulotning o‘lcham jadvalini tekshiring.
        </small>
    `;

    result.style.display = "block";
}

// =====================================
// AI LOOK BUILDER
// =====================================

// Narxlar hozircha namunaviy.
const lookDatabase = {
    sport: {
        shoes: [
            {
                name: "Sport krossovka",
                price: 210000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
            },
            {
                name: "Nike krossovka",
                price: 190000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
            },
            {
                name: "Running krossovka",
                price: 170000,
                store: "Wildberries",
                image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
            }
        ],

        pants: [
            {
                name: "Jinsi shim",
                price: 165000,
                store: "Wildberries",
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
            },
            {
                name: "Sport shim",
                price: 160000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500"
            },
            {
                name: "Qora sport shim",
                price: 130000,
                store: "Ozon",
                image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500"
            }
        ],

        tops: [
            {
                name: "Sport xudi",
                price: 120000,
                store: "Mahalliy brend",
                image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
            },
            {
                name: "Oq futbolka",
                price: 95000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
            },
            {
                name: "Qora xudi",
                price: 140000,
                store: "Wildberries",
                image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=500"
            }
        ]
    },

    classic: {
        shoes: [
            {
                name: "Klassik tufli",
                price: 220000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500"
            },
            {
                name: "Klassik oyoq kiyim",
                price: 180000,
                store: "Wildberries",
                image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500"
            }
        ],

        pants: [
            {
                name: "Klassik shim",
                price: 170000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500"
            },
            {
                name: "Qora shim",
                price: 150000,
                store: "Ozon",
                image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
            }
        ],

        tops: [
            {
                name: "Klassik ko‘ylak",
                price: 140000,
                store: "Mahalliy brend",
                image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500"
            },
            {
                name: "Oq ko‘ylak",
                price: 120000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500"
            }
        ]
    },

    casual: {
        shoes: [
            {
                name: "Casual krossovka",
                price: 180000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
            },
            {
                name: "Oq krossovka",
                price: 160000,
                store: "Wildberries",
                image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500"
            }
        ],

        pants: [
            {
                name: "Oddiy jinsi shim",
                price: 150000,
                store: "Wildberries",
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
            },
            {
                name: "Casual shim",
                price: 130000,
                store: "Ozon",
                image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
            }
        ],

        tops: [
            {
                name: "Casual futbolka",
                price: 90000,
                store: "Uzum Market",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
            },
            {
                name: "Casual xudi",
                price: 130000,
                store: "Mahalliy brend",
                image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
            }
        ]
    }
};

const seasonNames = {
    autumn: "Kuzgi",
    winter: "Qishki",
    spring: "Bahorgi",
    summer: "Yozgi"
};

let currentLook = [];
let currentBudget = 0;

// NARXNI CHIROYLI KO‘RSATISH

function formatLookPrice(price) {
    return price.toLocaleString("uz-UZ") + " so‘m";
}

function getLookTotal(items) {
    return items.reduce((sum, item) => sum + item.price, 0);
}

// MATNDAN BYUDJET, FASL VA USLUBNI ANIQLASH

function applyLookPrompt() {
    const prompt = document
        .getElementById("lookPrompt")
        .value
        .toLowerCase();

    if (!prompt.trim()) return;

    // Masalan: 500 ming, 500000, 1 million.
    const budgetMatch = prompt.match(
        /(\d+(?:[.,]\d+)?)\s*(ming|mln|million|so\s*['’]?m|sum|so'm|so‘m)?/i
    );

    if (budgetMatch) {
        let amount = Number(budgetMatch[1].replace(",", "."));
        const unit = (budgetMatch[2] || "").toLowerCase();

        if (unit.includes("ming")) {
            amount *= 1000;
        } else if (unit.includes("mln") || unit.includes("million")) {
            amount *= 1000000;
        } else if (!unit && amount < 10000) {
            amount *= 1000;
        }

        document.getElementById("lookBudget").value =
            Math.round(amount);
    }

    if (/sport|sportiv|спорт/.test(prompt)) {
        document.getElementById("lookStyle").value = "sport";
    } else if (/klassik|classic|классик/.test(prompt)) {
        document.getElementById("lookStyle").value = "classic";
    } else if (/casual|kundalik/.test(prompt)) {
        document.getElementById("lookStyle").value = "casual";
    }

    if (/kuz|autumn|осень/.test(prompt)) {
        document.getElementById("lookSeason").value = "autumn";
    } else if (/qish|winter|зима/.test(prompt)) {
        document.getElementById("lookSeason").value = "winter";
    } else if (/bahor|spring|весна/.test(prompt)) {
        document.getElementById("lookSeason").value = "spring";
    } else if (/yoz|summer|лето/.test(prompt)) {
        document.getElementById("lookSeason").value = "summer";
    }
}

// OBRAZ YARATISH

function generateLook() {
    applyLookPrompt();

    const budget = Number(
        document.getElementById("lookBudget").value
    );

    const style = document.getElementById("lookStyle").value;
    const season = document.getElementById("lookSeason").value;

    const productsBox = document.getElementById("lookProducts");
    const message = document.getElementById("lookMessage");

    if (!Number.isFinite(budget) || budget <= 0) {
        message.textContent = "Iltimos, to‘g‘ri byudjet kiriting!";
        return;
    }

    currentBudget = budget;

    const database = lookDatabase[style];
    const combinations = [];

    database.shoes.forEach(shoe => {
        database.pants.forEach(pant => {
            database.tops.forEach(top => {
                const total = shoe.price + pant.price + top.price;

                if (total <= budget) {
                    combinations.push([
                        {
                            ...shoe,
                            slot: "shoes",
                            type: "Krossovka"
                        },
                        {
                            ...pant,
                            slot: "pants",
                            type: "Shim"
                        },
                        {
                            ...top,
                            slot: "tops",
                            type: "Ustki kiyim"
                        }
                    ]);
                }
            });
        });
    });

    if (combinations.length === 0) {
        currentLook = [];

        productsBox.innerHTML = `
            <div class="look-empty">
                <h2>!</h2>
                <p>Bu byudjetga to‘liq obraz topilmadi.</p>
                <small>Byudjetni oshirib qayta urinib ko‘ring.</small>
            </div>
        `;

        updateLookTotal();
        message.textContent = "Boshqa byudjet bilan sinab ko‘ring.";
        return;
    }

    // Byudjetga eng yaqin, lekin undan oshmaydigan obrazni tanlash.
    combinations.sort(
        (a, b) => getLookTotal(b) - getLookTotal(a)
    );

    const bestTotal = getLookTotal(combinations[0]);

    const bestOptions = combinations.filter(
        combo => getLookTotal(combo) === bestTotal
    );

    currentLook = bestOptions[
        Math.floor(Math.random() * bestOptions.length)
    ];

    renderLook();

    message.textContent =
        seasonNames[season] +
        " obrazingiz tayyor! Byudjetingizdan oshmadi.";
}

// Bind the button explicitly so the builder works even if inline handlers are restricted.
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("lookGenerateButton");
    if (!button) return;
    button.addEventListener("click", () => {
        const message = document.getElementById("lookMessage");
        try {
            generateLook();
        } catch (error) {
            console.error("AI Look Builder error:", error);
            if (message) message.textContent = "Obraz yaratishda xatolik yuz berdi. Maydonlarni tekshirib, qayta urinib ko‘ring.";
        }
    });
});

// OBRAZ MAHSULOTLARINI KO‘RSATISH

function renderLook() {
    const productsBox = document.getElementById("lookProducts");
    productsBox.innerHTML = "";

    currentLook.forEach(product => {
        const card = document.createElement("div");
        card.className = "look-item";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        img.onerror = function () {
            this.onerror = null;
            this.src =
                "https://placehold.co/300x300/111d31/00eaff?text=Product";
        };

        const info = document.createElement("div");
        info.className = "look-item-info";

        const category = document.createElement("small");
        category.textContent = product.type;

        const name = document.createElement("h4");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatLookPrice(product.price);

        const storeName = document.createElement("p");
        storeName.className = "look-store-name";
        storeName.textContent = "Do‘kon: " + product.store;

        const actions = document.createElement("div");
        actions.className = "look-actions";

        const swapButton = document.createElement("button");
        swapButton.className = "swap-btn";
        swapButton.textContent = "↻ Almashtirish";

        swapButton.addEventListener("click", function () {
            swapProduct(product.slot);
        });

        const buyButton = document.createElement("button");
        buyButton.className = "look-buy";
        buyButton.textContent = "Do‘konlar";

        buyButton.addEventListener("click", function () {
            openLookStores(product);
        });

        actions.append(swapButton, buyButton);

        info.append(
            category,
            name,
            price,
            storeName,
            actions
        );

        card.append(img, info);
        productsBox.appendChild(card);
    });

    updateLookTotal();
}

// FAQAT BITTA MAHSULOTNI ALMASHTIRISH

function swapProduct(slot) {
    const style = document.getElementById("lookStyle").value;
    const options = lookDatabase[style][slot];

    const currentIndex = currentLook.findIndex(
        item => item.slot === slot
    );

    if (currentIndex === -1) return;

    const oldProduct = currentLook[currentIndex];

    const otherTotal = getLookTotal(
        currentLook.filter(item => item.slot !== slot)
    );

    // Byudjetdan oshmaydigan boshqa mahsulotlar.
    const available = options.filter(item => {
        return (
            otherTotal + item.price <= currentBudget &&
            item.name !== oldProduct.name
        );
    });

    if (available.length === 0) {
        document.getElementById("lookMessage").textContent =
            "Byudjet ichida boshqa mos variant topilmadi.";
        return;
    }

    const newProduct = available[
        Math.floor(Math.random() * available.length)
    ];

    currentLook[currentIndex] = {
        ...newProduct,
        slot: slot,
        type: oldProduct.type
    };

    renderLook();

    document.getElementById("lookMessage").textContent =
        oldProduct.type +
        " almashtirildi. Jami narx byudjet ichida.";
}

// UMUMIY NARX VA TEJALGAN PUL

function updateLookTotal() {
    const total = getLookTotal(currentLook);
    const saved = Math.max(0, currentBudget - total);

    document.getElementById("lookTotal").textContent =
        formatLookPrice(total);

    document.getElementById("lookSaved").textContent =
        formatLookPrice(saved);
}

// LOOK BUILDER MAHSULOTINI DO‘KONLARDA QIDIRISH

function openLookStores(product) {
    const search = encodeURIComponent(product.name);

    selectedProductName.textContent =
        "Tanlangan mahsulot: " + product.name;

    uzumLink.href =
        "https://uzum.uz/uz/search?query=" + search;

    ozonLink.href =
        "https://www.ozon.ru/search/?text=" + search;

    wbLink.href =
        "https://www.wildberries.ru/catalog/0/search.aspx?search=" + search;

    storeModal.style.display = "flex";
}

// =====================================
// SAYTNI ISHGA TUSHIRISH
// =====================================

showProducts(products);

// =====================================
// MOBILE NAVIGATION
// =====================================
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menyuni ochish" : "Menyuni yopish"
        );
        primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menyuni ochish");
            primaryNav.classList.remove("is-open");
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menyuni ochish");
            primaryNav.classList.remove("is-open");
        }
    });
}


// Theme preferences: reliably toggle the complete page theme.
const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme) {
    const selected = theme === "light" ? "light" : "dark";
    document.body.dataset.theme = selected;
    document.documentElement.dataset.theme = selected;
    if (themeToggle) {
        themeToggle.textContent = selected === "dark" ? "☀️" : "🌙";
        themeToggle.title = selected === "dark" ? "Kunduzgi rejim" : "Tungi rejim";
        themeToggle.setAttribute("aria-label", selected === "dark" ? "Kunduzgi rejimni yoqish" : "Tungi rejimni yoqish");
        themeToggle.setAttribute("aria-pressed", String(selected === "light"));
    }
    try { localStorage.setItem("nextshop-theme", selected); } catch (_) {}
}
applyTheme((() => { try { return localStorage.getItem("nextshop-theme") || "dark"; } catch (_) { return "dark"; } })());
themeToggle?.addEventListener("click", () => {
    applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
});

const translations = {
"Kunduzgi rejimni yoqish":"Включить дневной режим","Tungi rejimni yoqish":"Включить ночной режим","Kunduzgi rejim":"Дневной режим","Tungi rejim":"Ночной режим",
"Bosh sahifa":"Главная","Mahsulotlar":"Товары","Smart Size":"Подбор размера","Biz haqimizda":"О нас",
"SMART SHOPPING EXPERIENCE":"УМНЫЕ ПОКУПКИ","Eng yaxshi narxni":"Лучшую цену","biz bilan top!":"найди вместе с нами!",
"Mahsulotlarni qidir, do‘konlardagi takliflarni ko‘r va o‘zingga mos razmerni aniqlab ol.":"Ищите товары, сравнивайте предложения магазинов и подбирайте свой размер.",
"Mahsulotlarni ko‘r":"Смотреть товары","OUR PRODUCTS":"НАШИ ТОВАРЫ","Kerakli mahsulotni tanlang":"Выберите нужный товар",
"Mahsulot qidirish...":"Поиск товаров...","Barcha mahsulotlar":"Все товары","Kiyimlar":"Одежда","Gadjetlar":"Гаджеты",
"Mahsulot topilmadi.":"Товары не найдены.","Do‘konga o‘tish":"Перейти в магазин","Namuna narxi: ":"Примерная цена: ",
"SMART SIZE AI":"УМНЫЙ ПОДБОР РАЗМЕРА","O‘zingizga mos razmerni toping":"Найдите свой размер",
"O‘lchamlaringizni kiriting va brend jadvali asosida mos razmerni aniqlang.":"Введите свои параметры, чтобы подобрать размер по таблице бренда.",
"Bo‘yingiz (cm)":"Ваш рост (см)","Vazningiz (kg)":"Ваш вес (кг)","Ko‘krak aylanasi (cm)":"Обхват груди (см)",
"Bel aylanasi (cm)":"Обхват талии (см)","Brendni tanlang":"Выберите бренд","Kiyim turi":"Тип одежды",
"Futbolka / Kofta":"Футболка / Кофта","Shim":"Брюки","Razmerni aniqlash":"Подобрать размер",
"AI FASHION ASSISTANT":"ИИ-ПОМОЩНИК ПО СТИЛЮ","Byudjetingizga mos to‘liq obraz yarating!":"Создайте полный образ в рамках своего бюджета!",
"O‘z obrazingizni yarating":"Создайте свой образ","Istagingizni yozing":"Опишите свои пожелания",
"500 ming so‘m pulim bor, kuzga sportivniy obraz kerak":"У меня 500 тысяч сумов, нужен спортивный образ на осень",
"Byudjet, fasl va uslubni matndan aniqlashga harakat qiladi.":"Попробует определить бюджет, сезон и стиль по вашему тексту.",
"Byudjetingiz (so‘m)":"Ваш бюджет (сум)","Obraz turi":"Стиль образа","Sportivniy":"Спортивный","Klassik":"Классический",
"Faslni tanlang":"Выберите сезон","Kuz":"Осень","Qish":"Зима","Bahor":"Весна","Yoz":"Лето","OBRAZ YARATISH":"СОЗДАТЬ ОБРАЗ",
"Sizning obrazingiz":"Ваш образ","Hali obraz yaratilmagan.":"Образ пока не создан.","Byudjetingizni kiriting va boshlang!":"Введите бюджет и начните!",
"Umumiy narx":"Общая стоимость","Tejalgan pul":"Экономия","WHY NEXT SHOP?":"ПОЧЕМУ NEXT SHOP?",
"Qulay xarid qilishning yangi usuli":"Новый способ удобных покупок",
"Next Shop AI orqali mahsulotlarni topish, do‘konlarni tanlash va kiyim razmerini aniqlash mumkin.":"С Next Shop AI можно находить товары, выбирать магазины и подбирать размер одежды.",
"Barcha huquqlar himoyalangan.":"Все права защищены.","Do‘konni tanlang":"Выберите магазин",
"Tanlangan mahsulot":"Выбранный товар","Tanlangan mahsulot: ":"Выбранный товар: ","Yopish":"Закрыть",
"Menyuni ochish":"Открыть меню","Menyuni yopish":"Закрыть меню","Kiyim":"Одежда","Gadjet":"Гаджет",
"Nike Sport Krossovka":"Спортивные кроссовки Nike","Oq futbolka":"Белая футболка","Qora huddi":"Чёрное худи",
"Klassik ko‘ylak":"Классическая рубашка","Jinsi shim":"Джинсы","Sport kiyim":"Спортивная одежда",
"Qishki kurtka":"Зимняя куртка","Ayollar sumkasi":"Женская сумка","Quyosh ko‘zoynagi":"Солнцезащитные очки",
"Qo‘l soati":"Наручные часы","Oq kepka":"Белая кепка","Krossovka":"Кроссовки","Sport krossovka":"Спортивные кроссовки","Sport xudi":"Спортивное худи","Qora xudi":"Чёрное худи","Oq ko‘ylak":"Белая рубашка","Klassik tufli":"Классические туфли","Klassik oyoq kiyim":"Классическая обувь","Klassik shim":"Классические брюки","Qora shim":"Чёрные брюки","Oddiy jinsi shim":"Повседневные джинсы","Casual krossovka":"Кроссовки в стиле casual","Oq krossovka":"Белые кроссовки","Casual shim":"Брюки в стиле casual","Casual futbolka":"Футболка в стиле casual","Casual xudi":"Худи в стиле casual","Qora futbolka":"Чёрная футболка",
"Ryukzak":"Рюкзак","Sport shim":"Спортивные брюки","Samsung telefon":"Телефон Samsung","Noutbuk":"Ноутбук",
"Smart soat":"Смарт-часы","Planshet":"Планшет","Bluetooth kolonka":"Bluetooth-колонка",
"Gaming klaviatura":"Игровая клавиатура","Kompyuter sichqonchasi":"Компьютерная мышь","Foto kamera":"Фотокамера",
"Powerbank":"Пауэрбанк","VR ko‘zoynak":"VR-очки","Mikrofon":"Микрофон",
"Iltimos, barcha o‘lchamlarni to‘g‘ri kiriting.":"Пожалуйста, правильно укажите все параметры.",
"Qo‘shimcha tekshiruv kerak":"Требуется дополнительная проверка",
"Kiritilgan o‘lcham namunaviy jadvaldagi S–XL oralig‘idan tashqarida.":"Указанный параметр выходит за пределы примерной таблицы размеров S–XL.",
"Sotuvchining to‘liq o‘lcham jadvalini tekshiring.":"Проверьте полную таблицу размеров продавца.",
"Kiritgan o‘lchamingiz shu razmer oralig‘iga mos.":"Ваш параметр соответствует этому диапазону размеров.",
"Bu eng yaqin razmer. Sotuvchining jadvalini tekshiring.":"Это ближайший размер. Проверьте таблицу продавца.",
"Smart Size natijasi":"Результат подбора размера","Brend:":"Бренд:","Tavsiya etilgan razmer:":"Рекомендуемый размер:",
"Bo‘yingiz:":"Ваш рост:","Vazningiz:":"Ваш вес:",
"Bu namunaviy kalkulyator. Jadval haqiqiy sotuvchi ma'lumotlari va xaridorlar sharhlariga ulanmagan. Xarid qilishdan oldin mahsulotning o‘lcham jadvalini tekshiring.":"Это примерный калькулятор. Таблица не подключена к реальным данным продавцов и отзывам покупателей. Перед покупкой проверьте таблицу размеров товара.",
"Kuzgi":"Осенний","Qishki":"Зимний","Bahorgi":"Весенний","Yozgi":"Летний",
"Iltimos, to‘g‘ri byudjet kiriting!":"Пожалуйста, укажите корректный бюджет!",
"Bu byudjetga to‘liq obraz topilmadi.":"Для этого бюджета не удалось подобрать полный образ.",
"Byudjetni oshirib qayta urinib ko‘ring.":"Увеличьте бюджет и попробуйте снова.",
"Boshqa byudjet bilan sinab ko‘ring.":"Попробуйте другой бюджет.",
"obrazingiz tayyor! Byudjetingizdan oshmadi.":"образ готов! Вы не вышли за рамки бюджета.",
"Ustki kiyim":"Верхняя одежда","Do‘kon: ":"Магазин: ","↻ Almashtirish":"↻ Заменить","Do‘konlar":"Магазины",
"Byudjet ichida boshqa mos variant topilmadi.":"В рамках бюджета не найдено других подходящих вариантов.",
"almashtirildi. Jami narx byudjet ichida.":"заменён. Общая стоимость в пределах бюджета."
};
const pairs = Object.entries(translations).sort((a,b)=>b[0].length-a[0].length);
function translateText(source) {
    let result = source;
    for (const [uz,ru] of pairs) result = result.split(uz).join(ru);
    return result;
}
const textStates = new WeakMap();
const attrStates = new WeakMap();
function applyLanguage(language) {
    const lang = language === "ru" ? "ru" : "uz";
    document.documentElement.lang = lang;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        const current = node.nodeValue;
        let state = textStates.get(node) || {source:current, rendered:current};
        if (current !== state.rendered) state.source = current;
        const next = lang === "ru" ? translateText(state.source) : state.source;
        state.rendered = next;
        textStates.set(node,state);
        if (current !== next) node.nodeValue = next;
    }
    document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el => {
        const state = attrStates.get(el) || {};
        ["placeholder","aria-label","title"].forEach(attr => {
            if (!el.hasAttribute(attr)) return;
            const current = el.getAttribute(attr);
            const item = state[attr] || {source:current,rendered:current};
            if (current !== item.rendered) item.source = current;
            const next = lang === "ru" ? translateText(item.source) : item.source;
            item.rendered = next;
            state[attr] = item;
            if (current !== next) el.setAttribute(attr,next);
        });
        attrStates.set(el,state);
    });
    const select = document.getElementById("languageSelect");
    if (select && select.value !== lang) select.value = lang;
    localStorage.setItem("nextshop-language",lang);
}
const languageSelect = document.getElementById("languageSelect");
function getSavedLanguage() {
    try { return localStorage.getItem("nextshop-language") || "uz"; } catch (_) { return "uz"; }
}
applyLanguage(getSavedLanguage());
languageSelect?.addEventListener("change", event => {
    applyLanguage(event.target.value);
});
// Translate newly inserted content without observing every text edit.
new MutationObserver(() => {
    if (languageSelect && languageSelect.value !== getSavedLanguage()) {
        applyLanguage(getSavedLanguage());
    }
}).observe(document.body, { childList: true, subtree: true });
