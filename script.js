// ==========================================
// TELEGRAM BOT AYARLARI (İstəyə bağlı)
// ==========================================
const TELEGRAM_BOT_TOKEN = "";
const TELEGRAM_CHAT_ID = "";

const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%2326201c'/%3E%3Ccircle cx='300' cy='180' r='70' fill='none' stroke='%23d4a373' stroke-width='5'/%3E%3Ccircle cx='300' cy='180' r='24' fill='%23d4a373'/%3E%3Ctext x='300' y='295' text-anchor='middle' fill='%23f5ebe0' font-family='Arial,sans-serif' font-size='26' font-weight='bold'%3E%C4%B0NC%C4%B0 COFFE%3C/text%3E%3C/svg%3E";
const BRAND_SVG_ICON = `<svg class="brand-mini-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="20" height="20" fill="none" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#14110F"/><circle cx="30" cy="34" r="13" stroke="#F5EFE6" stroke-width="2.4"/><circle cx="33" cy="31" r="4" fill="#C8A96E"/><path d="M43 30h4.5a5.5 5.5 0 0 1 0 11H43" stroke="#F5EFE6" stroke-width="2.2" stroke-linecap="round"/><path d="M24 14c0-4 6-4 6-8M34 15c0-4 6-4 6-8" stroke="#C8A96E" stroke-width="2" stroke-linecap="round"/></svg>`;

const FREE_DELIVERY_THRESHOLD = 25.00;
const STANDARD_DELIVERY_FEE = 3.00;
const MENU_STORAGE_KEY = "inci_menu_v4";

const CATEGORY_LABELS = {
  all: "Hamısı",
  hot: "İsti Qəhvələr",
  cold: "Soyuq Qəhvələr",
  frappuccino: "Frappuccino®",
  tea: "Çaylar & Matcha",
  refreshers: "Refreshers & Digər",
  national: "Milli Şirniyyatlar",
  bakery: "Un Məmulatları & Şirniyyatlar",
  breakfast: "Səhər Yeməkləri & Sendviçlər",
  athome: "Ev Üçün Qəhvə & Aksesuarlar"
};

const DAILY_MESSAGES = [
  "Bu gün qəlbinizə inci kimi sakitlik və təbəssüm dolsun — İnci Coffe ilə gününüz gözəl keçsin!",
  "Kiçik bir fasilə böyük enerji gətirir. Yeni uğurlarınız və xoş xəbərləriniz bol olsun!",
  "Şirin anlar, səmimi söhbətlər və ətirli qəhvə bu gün də sizinlə olsun — İnci Coffe!"
];

async function sendTelegramNotification(messageText) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;
  try {
    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageText,
        parse_mode: "HTML"
      })
    });
  } catch (err) {
    console.error("Telegram bildiriş xətası:", err);
  }
}

const defaultMenuData = [
  // 1. İsti Qəhvələr
  {
    id: 101,
    name: "Caffè Americano",
    category: "hot",
    type: "drink",
    price: 3.80,
    rating: "4.8 ★",
    desc: "Espresso və qaynar su.",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    name: "İnci Caffè Latte",
    category: "hot",
    type: "drink",
    price: 5.20,
    rating: "4.9 ★",
    desc: "Espresso, buxarda isidilmiş süd və yüngül süd köpüyü.",
    img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 103,
    name: "Cappuccino",
    category: "hot",
    type: "drink",
    price: 5.00,
    rating: "4.9 ★",
    desc: "Bərabər nisbətdə espresso, buxarda isidilmiş süd və sıx köpük.",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 104,
    name: "Caffè Mocha",
    category: "hot",
    type: "drink",
    price: 6.20,
    rating: "4.8 ★",
    desc: "Espresso, şokolad sousu, isidilmiş süd və krem.",
    img: "https://www.pamperedchef.com/iceberg/com/recipe/2131269-lg.jpg"
  },
  {
    id: 105,
    name: "White Chocolate Mocha",
    category: "hot",
    type: "drink",
    price: 6.50,
    rating: "4.9 ★",
    desc: "Espresso, ağ şokolad sousu, isidilmiş süd və krem.",
    img: "https://bakingamoment.com/wp-content/uploads/2019/02/IMG_3165-best-white-chocolate-mocha-recipe.jpg"
  },
  {
    id: 106,
    name: "Caramel Macchiato",
    category: "hot",
    type: "drink",
    price: 6.30,
    rating: "4.9 ★",
    desc: "Vanil siropu, süd, üzərinə əlavə olunan espresso və karamel toru.",
    img: "https://bakingmischief.com/wp-content/uploads/2016/01/better-than-starbucks-caramel-macchiato-photo-681x1024.jpg"
  },
  {
    id: 107,
    name: "Flat White",
    category: "hot",
    type: "drink",
    price: 5.50,
    rating: "4.8 ★",
    desc: "Ristretto/espresso shot-lar və incə, məxməri mikro-köpük (microfoam).",
    img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 108,
    name: "Brewed Filter Coffee",
    category: "hot",
    type: "drink",
    price: 3.60,
    rating: "4.7 ★",
    desc: "Klassik filtr/dəmlənmiş qara qəhvə.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTUFI-KLazhHMZhVHknaYfstEUNOd0WkoBwqHk2Z9FTOESUA9bhWOnh37l&s=10"
  },
  {
    id: 109,
    name: "Hazelnut Latte",
    category: "hot",
    type: "drink",
    price: 6.10,
    rating: "4.9 ★",
    desc: "Qovrulmuş fındıq ətirli isti latte və məxməri köpük.",
    img: "https://www.texanerin.com/content/uploads/2023/03/hazelnut-latte-1200-image.jpg"
  },

  // 2. Soyuq Qəhvələr
  {
    id: 201,
    name: "Iced Caffè Latte",
    category: "cold",
    type: "drink",
    price: 6.00,
    rating: "4.9 ★",
    desc: "Buz və soyuq südlə hazırlanmış klassik espresso içkisi.",
    img: "https://cloudassets.starbucks.com/is/image/sbuxcorp/IcedCaffeLatte?impolicy=1by1_wide_topcrop_630&crop=180,360,1440,1440&wid=630&hei=630&qlt=85"
  },
  {
    id: 202,
    name: "Cold Brew Coffee",
    category: "cold",
    type: "drink",
    price: 5.50,
    rating: "4.8 ★",
    desc: "Soyuq suda uzun müddət dəmlənmiş qəhvə.",
    img: "https://lifemadesweeter.com/wp-content/uploads/Easy-Cold-Brew-Coffee-Recipe-Vegan-Dairy-Free-Paleo-Healthy.jpg"
  },
  {
    id: 203,
    name: "Vanilla Sweet Cream Cold Brew",
    category: "cold",
    type: "drink",
    price: 6.40,
    rating: "4.9 ★",
    desc: "Cold brew üzərində vanilli şirin krem.",
    img: "https://copykat.com/wp-content/uploads/2021/08/Starbucks-Vanilla-Sweet-Cream-Cold-Brew-Pin-1.jpg"
  },
  {
    id: 204,
    name: "Salted Caramel Cream Cold Brew",
    category: "cold",
    type: "drink",
    price: 6.60,
    rating: "4.8 ★",
    desc: "Duzlu karamel köpüklü cold brew.",
    img: "https://thebigmansworld.com/wp-content/uploads/2021/11/salted-caramel-cream-cold-brew-recipe.jpeg"
  },
  {
    id: 205,
    name: "Iced Shaken Espresso",
    category: "cold",
    type: "drink",
    price: 5.80,
    rating: "4.8 ★",
    desc: "Buz və siropla çalxalanmış espresso, üzərində az süd.",
    img: "https://www.eatbetter.app/_next/image?url=https%3A%2F%2Fcdn.eatbetter.app%2Featbetter-cdn%2Ffood-images%2Fbuzlu-calkalanmis-double-shot-espresso-1790368447617.webp&w=1080&q=75"
  },
  {
    id: 206,
    name: "Nitro Cold Brew",
    category: "cold",
    type: "drink",
    price: 6.50,
    rating: "4.9 ★",
    desc: "Azotla qazlaşdırılmış, kremli teksturalı soyuq qəhvə.",
    img: "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/qygwsptl/054a2236-0a4d-4df0-9836-de7fca8aad98.jpg"
  },
  {
    id: 207,
    name: "Iced Caramel Latte",
    category: "cold",
    type: "drink",
    price: 6.30,
    rating: "4.9 ★",
    desc: "Buzlu süd, espresso və axıcı karamel sousu.",
    img: "https://www.mygingergarlickitchen.com/wp-content/uploads/2024/05/iced-caramel-latte-recipe-2.jpg"
  },

  // 3. Frappuccino®
  {
    id: 301,
    name: "Caramel Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 6.80,
    rating: "4.9 ★",
    desc: "Karamel siropu və sousu ilə buzlu blend içki.",
    img: "https://cloudassets.starbucks.com/is/image/sbuxcorp/SBX20220323_CaramelFrapp?impolicy=1by1_wide_topcrop_630&crop=180,360,1440,1440&wid=630&hei=630&qlt=85"
  },
  {
    id: 302,
    name: "Mocha Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 6.80,
    rating: "4.8 ★",
    desc: "Şokolad və qəhvə əsaslı buzlu içki.",
    img: "https://lonegoosebakery.com/wp-content/uploads/2025/03/mocha-frappuccino-recipe-main.jpg"
  },
  {
    id: 303,
    name: "Java Chip Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 7.20,
    rating: "4.9 ★",
    desc: "Qəhvə, şokolad çipləri və buzlu qarışıq.",
    img: "https://cms.starbucks.co.id/storage/image/temporary/summernote_image_1648476021.jpg"
  },
  {
    id: 304,
    name: "White Chocolate Mocha Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 7.20,
    rating: "4.8 ★",
    desc: "Ağ şokoladlı buzlu versiya.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_8-HWLbVJbaDsxtRm1o0cyptL7KEfwW67F86QXZIv7AghRt7iJhq8rwCv&s=10"
  },
  {
    id: 305,
    name: "Matcha Crème Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 7.00,
    rating: "4.8 ★",
    desc: "Yaşıl çay (matcha) əsaslı, qəhvəsiz buzlu içki.",
    img: "https://images.getrecipekit.com/20241221124425-img-5769-20-1.jpg?width=1200&quality=90"
  },
  {
    id: 306,
    name: "Strawberries & Crème Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 6.90,
    rating: "4.9 ★",
    desc: "Çiyələk və krem dadlı buzlu içki.",
    img: "https://cloudassets.starbucks.com/is/image/sbuxcorp/SBX20220323_StrawberryFrapp?impolicy=1by1_wide_topcrop_630&crop=180,360,1440,1440&wid=630&hei=630&qlt=85"
  },

  // 4. Çaylar & Matcha
  {
    id: 401,
    name: "Matcha Tea Latte",
    category: "tea",
    type: "drink",
    price: 6.50,
    rating: "4.9 ★",
    desc: "Yaşıl çay tozu və süd.",
    img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 402,
    name: "Chai Tea Latte",
    category: "tea",
    type: "drink",
    price: 6.00,
    rating: "4.8 ★",
    desc: "Ədviyyatlı çay konsentratı və süd.",
    img: "https://www.modernfarmhouseeats.com/wp-content/uploads/2022/01/starbucks-chai-tea-latte-12.jpg"
  },
  {
    id: 403,
    name: "English Breakfast Tea",
    category: "tea",
    type: "drink",
    price: 4.20,
    rating: "4.7 ★",
    desc: "Klassik qara çay.",
    img: "https://cloudassets.starbucks.com/is/image/sbuxcorp/RoyalEnglishBreakfastTea?impolicy=1by1_wide_topcrop_630&crop=180,360,1440,1440&wid=630&hei=630&qlt=85"
  },
  {
    id: 404,
    name: "Earl Grey Tea",
    category: "tea",
    type: "drink",
    price: 4.40,
    rating: "4.8 ★",
    desc: "Berqamot ətirli qara çay.",
    img: "https://tucsontea.com/cdn/shop/files/SP-earl-grey-1000x1000.jpg?v=1734910209"
  },
  {
    id: 405,
    name: "Mint & Herbal Tea",
    category: "tea",
    type: "drink",
    price: 4.50,
    rating: "4.8 ★",
    desc: "Nanə və bitki çayları.",
    img: "https://cdn-allef.nitrocdn.com/srVCBWNuegbwocAiOJUUWBFJUXMzFNKm/assets/images/optimized/rev-b79659c/www.tea-and-coffee.com/wp-content/uploads/2020/05/Peppermint-Tea-Benefits-.jpg"
  },

  // 5. Refreshers & Digər
  {
    id: 501,
    name: "Strawberry Açaí Refresher",
    category: "refreshers",
    type: "drink",
    price: 6.20,
    rating: "4.8 ★",
    desc: "Meyvə dadlı, yüngül kofeinli soyuq içki.",
    img: "https://substackcdn.com/image/fetch/$s_!q0ZV!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7b6c4dbc-61fd-410c-a4d3-676ae04114c0_1200x1800.jpeg"
  },
  {
    id: 502,
    name: "Mango Dragonfruit Refresher",
    category: "refreshers",
    type: "drink",
    price: 6.20,
    rating: "4.9 ★",
    desc: "Manqo və əjdaha meyvəsi aromalı təravətli içki.",
    img: "https://mocktail.net/wp-content/uploads/2022/04/Mango-Dragon-Fruit_lemonade_Recipe_18ig.jpg"
  },
  {
    id: 503,
    name: "Pink Drink",
    category: "refreshers",
    type: "drink",
    price: 6.60,
    rating: "4.9 ★",
    desc: "Çiyələk və hindqozu südü ilə hazırlanmış soyuq içki.",
    img: "https://alekasgettogether.com/wp-content/uploads/2025/01/Pink-Vodka-Cocktail-9.jpg"
  },
  {
    id: 504,
    name: "Hot Chocolate",
    category: "refreshers",
    type: "drink",
    price: 5.50,
    rating: "4.8 ★",
    desc: "İsti şokolad içkisi.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJcdRJJ8omPulwtl4SxtZUHfQvmlGydxBZ59N-AZcuEA&s=10"
  },
  {
    id: 505,
    name: "Steamed Honey Milk",
    category: "refreshers",
    type: "drink",
    price: 3.50,
    rating: "4.7 ★",
    desc: "İsidilmiş süd və təbii bal.",
    img: "https://i.pinimg.com/474x/2c/ca/97/2cca97a9c88ee9545bbb859044829935.jpg"
  },

  // 6. Milli Şirniyyatlar
  {
    id: 611,
    name: "Paxlava",
    category: "national",
    type: "food",
    price: 4.50,
    rating: "5.0 ★",
    desc: "Qoz, hil və şərbətlə lay-lay bişirilmiş ənənəvi paxlava.",
    img: "https://almond.az/storage/cache/700--3b73c67d53c34008f4a3ecb2f88b435b.webp"
  },
  {
    id: 612,
    name: "Şəkərbura",
    category: "national",
    type: "food",
    price: 3.50,
    rating: "4.9 ★",
    desc: "Fındıq və şəkər tozundan naxışlı milli şəkərbura.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrz9c1lD00Q8wOjs8bzTqmFxe3HOXpBtBDCzQshtFD5xiM7nNWjiTbBvCT&s=10"
  },
  {
    id: 613,
    name: "Qoğal",
    category: "national",
    type: "food",
    price: 2.50,
    rating: "4.9 ★",
    desc: "Ədviyyatlı, təzə və yumşaq laylı qoğal.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlvHYr2z0K50i0NCYcCRiGj_CSfq2-lui-ExE9lKYgYq16t9HWUHQEEt8&s=10"
  },
  {
    id: 614,
    name: "Badambura",
    category: "national",
    type: "food",
    price: 4.00,
    rating: "4.9 ★",
    desc: "Badam içlikli, zərif laylı milli şirniyyat.",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Badambura_Novruz_%C5%9Firniyyat%C4%B1.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: 615,
    name: "Şəkər Çörəyi",
    category: "national",
    type: "food",
    price: 2.80,
    rating: "4.8 ★",
    desc: "Ağızda dağılan klassik şəkər çörəyi.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxmm0RmdiLCwSPYTHaCFx3-Uw-ojuztIYAY2Aevrn6GI7J4GD4JM7c6BI&s=10"
  },
  {
    id: 616,
    name: "Bamiyyə",
    category: "national",
    type: "food",
    price: 3.20,
    rating: "4.9 ★",
    desc: "Xırtıldayan xəmir və şərbətli milli bamiyyə.",
    img: "https://persiangood.com/wp-content/uploads/2020/08/1-min-2.jpg"
  },
  {
    id: 617,
    name: "Firni",
    category: "national",
    type: "food",
    price: 3.80,
    rating: "4.8 ★",
    desc: "Düyü unu, süd və darçınlı zərif milli desert.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4hCR0TpMsbRXyeMMrROr2CVed8hWHjz3v8O9iKo9oFd0gbQrh-bqShjA&s=10"
  },

  // 7. Un Məmulatları & Şirniyyatlar
  {
    id: 601,
    name: "Butter Croissant",
    category: "bakery",
    type: "food",
    price: 4.20,
    rating: "4.8 ★",
    desc: "Yağlı klassik kruasan.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSirFrM9HH9tyqWudiNladSK9AcoUhPhQLbtXeqBdJOFq5Othz-yJlQIbA&s=10"
  },
  {
    id: 602,
    name: "Chocolate Croissant",
    category: "bakery",
    type: "food",
    price: 4.80,
    rating: "4.9 ★",
    desc: "Şokoladlı kruasan.",
    img: "https://images.getrecipekit.com/v1608585894_13_vjwdhl.jpg?aspect_ratio=16:9&quality=90"
  },
  {
    id: 603,
    name: "Blueberry Muffin",
    category: "bakery",
    type: "food",
    price: 4.70,
    rating: "4.8 ★",
    desc: "Qaragiləli təzə maffin.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsJpzHijRw6BowtbmTjoQxLTB6iyOiVQA5njFDSTkgjJEIvZ4nfmDRLqB8&s=10"
  },
  {
    id: 604,
    name: "Cinnamon Roll",
    category: "bakery",
    type: "food",
    price: 5.20,
    rating: "4.8 ★",
    desc: "Darçınlı bulka.",
    img: "https://www.sustainablecooks.com/wp-content/uploads/2024/03/overnight-cinnamon-rolls-11.jpg"
  },
  {
    id: 605,
    name: "Chocolate Brownie",
    category: "bakery",
    type: "food",
    price: 4.60,
    rating: "4.9 ★",
    desc: "Tünd şokoladlı brauni.",
    img: "https://www.oetker.in/assets/recipes/assets/9a89b75f976642dcab8ae407e2f4344e/750x910/chocolate-brownie.webp"
  },
  {
    id: 606,
    name: "San Sebastian Cheesecake",
    category: "bakery",
    type: "food",
    price: 7.50,
    rating: "5.0 ★",
    desc: "Karamelləşmiş üst qatlı, kremli çizkeyk.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZA9GGn10TjuhwnDa1MS2Oza3q6UOtYmDJWkz4dQt47N5aAvRkORYXh2a6&s=10"
  },
  {
    id: 607,
    name: "Classic Tiramisu",
    category: "bakery",
    type: "food",
    price: 6.90,
    rating: "4.9 ★",
    desc: "Espresso ilə isladılmış biskvit, maskarpone və kakao.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK29Im8ojC1Txu1Z9QE9uWhqdKa2mT8j28MLu0lAFVivV-8IiqYldqIVSj&s=10"
  },

  // 8. Səhər Yeməkləri & Sendviçlər
  {
    id: 701,
    name: "Egg Bites",
    category: "breakfast",
    type: "food",
    price: 6.40,
    rating: "4.8 ★",
    desc: "Yumurtalı kiçik omlet porsiyaları.",
    img: "https://www.nourish-and-fete.com/wp-content/uploads/2024/09/sausage-cheddar-egg-bites-6.jpg"
  },
  {
    id: 702,
    name: "Breakfast Sandwich",
    category: "breakfast",
    type: "food",
    price: 7.50,
    rating: "4.8 ★",
    desc: "Təzə çörəkdə səhər sendviçi.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMvyDFlR8LidfBKVloLiYy-vSSME8vANI3y6FyiIT_8AxTw32RIXtCC2Q&s=10"
  },
  {
    id: 703,
    name: "Grilled Panini",
    category: "breakfast",
    type: "food",
    price: 7.80,
    rating: "4.7 ★",
    desc: "İsti sendviç/panini.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHFzrqDzz9iy8oQ5ThoieiJEcud0HSPjYZgOk7YavnFCIjHkH7M060rQ1&s=10"
  },
  {
    id: 704,
    name: "Oatmeal & Granola Cup",
    category: "breakfast",
    type: "food",
    price: 5.90,
    rating: "4.8 ★",
    desc: "Yulaf və qranola porsiyası.",
    img: "https://img.buzzfeed.com/thumbnailer-prod-us-east-1/26140aae0e634cb09f80584e00519585/BFV18899_HealthyMuffinTinBreakfasts4Ways_FB1080SQ.jpg"
  },
  {
    id: 705,
    name: "Avocado Toast",
    category: "breakfast",
    type: "food",
    price: 7.90,
    rating: "4.9 ★",
    desc: "Əzilmiş avokado, limon və küncütlü tam taxıl tostu.",
    img: "https://www.dinneratthezoo.com/wp-content/uploads/2018/12/avocado-toast-14.jpg"
  },

  // 9. Ev Üçün Qəhvə & Aksesuarlar
  {
    id: 801,
    name: "Whole Bean Coffee",
    category: "athome",
    type: "food",
    price: 18.00,
    rating: "4.9 ★",
    desc: "Ev üçün dənəvər qəhvə paketi.",
    img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 802,
    name: "Ground Coffee Pack",
    category: "athome",
    type: "food",
    price: 15.50,
    rating: "4.8 ★",
    desc: "Dəmləməyə hazır üyüdülmüş qəhvə.",
    img: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 803,
    name: "Ceramic Mug & Tumbler",
    category: "athome",
    type: "food",
    price: 22.00,
    rating: "4.9 ★",
    desc: "İnci Coffe fincan və termos stəkan.",
    img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 804,
    name: "İnci Reserve Espresso Blend (250g)",
    category: "athome",
    type: "food",
    price: 19.50,
    rating: "5.0 ★",
    desc: "Şokolad və fındıq notlu xüsusi qovrulmuş qəhvə dənələri.",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
  }
];

localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(defaultMenuData));

function getMenuData() {
  return JSON.parse(localStorage.getItem(MENU_STORAGE_KEY)) || defaultMenuData;
}

// ==========================================
// TƏKMİLLƏŞDİRİLMİŞ AXTARIŞ KÖMƏKÇİLƏRİ
// ==========================================
function normalizeSearchText(str = "") {
  const map = {
    "ə": "e", "Ə": "e",
    "ş": "s", "Ş": "s",
    "ç": "c", "Ç": "c",
    "ğ": "g", "Ğ": "g",
    "ı": "i", "İ": "i", "I": "i",
    "ö": "o", "Ö": "o",
    "ü": "u", "Ü": "u"
  };
  return String(str)
    .split("")
    .map(ch => map[ch] || ch)
    .join("")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightMatch(text = "", rawQuery = "") {
  const safeText = escapeHtml(text);
  const terms = normalizeSearchText(rawQuery).split(" ").filter(Boolean);
  if (!terms.length) return safeText;

  const normText = normalizeSearchText(text);
  const matchedRanges = [];

  terms.forEach(term => {
    let fromIdx = 0;
    while (fromIdx < normText.length) {
      const foundIdx = normText.indexOf(term, fromIdx);
      if (foundIdx === -1) break;
      matchedRanges.push([foundIdx, foundIdx + term.length]);
      fromIdx = foundIdx + term.length;
    }
  });

  if (!matchedRanges.length) return safeText;

  matchedRanges.sort((a, b) => a[0] - b[0]);
  const merged = [matchedRanges[0]];
  for (let i = 1; i < matchedRanges.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = matchedRanges[i];
    if (curr[0] <= prev[1]) prev[1] = Math.max(prev[1], curr[1]);
    else merged.push(curr);
  }

  let out = "";
  let cursor = 0;
  merged.forEach(([start, end]) => {
    out += escapeHtml(text.slice(cursor, start));
    out += `<mark class="search-highlight">${escapeHtml(text.slice(start, end))}</mark>`;
    cursor = end;
  });
  out += escapeHtml(text.slice(cursor));
  return out;
}

function matchesSearchQuery(item, rawQuery) {
  const terms = normalizeSearchText(rawQuery).split(" ").filter(Boolean);
  if (!terms.length) return true;

  const haystack = normalizeSearchText([
    item.name,
    item.desc,
    item.category,
    CATEGORY_LABELS[item.category] || ""
  ].join(" "));

  return terms.every(term => haystack.includes(term));
}

// State
let cart = JSON.parse(localStorage.getItem("inci_cart")) || [];
let activeCategory = "all";
let userPoints = Number(localStorage.getItem("inci_points")) || 0;
let promoDiscountRate = 0;

let selectedProduct = null;
let customState = { size: "S (250ml)", sizePrice: 0, milk: "Adi süd", milkPrice: 0, syrup: "Siropsuz", syrupPrice: 0 };

function saveCart() {
  localStorage.setItem("inci_cart", JSON.stringify(cart));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3600);
}

function bumpCartBadge() {
  const cartBtn = document.getElementById("openCartBtn");
  if (!cartBtn) return;
  cartBtn.classList.remove("bump");
  void cartBtn.offsetWidth;
  cartBtn.classList.add("bump");
}

// Mobil menyu
const navLinks = document.getElementById("navLinks");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// 2. Menyunu Render Etmək və Təkmilləşdirilmiş Axtarış
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const searchStatusBar = document.getElementById("searchStatusBar");

function resetSearchQuery() {
  if (!searchInput) return;
  searchInput.value = "";
  renderMenu();
  searchInput.focus();
}

function renderMenu() {
  if (!menuGrid) return;
  const menuData = getMenuData();
  const rawQuery = searchInput ? searchInput.value : "";
  const hasSearch = normalizeSearchText(rawQuery).length > 0;

  if (clearSearchBtn) {
    clearSearchBtn.style.display = hasSearch ? "inline-flex" : "none";
  }

  const filtered = menuData.filter(item => {
    const matchCat = hasSearch ? true : (activeCategory === "all" || item.category === activeCategory);
    return matchCat && matchesSearchQuery(item, rawQuery);
  });

  if (searchStatusBar) {
    if (hasSearch) {
      searchStatusBar.style.display = "flex";
      searchStatusBar.innerHTML = `
        <span>"<strong>${escapeHtml(rawQuery.trim())}</strong>" üzrə bütün menyuda <strong>${filtered.length}</strong> nəticə tapıldı</span>
        <button type="button" class="btn-small" onclick="resetSearchQuery()">Axtarışı Sıfırla</button>
      `;
    } else {
      searchStatusBar.style.display = "none";
      searchStatusBar.innerHTML = "";
    }
  }

  menuGrid.innerHTML = filtered.length ? filtered.map((item, idx) => `
    <div class="menu-card" style="--card-idx: ${idx};">
      <img src="${item.img || FALLBACK_IMG}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title-with-icon">${BRAND_SVG_ICON}<span>${highlightMatch(item.name, rawQuery)}</span></h3>
          <span class="price">${Number(item.price).toFixed(2)} ₼</span>
        </div>
        <div style="color:var(--accent); font-size:0.82rem; font-weight:600; margin-bottom:6px;">
          ${item.rating || "4.9 ★"} • ${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}
        </div>
        <p class="card-desc">${highlightMatch(item.desc, rawQuery)}</p>
        <button class="add-btn" onclick="openCustomizeModal(${item.id})">
          ${item.type === "drink" ? "🎛️ Seç və Əlavə Et" : "+ Səbətə Əlavə Et"}
        </button>
      </div>
    </div>
  `).join("") : `
    <div style="grid-column: 1 / -1; text-align:center; padding: 32px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px;">
      <p class="muted-text" style="margin-bottom:14px;">"<strong>${escapeHtml(rawQuery.trim())}</strong>" sorğusuna uyğun məhsul tapılmadı.</p>
      <button type="button" class="btn btn-outline" onclick="resetSearchQuery()">Bütün Menyunu Göstər</button>
    </div>
  `;
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    if (searchInput && searchInput.value.trim()) {
      searchInput.value = "";
    }
    renderMenu();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", renderMenu);
  searchInput.addEventListener("keydown", e => {
    if (e.key === "Escape" && searchInput.value) {
      resetSearchQuery();
    }
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", resetSearchQuery);
}

// 3. Fərdiləşdirmə Modalı
const customModal = document.getElementById("customModal");

function openCustomizeModal(id) {
  selectedProduct = getMenuData().find(p => p.id === id);
  if (!selectedProduct) return;

  if (selectedProduct.type === "food") {
    addItemToCart({
      cartKey: `${selectedProduct.id}-std`,
      id: selectedProduct.id,
      name: selectedProduct.name,
      unitPrice: Number(selectedProduct.price),
      details: "Standart porsiya",
      qty: 1
    });
    return;
  }

  const modalImg = document.getElementById("modalImg");
  modalImg.onerror = () => { modalImg.onerror = null; modalImg.src = FALLBACK_IMG; };
  modalImg.src = selectedProduct.img || FALLBACK_IMG;
  document.getElementById("modalTitle").textContent = selectedProduct.name;
  document.getElementById("modalDesc").textContent = selectedProduct.desc;

  customState = { size: "S (250ml)", sizePrice: 0, milk: "Adi süd", milkPrice: 0, syrup: "Siropsuz", syrupPrice: 0 };
  document.querySelectorAll(".option-pills").forEach(group => {
    group.querySelectorAll(".pill").forEach((p, idx) => p.classList.toggle("active", idx === 0));
  });

  updateModalPrice();
  customModal.classList.add("open");
}

function setupPillGroup(containerId, keyName, priceKey) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      customState[keyName] = pill.dataset.val;
      customState[priceKey] = parseFloat(pill.dataset.price);
      updateModalPrice();
    });
  });
}

setupPillGroup("sizeOptions", "size", "sizePrice");
setupPillGroup("milkOptions", "milk", "milkPrice");
setupPillGroup("syrupOptions", "syrup", "syrupPrice");

function updateModalPrice() {
  if (!selectedProduct) return;
  const total = Number(selectedProduct.price) + customState.sizePrice + customState.milkPrice + customState.syrupPrice;
  document.getElementById("modalTotalPrice").textContent = `${total.toFixed(2)} ₼`;
}

const confirmCustomBtn = document.getElementById("confirmCustomBtn");
if (confirmCustomBtn) {
  confirmCustomBtn.addEventListener("click", () => {
    if (!selectedProduct) return;
    const unitPrice = Number(selectedProduct.price) + customState.sizePrice + customState.milkPrice + customState.syrupPrice;
    const details = `${customState.size} • ${customState.milk} • ${customState.syrup}`;
    const cartKey = `${selectedProduct.id}-${details}`;

    addItemToCart({
      cartKey,
      id: selectedProduct.id,
      name: selectedProduct.name,
      unitPrice,
      details,
      qty: 1
    });

    customModal.classList.remove("open");
  });
}

const closeCustomModalBtn = document.getElementById("closeCustomModal");
if (closeCustomModalBtn) {
  closeCustomModalBtn.addEventListener("click", () => customModal.classList.remove("open"));
}

// 4. Səbət, Promo-kod (INCI10), Çatdırılma və Bonus Endirimi
function addItemToCart(newItem) {
  const existing = cart.find(i => i.cartKey === newItem.cartKey);
  if (existing) existing.qty += 1;
  else cart.push(newItem);
  saveCart();
  updateCartUI();
  bumpCartBadge();
  showToast(`✔ ${newItem.name} səbətə əlavə olundu`);
}

function changeQty(cartKey, delta) {
  const item = cart.find(i => i.cartKey === cartKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.cartKey !== cartKey);
  saveCart();
  updateCartUI();
}

const applyPromoBtn = document.getElementById("applyPromoBtn");
if (applyPromoBtn) {
  applyPromoBtn.addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    if (code === "INCI10") {
      promoDiscountRate = 0.10;
      showToast("🎉 INCI10 tətbiq edildi! 10% endirim");
    } else {
      promoDiscountRate = 0;
      showToast("❌ Yanlış promo-kod (INCI10 sınayın)");
    }
    updateCartUI();
  });
}

const useBonusCheck = document.getElementById("useBonusCheck");
if (useBonusCheck) {
  useBonusCheck.addEventListener("change", updateCartUI);
}

document.querySelectorAll('input[name="orderType"]').forEach(radio => {
  radio.addEventListener("change", () => {
    syncAddressField();
    updateCartUI();
  });
});

function syncAddressField() {
  const addrInput = document.getElementById("customerAddress");
  const checked = document.querySelector('input[name="orderType"]:checked');
  if (!addrInput || !checked) return;
  addrInput.required = checked.value === "Çatdırılma";
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subTotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  const redeemBox = document.getElementById("redeemBox");
  const bonusCheck = document.getElementById("useBonusCheck");
  if (redeemBox && bonusCheck) {
    redeemBox.style.display = userPoints >= 200 ? "flex" : "none";
    if (userPoints < 200) bonusCheck.checked = false;
  }

  let discount = subTotal * promoDiscountRate;
  if (bonusCheck && bonusCheck.checked && userPoints >= 200) discount += 5.00;
  const discountedSubtotal = Math.max(0, subTotal - discount);

  const checkedType = document.querySelector('input[name="orderType"]:checked');
  const isDelivery = checkedType && checkedType.value === "Çatdırılma";
  const deliveryFee = (isDelivery && cart.length > 0 && discountedSubtotal < FREE_DELIVERY_THRESHOLD)
    ? STANDARD_DELIVERY_FEE
    : 0;

  const finalTotal = discountedSubtotal + deliveryFee;

  if (document.getElementById("cartCount")) document.getElementById("cartCount").textContent = totalCount;
  if (document.getElementById("subTotal")) document.getElementById("subTotal").textContent = `${subTotal.toFixed(2)} ₼`;
  if (document.getElementById("discountAmount")) document.getElementById("discountAmount").textContent = `-${discount.toFixed(2)} ₼`;
  if (document.getElementById("cartTotal")) {
    const delLabel = isDelivery && cart.length > 0
      ? (deliveryFee === 0 ? " (Çatdırılma PULSUZ)" : ` (+${deliveryFee.toFixed(2)} ₼ çatdırılma)`)
      : "";
    document.getElementById("cartTotal").textContent = `${finalTotal.toFixed(2)} ₼${delLabel}`;
  }

  const cartItemsContainer = document.getElementById("cartItems");
  if (!cartItemsContainer) return;
  if (!cart.length) {
    cartItemsContainer.innerHTML = `<p class="muted-text" style="text-align:center; margin-top:40px;">Səbətiniz boşdur.<br><small>25.00 ₼ və üzəri sifarişdə çatdırılma pulsuzdur.</small></p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div class="item-meta">${item.details}</div>
        <div style="color:var(--accent); font-weight:700; font-size:0.9rem;">${(item.unitPrice * item.qty).toFixed(2)} ₼</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.cartKey}', -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.cartKey}', 1)">+</button>
      </div>
    </div>
  `).join("");
}

// 5. Loyallıq UI
function updateLoyaltyUI() {
  if (!document.getElementById("userPoints")) return;
  document.getElementById("userPoints").textContent = userPoints;
  const pct = Math.min(100, (userPoints / 200) * 100);
  document.getElementById("pointsProgress").style.width = `${pct}%`;

  const hint = document.getElementById("pointsHint");
  const tier = document.getElementById("tierBadge");

  if (userPoints >= 500) tier.textContent = "Qızıl Üzv";
  else if (userPoints >= 200) tier.textContent = "Gümüş Üzv";
  else tier.textContent = "Bürünc Üzv";

  hint.textContent = userPoints >= 200
    ? "🎉 Təbriklər! Səbətdə 5.00 ₼ bonus endirimi aktivdir."
    : `Endirim üçün daha ${200 - userPoints} xal lazımdır`;
}

// 6. Sifariş Təsdiqi
const checkoutFormEl = document.getElementById("checkoutForm");
if (checkoutFormEl) {
  checkoutFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!cart.length) return showToast("⚠️ Səbətiniz boşdur!");

    const customer = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    const finalAmount = parseFloat(document.getElementById("cartTotal").textContent) || 0;
    const usedBonus = document.getElementById("useBonusCheck").checked;

    if (orderType === "Çatdırılma" && !address) {
      return showToast("⚠️ Çatdırılma üçün ünvan daxil edin!");
    }

    if (usedBonus) userPoints = Math.max(0, userPoints - 200);
    const earnedPoints = Math.round(finalAmount * 10);
    userPoints += earnedPoints;
    localStorage.setItem("inci_points", userPoints);

    const itemsSummary = cart.map(i => `${i.name} (${i.details}) x${i.qty}`).join(" | ");
    const orderNumber = "IC-" + Math.floor(10000 + Math.random() * 90000);
    const dailyMessage = DAILY_MESSAGES[Math.floor(Math.random() * DAILY_MESSAGES.length)];

    const newOrder = {
      id: orderNumber,
      date: new Date().toLocaleString("az-AZ"),
      customer,
      phone,
      address,
      items: itemsSummary,
      total: `${finalAmount.toFixed(2)} ₼`,
      type: orderType,
      status: "Təsdiqləndi",
      dailyMessage
    };

    const history = JSON.parse(localStorage.getItem("inci_history")) || [];
    history.unshift(newOrder);
    localStorage.setItem("inci_history", JSON.stringify(history));

    const tgMsg = `☕ <b>İNCİ COFFE — YENİ SİFARİŞ #${orderNumber}</b>\n\n` +
                  `👤 <b>Müştəri:</b> ${customer}\n` +
                  `📞 <b>Telefon:</b> ${phone}\n` +
                  `🚚 <b>Növ:</b> ${orderType} ${address ? '(' + address + ')' : ''}\n` +
                  `🧾 <b>Məhsullar:</b>\n${cart.map(i => `• ${i.name} (${i.details}) x${i.qty}`).join("\n")}\n\n` +
                  `💰 <b>Yekun Məbləğ:</b> ${finalAmount.toFixed(2)} ₼\n` +
                  `💌 <b>Günün mesajı:</b> ${dailyMessage}`;
    await sendTelegramNotification(tgMsg);

    showToast(`✅ Sifariş ${orderNumber} təsdiqləndi! +${earnedPoints} xal • ${dailyMessage}`);

    cart = [];
    saveCart();
    promoDiscountRate = 0;
    document.getElementById("promoInput").value = "";
    updateCartUI();
    updateLoyaltyUI();
    e.target.reset();
    syncAddressField();
    closeCart();
  });
}

// 7. İnteraktiv Kofe və Məhsul Testi
const quizSteps = [
  {
    q: "1. İndi nə istəyirsiniz?",
    options: [
      { text: "☕ İçki (kofe, çay və ya sərinləşdirici)", val: "drink", label: "İçki" },
      { text: "🍯 Milli şirniyyat, yemək və ya ev üçün məhsul", val: "food", label: "Şirniyyat / Yemək" }
    ]
  },
  {
    q: "2. Temperatur və ya vaxt seçiminiz?",
    options: [
      { text: "🔥 İsti / Səhər enerjisi", val: "hot", label: "İsti / Səhər" },
      { text: "🧊 Soyuq / Təravətli / Evdə", val: "cold", label: "Soyuq / Evdə" }
    ]
  },
  {
    q: "3. Dad və xarakter seçiminiz?",
    options: [
      { text: "🍫 Şirin, kremli və ya şokoladlı", val: "sweet", label: "Şirin & Kremli" },
      { text: "⚡ Tünd, kofeinli və ya balanslı", val: "strong", label: "Tünd & Balanslı" }
    ]
  },
  {
    q: "4. Əhvalınız hansına yaxındır?",
    options: [
      { text: "✨ Xüsusi və fərqli ləzzət", val: "special", label: "Xüsusi Ləzzət" },
      { text: "🌿 Klassik və rahat seçim", val: "classic", label: "Klassik Seçim" }
    ]
  }
];
let quizAnswers = [];

function resolveQuizRecommendation(answers, menuItems) {
  const [kind, temp, taste, mood] = answers;
  let recId = 103;

  if (kind === "drink") {
    if (temp === "hot" && taste === "sweet") recId = mood === "special" ? 105 : 104;
    else if (temp === "hot" && taste === "strong") recId = mood === "special" ? 107 : 101;
    else if (temp === "cold" && taste === "sweet") recId = mood === "special" ? 303 : 203;
    else if (temp === "cold" && taste === "strong") recId = mood === "special" ? 206 : 202;
  } else {
    if (temp === "hot" && taste === "sweet") recId = mood === "special" ? 611 : 612;
    else if (temp === "hot" && taste === "strong") recId = mood === "special" ? 613 : 702;
    else if (temp === "cold" && taste === "sweet") recId = mood === "special" ? 614 : 605;
    else if (temp === "cold" && taste === "strong") recId = mood === "special" ? 801 : 802;
  }

  return menuItems.find(p => p.id === recId) || menuItems[0];
}

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  if (!container) return;
  if (quizAnswers.length < quizSteps.length) {
    const stepIdx = quizAnswers.length;
    const step = quizSteps[stepIdx];
    container.innerHTML = `
      <div class="quiz-progress-row">
        <span>Sual ${stepIdx + 1} / ${quizSteps.length}</span>
        ${stepIdx > 0 ? `<button type="button" class="btn-small" style="padding:4px 10px; font-size:0.75rem;" onclick="stepBackQuiz()">← Geri</button>` : ""}
      </div>
      <h4>${step.q}</h4>
      <div class="quiz-options">
        ${step.options.map(o => `<button class="quiz-opt-btn" onclick="answerQuiz('${o.val}')">${o.text}</button>`).join("")}
      </div>
    `;
  } else {
    const menuItems = getMenuData();
    const rec = resolveQuizRecommendation(quizAnswers, menuItems);
    const chosenLabels = quizAnswers.map((val, idx) => {
      const found = quizSteps[idx]?.options.find(o => o.val === val);
      return found ? found.label : val;
    });

    container.innerHTML = `
      <span class="badge">Cavablarınıza Uyğun Tövsiyə</span>
      <div class="quiz-summary-tags">
        ${chosenLabels.map(lbl => `<span class="quiz-tag">✔ ${lbl}</span>`).join("")}
      </div>
      <h3 class="card-title-with-icon" style="font-size:1.3rem;">${BRAND_SVG_ICON}<span>${rec.name} — ${Number(rec.price).toFixed(2)} ₼</span></h3>
      <p class="muted-text" style="margin:8px 0 16px;">${rec.desc}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="openCustomizeModal(${rec.id})">${rec.type === "drink" ? "Seç və Sifariş Et" : "Səbətə Əlavə Et"}</button>
        <button class="btn btn-outline" onclick="resetQuiz()">Yenidən Test Et</button>
      </div>
    `;
  }
}

function answerQuiz(val) { quizAnswers.push(val); renderQuiz(); }
function stepBackQuiz() { quizAnswers.pop(); renderQuiz(); }
function resetQuiz() { quizAnswers = []; renderQuiz(); }

// 8. Səbət və Sifariş Tarixçəsi
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
if (openCartBtn && cartDrawer && cartOverlay) {
  openCartBtn.addEventListener("click", () => {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
  });
}
function closeCart() {
  if (cartDrawer) cartDrawer.classList.remove("open");
  if (cartOverlay) cartOverlay.classList.remove("open");
}
const closeCartBtn = document.getElementById("closeCartBtn");
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

const historyModal = document.getElementById("historyModal");
const openHistoryBtn = document.getElementById("openHistoryBtn");
if (openHistoryBtn && historyModal) {
  openHistoryBtn.addEventListener("click", () => {
    const orderHistory = JSON.parse(localStorage.getItem("inci_history")) || [];
    const list = document.getElementById("historyList");
    list.innerHTML = orderHistory.length ? orderHistory.map(o => `
      <div class="history-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="color:var(--accent);">Sifariş ${o.id} (${o.type})</strong>
          <span class="status-badge">${o.status || "Təsdiqləndi"}</span>
        </div>
        <div class="muted-text" style="font-size:0.78rem; margin:4px 0;">${o.date} • <strong>${o.total}</strong></div>
        <div>${o.items}</div>
        ${o.dailyMessage ? `<div style="margin-top:8px; padding:8px; border-radius:8px; background:rgba(212,163,115,0.12); color:var(--accent);">💌 <strong>Günün mesajı:</strong> ${o.dailyMessage}</div>` : ""}
      </div>
    `).join("") : `<p class="muted-text">Hələ ki, heç bir sifarişiniz yoxdur.</p>`;
    historyModal.classList.add("open");
  });
}
const closeHistoryModalBtn = document.getElementById("closeHistoryModal");
if (closeHistoryModalBtn && historyModal) {
  closeHistoryModalBtn.addEventListener("click", () => historyModal.classList.remove("open"));
}

// Başlanğıc renderlər
renderMenu();
updateCartUI();
updateLoyaltyUI();
renderQuiz();
syncAddressField();