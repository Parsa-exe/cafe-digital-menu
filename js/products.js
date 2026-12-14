/* داده‌های فرضی منو. نام، قیمت، توضیح و تصویر را همین‌جا ویرایش کنید.
   image خالی = تصویر گرافیکی پیش‌فرض؛ برای عکس واقعی: image: "assets/images/espresso.webp" */
const CATEGORIES = [
  { id: "hot", name: "قهوه گرم" }, { id: "cold", name: "نوشیدنی سرد" },
  { id: "tea", name: "چای و دمنوش" }, { id: "smoothie", name: "اسموتی" },
  { id: "shake", name: "شیک" }, { id: "icecream", name: "بستنی" },
  { id: "dessert", name: "دسر" }, { id: "food", name: "غذا و میان‌وعده" }
];
const PRODUCTS = [
  { id: "hot-1", name: "اسپرسو", category: "hot", description: "شات غلیظ با کرمای طلایی.", ingredients: ["دانه قهوه", "آب"], price: 70000, image: "assets/images/coffee.svg", bestseller: false, badge: "" },
  { id: "hot-2", name: "لاته", category: "hot", description: "اسپرسو و شیر بخار‌داده با فوم نرم.", ingredients: ["اسپرسو", "شیر"], price: 120000, image: "assets/images/coffee.svg", bestseller: true, badge: "پرفروش" },
  { id: "hot-3", name: "کاپوچینو", category: "hot", description: "تعادل اسپرسو، شیر و فوم غلیظ.", ingredients: ["اسپرسو", "شیر", "فوم شیر"], price: 125000, image: "assets/images/coffee.svg", bestseller: false, badge: "" },
  { id: "hot-4", name: "موکا", category: "hot", description: "قهوه و شکلات تلخ با شیر گرم.", ingredients: ["اسپرسو", "شکلات", "شیر"], price: 140000, image: "assets/images/coffee.svg", bestseller: false, badge: "" },
  { id: "cold-1", name: "آیس لاته", category: "cold", description: "لاته سرد با یخ فراوان.", ingredients: ["اسپرسو", "شیر", "یخ"], price: 130000, image: "assets/images/iced.svg", bestseller: true, badge: "ویژه" },
  { id: "cold-2", name: "کلد برو", category: "cold", description: "قهوه دم‌سرد ۱۲ ساعته، صاف و ملایم.", ingredients: ["قهوه", "آب سرد"], price: 135000, image: "assets/images/iced.svg", bestseller: false, badge: "" },
  { id: "cold-3", name: "لیموناد نعنا", category: "cold", description: "لیمو تازه و نعنا، خنک و ترش‌شیرین.", ingredients: ["لیمو", "نعنا", "شکر"], price: 95000, image: "assets/images/iced.svg", bestseller: false, badge: "" },
  { id: "cold-4", name: "آفوگاتو", category: "cold", description: "بستنی وانیلی با شات اسپرسو.", ingredients: ["بستنی وانیل", "اسپرسو"], price: 150000, image: "assets/images/iced.svg", bestseller: false, badge: "" },
  { id: "tea-1", name: "چای ماسالا", category: "tea", description: "چای با ادویه‌های گرم و شیر.", ingredients: ["چای سیاه", "هل", "دارچین", "شیر"], price: 90000, image: "assets/images/tea.svg", bestseller: false, badge: "" },
  { id: "tea-2", name: "دمنوش بهارنارنج", category: "tea", description: "دمنوش معطر و آرامش‌بخش.", ingredients: ["بهارنارنج", "نبات"], price: 85000, image: "assets/images/tea.svg", bestseller: false, badge: "" },
  { id: "tea-3", name: "چای سبز و عسل", category: "tea", description: "چای سبز ملایم با عسل.", ingredients: ["چای سبز", "عسل"], price: 80000, image: "assets/images/tea.svg", bestseller: false, badge: "" },
  { id: "tea-4", name: "دمنوش به‌لیمو", category: "tea", description: "به‌لیمو و گل‌گاوزبان.", ingredients: ["به‌لیمو", "گل‌گاوزبان"], price: 85000, image: "assets/images/tea.svg", bestseller: false, badge: "" },
  { id: "smoothie-1", name: "اسموتی انبه", category: "smoothie", description: "انبه رسیده با ماست و یخ.", ingredients: ["انبه", "ماست", "یخ"], price: 125000, image: "assets/images/smoothie.svg", bestseller: false, badge: "" },
  { id: "smoothie-2", name: "اسموتی توت‌فرنگی", category: "smoothie", description: "توت‌فرنگی و موز، خوش‌رنگ و سبک.", ingredients: ["توت‌فرنگی", "موز", "شیر"], price: 125000, image: "assets/images/smoothie.svg", bestseller: true, badge: "پرفروش" },
  { id: "smoothie-3", name: "اسموتی سبز", category: "smoothie", description: "اسفناج، سیب و کیوی.", ingredients: ["اسفناج", "سیب", "کیوی"], price: 120000, image: "assets/images/smoothie.svg", bestseller: false, badge: "" },
  { id: "smoothie-4", name: "اسموتی آلبالو", category: "smoothie", description: "آلبالو و ماست، کمی ترش.", ingredients: ["آلبالو", "ماست", "عسل"], price: 115000, image: "assets/images/smoothie.svg", bestseller: false, badge: "" },
  { id: "shake-1", name: "شیک شکلات", category: "shake", description: "شکلات تلخ و بستنی، غلیظ.", ingredients: ["شکلات", "بستنی", "شیر"], price: 140000, image: "assets/images/shake.svg", bestseller: false, badge: "" },
  { id: "shake-2", name: "شیک وانیل", category: "shake", description: "کلاسیک و خامه‌ای.", ingredients: ["بستنی وانیل", "شیر"], price: 130000, image: "assets/images/shake.svg", bestseller: false, badge: "" },
  { id: "shake-3", name: "شیک کره بادام‌زمینی", category: "shake", description: "کره بادام‌زمینی و موز.", ingredients: ["بادام‌زمینی", "موز", "شیر"], price: 150000, image: "assets/images/shake.svg", bestseller: false, badge: "" },
  { id: "shake-4", name: "شیک نوتلا", category: "shake", description: "فندق و شکلات با خامه.", ingredients: ["نوتلا", "بستنی", "شیر"], price: 155000, image: "assets/images/shake.svg", bestseller: false, badge: "" },
  { id: "icecream-1", name: "بستنی وانیل", category: "icecream", description: "دو اسکوپ وانیل طبیعی.", ingredients: ["شیر", "خامه", "وانیل"], price: 80000, image: "assets/images/icecream.svg", bestseller: false, badge: "" },
  { id: "icecream-2", name: "بستنی شکلات", category: "icecream", description: "شکلات تلخ و غلیظ.", ingredients: ["شیر", "کاکائو"], price: 85000, image: "assets/images/icecream.svg", bestseller: false, badge: "" },
  { id: "icecream-3", name: "بستنی زعفرانی", category: "icecream", description: "زعفران و پسته.", ingredients: ["شیر", "زعفران", "پسته"], price: 95000, image: "assets/images/icecream.svg", bestseller: false, badge: "" },
  { id: "icecream-4", name: "بستنی میوه‌ای", category: "icecream", description: "سوربه فصل، بدون لبنیات.", ingredients: ["میوه فصل", "شکر"], price: 85000, image: "assets/images/icecream.svg", bestseller: false, badge: "" },
  { id: "dessert-1", name: "چیزکیک", category: "dessert", description: "پنیر خامه‌ای با پایه بیسکویتی.", ingredients: ["پنیر خامه‌ای", "بیسکویت", "کره"], price: 160000, image: "assets/images/dessert.svg", bestseller: true, badge: "ویژه" },
  { id: "dessert-2", name: "براونی", category: "dessert", description: "براونی گرم، بیرون ترد و داخل نرم.", ingredients: ["شکلات", "کره", "گردو"], price: 130000, image: "assets/images/dessert.svg", bestseller: false, badge: "" },
  { id: "dessert-3", name: "تیرامیسو", category: "dessert", description: "لایه‌های قهوه و ماسکارپونه.", ingredients: ["ماسکارپونه", "قهوه", "کاکائو"], price: 165000, image: "assets/images/dessert.svg", bestseller: false, badge: "" },
  { id: "dessert-4", name: "کیک هویج", category: "dessert", description: "هویج، گردو و دارچین.", ingredients: ["هویج", "گردو", "دارچین"], price: 125000, image: "assets/images/dessert.svg", bestseller: false, badge: "" },
  { id: "food-1", name: "ساندویچ مرغ و پستو", category: "food", description: "مرغ گریل با پستو در نان تازه.", ingredients: ["مرغ", "پستو", "نان"], price: 220000, image: "assets/images/food.svg", bestseller: false, badge: "" },
  { id: "food-2", name: "کروسان کره‌ای", category: "food", description: "کروسان کره‌ای تازه‌پخت.", ingredients: ["آرد", "کره"], price: 95000, image: "assets/images/food.svg", bestseller: false, badge: "" },
  { id: "food-3", name: "املت سبزیجات", category: "food", description: "تخم‌مرغ با سبزیجات و نان.", ingredients: ["تخم‌مرغ", "گوجه", "فلفل"], price: 180000, image: "assets/images/food.svg", bestseller: false, badge: "" },
  { id: "food-4", name: "سالاد سزار", category: "food", description: "کاهو، مرغ و پارمزان.", ingredients: ["کاهو", "مرغ", "پارمزان"], price: 210000, image: "assets/images/food.svg", bestseller: false, badge: "" }
];
