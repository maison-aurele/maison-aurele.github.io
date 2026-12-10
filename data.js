/* بيانات المتجر التجريبي — كل الأسماء والأسعار خيالية */
const LANGS = ['ar', 'en', 'fr'];

/* كلمة سر صاحب المحل للوحة التحكم — غيّرها من هنا.
   تنبيه: دي حماية للعرض التجريبي فقط، أي حد يقدر يقرأ الملف ده. */
const OWNER_PASSWORD = 'aurele-2026';

const CURRENCIES = {
  EUR: { rate: 1, sym: '€' },
  GBP: { rate: 0.86, sym: '£' },
  CHF: { rate: 0.94, sym: 'CHF' },
  USD: { rate: 1.08, sym: '$' }
};

/* الشحن والضريبة حسب الدولة (أرقام تجريبية) */
const COUNTRIES = {
  FR: { n: ['فرنسا', 'France', 'France'], vat: 20, ship: 6 },
  DE: { n: ['ألمانيا', 'Germany', 'Allemagne'], vat: 19, ship: 8 },
  IT: { n: ['إيطاليا', 'Italy', 'Italie'], vat: 22, ship: 9 },
  ES: { n: ['إسبانيا', 'Spain', 'Espagne'], vat: 21, ship: 9 },
  NL: { n: ['هولندا', 'Netherlands', 'Pays-Bas'], vat: 21, ship: 8 },
  BE: { n: ['بلجيكا', 'Belgium', 'Belgique'], vat: 21, ship: 7 },
  GB: { n: ['بريطانيا', 'United Kingdom', 'Royaume-Uni'], vat: 20, ship: 14 },
  CH: { n: ['سويسرا', 'Switzerland', 'Suisse'], vat: 8.1, ship: 15 }
};
const FREE_SHIP = 120;

const FAMILIES = {
  floral: ['زهري', 'Floral', 'Floral'],
  woody: ['خشبي', 'Woody', 'Boisé'],
  oriental: ['شرقي', 'Amber', 'Ambré'],
  fresh: ['منعش', 'Fresh', 'Frais'],
  citrus: ['حمضيات', 'Citrus', 'Hespéridé'],
  gourmand: ['حلو', 'Gourmand', 'Gourmand']
};

const GENDERS = {
  women: ['نسائي', 'Women', 'Femme'],
  men: ['رجالي', 'Men', 'Homme'],
  unisex: ['للجنسين', 'Unisex', 'Mixte']
};

const SEASONS = {
  spring: ['الربيع', 'Spring', 'Printemps'],
  summer: ['الصيف', 'Summer', 'Été'],
  autumn: ['الخريف', 'Autumn', 'Automne'],
  winter: ['الشتاء', 'Winter', 'Hiver']
};

const NOTES = {
  bergamot: ['برغموت', 'Bergamot', 'Bergamote'], lemon: ['ليمون', 'Lemon', 'Citron'],
  neroli: ['نيرولي', 'Neroli', 'Néroli'], mandarin: ['يوسفي', 'Mandarin', 'Mandarine'],
  pear: ['كمثرى', 'Pear', 'Poire'], pepper: ['فلفل وردي', 'Pink pepper', 'Baie rose'],
  mint: ['نعناع', 'Mint', 'Menthe'], sea: ['نسيم البحر', 'Sea breeze', 'Brise marine'],
  rose: ['ورد', 'Rose', 'Rose'], jasmine: ['ياسمين', 'Jasmine', 'Jasmin'],
  iris: ['سوسن', 'Iris', 'Iris'], lavender: ['لافندر', 'Lavender', 'Lavande'],
  peony: ['فاوانيا', 'Peony', 'Pivoine'], sage: ['مريمية', 'Sage', 'Sauge'],
  fig: ['تين', 'Fig', 'Figue'], cinnamon: ['قرفة', 'Cinnamon', 'Cannelle'],
  oud: ['عود', 'Oud', 'Oud'], sandal: ['خشب الصندل', 'Sandalwood', 'Santal'],
  cedar: ['خشب الأرز', 'Cedar', 'Cèdre'], vetiver: ['فيتيفر', 'Vetiver', 'Vétiver'],
  amber: ['عنبر', 'Amber', 'Ambre'], musk: ['مسك', 'Musk', 'Musc'],
  vanilla: ['فانيليا', 'Vanilla', 'Vanille'], tonka: ['تونكا', 'Tonka', 'Tonka'],
  leather: ['جلد', 'Leather', 'Cuir'], patchouli: ['باتشولي', 'Patchouli', 'Patchouli']
};

/* id, الاسم, المدينة, الجنس, العائلة, سعر 50ml, تقييم, عدد التقييمات, المخزون, شكل الزجاجة, لونين, النوتات, ثبات, فوحان, فصول, شارة, وصف */
const RAW = [
 ['nuit-doree','Nuit Dorée','Paris','women','oriental',98,4.9,412,24,0,'#d99a3d','#7a3b12',[['bergamot','pepper'],['jasmine','rose'],['amber','vanilla','musk']],9,8,['autumn','winter'],'best',['ليلة باريسية دافئة من العنبر والفانيليا.','A warm Parisian night of amber and vanilla.','Une nuit parisienne chaude, ambre et vanille.']],
 ['brise-azur','Brise d’Azur','Nice','unisex','fresh',72,4.6,238,41,1,'#7fc4dd','#1f6f8b',[['sea','lemon'],['sage','neroli'],['cedar','musk']],6,6,['spring','summer'],'new',['هواء الريفييرا المالح في زجاجة.','The salty air of the Riviera, bottled.','L’air salé de la Riviera en flacon.']],
 ['cuir-florence','Cuir de Florence','Firenze','men','woody',115,4.8,187,12,2,'#8a5a36','#2f1c10',[['bergamot','pepper'],['iris','leather'],['vetiver','amber']],10,7,['autumn','winter'],'',['جلد إيطالي ناعم مع السوسن.','Supple Italian leather softened with iris.','Cuir italien souple adouci d’iris.']],
 ['rose-grasse','Rose de Grasse','Grasse','women','floral',89,4.7,356,33,3,'#eba3ae','#a63d55',[['pear','pepper'],['rose','peony'],['musk','patchouli']],7,7,['spring','summer'],'best',['ورد مقطوف مع أول ضوء الصباح.','Roses picked at first morning light.','Des roses cueillies à l’aube.']],
 ['alpine-vert','Alpine Vert','Zürich','men','fresh',68,4.4,121,57,1,'#8fc9a3','#2d6a4f',[['mint','lemon'],['lavender','sage'],['cedar','vetiver']],5,6,['spring','summer'],'',['انتعاش جبال الألب بعد المطر.','Alpine freshness after the rain.','La fraîcheur des Alpes après la pluie.']],
 ['oud-vienne','Oud de Vienne','Wien','unisex','oriental',165,4.9,98,6,2,'#6b3f6e','#1e0f22',[['cinnamon','pepper'],['oud','rose'],['amber','sandal','leather']],12,9,['winter','autumn'],'limited',['عود فاخر بطابع أوبرالي.','Opulent oud with an opera-house soul.','Un oud opulent, à l’âme d’opéra.']],
 ['soleil-sicile','Soleil de Sicile','Palermo','unisex','citrus',64,4.5,274,48,0,'#f4cd4c','#d97a0b',[['lemon','mandarin','bergamot'],['neroli','jasmine'],['cedar','musk']],5,5,['summer'],'sale',['شمس صقلية وبساتين الليمون.','Sicilian sun over lemon groves.','Le soleil sicilien sur les citronniers.']],
 ['vanille-brux','Vanille Bruxelles','Bruxelles','women','gourmand',79,4.6,203,29,3,'#e8c9a0','#8f5e2f',[['mandarin','cinnamon'],['vanilla','iris'],['tonka','sandal']],8,7,['winter','autumn'],'',['حلاوة محلات الشوكولاتة القديمة.','The sweetness of old chocolate shops.','La douceur des vieilles chocolateries.']],
 ['santal-nord','Santal du Nord','Copenhagen','unisex','woody',108,4.7,144,18,1,'#d8c3a5','#6f5334',[['pepper','bergamot'],['sandal','iris'],['cedar','musk','amber']],9,6,['autumn','spring'],'new',['هدوء اسكندنافي من الصندل والأرز.','Scandinavian calm of sandalwood and cedar.','Le calme scandinave du santal et du cèdre.']],
 ['jardin-seville','Jardin de Séville','Sevilla','women','floral',76,4.3,167,0,0,'#f6a96c','#c4492b',[['mandarin','pear'],['neroli','jasmine','peony'],['musk','vanilla']],6,6,['spring','summer'],'',['زهر البرتقال في حدائق الأندلس.','Orange blossom in Andalusian gardens.','La fleur d’oranger des jardins andalous.']],
 ['noir-london','Noir de Londres','London','men','woody',94,4.5,219,22,2,'#55606e','#14181f',[['pepper','sage'],['lavender','patchouli'],['vetiver','leather','tonka']],8,8,['winter','autumn'],'best',['أناقة ليل لندن الضبابي.','The elegance of a foggy London night.','L’élégance d’une nuit londonienne.']],
 ['miel-lisboa','Miel de Lisboa','Lisboa','unisex','gourmand',69,4.4,88,35,3,'#eeb54a','#9c5a10',[['fig','lemon'],['cinnamon','jasmine'],['vanilla','amber']],7,5,['autumn','spring'],'sale',['تين وعسل على شرفة برتغالية.','Fig and honey on a Portuguese terrace.','Figue et miel sur une terrasse.']]
];

const PRODUCTS = RAW.map(r => ({
  id: r[0], name: r[1], city: r[2], gender: r[3], family: r[4], price: r[5], rating: r[6], count: r[7],
  stock: r[8], shape: r[9], c1: r[10], c2: r[11], notes: { top: r[12][0], heart: r[12][1], base: r[12][2] },
  longevity: r[13], sillage: r[14], seasons: r[15], badge: r[16], desc: r[17]
}));

const SIZES = [{ ml: 30, f: 0.7 }, { ml: 50, f: 1 }, { ml: 100, f: 1.6 }];

const COUPONS = {
  WELCOME10: { pct: 10 },
  PARIS20: { pct: 20, min: 150 },
  FREESHIP: { freeShip: true }
};

const BOUTIQUES = [
  { city: 'Paris', addr: '12 Rue des Fleurs (demo)', hours: '10:00 – 20:00' },
  { city: 'Milano', addr: 'Via del Profumo 8 (demo)', hours: '10:00 – 19:30' },
  { city: 'Berlin', addr: 'Duftstraße 21 (demo)', hours: '11:00 – 19:00' },
  { city: 'London', addr: '5 Amber Lane (demo)', hours: '10:00 – 18:30' }
];

/* نصوص الواجهة: [عربي, English, Français] */
const T = {
  demo: ['متجر تجريبي — لا يتم تنفيذ أي طلب أو دفع حقيقي', 'Demo store — no real orders or payments', 'Boutique de démonstration — aucun paiement réel'],
  announce: ['شحن مجاني للطلبات فوق {x} · كود WELCOME10 لخصم 10%', 'Free shipping over {x} · Code WELCOME10 for 10% off', 'Livraison offerte dès {x} · Code WELCOME10 : -10 %'],
  home: ['الرئيسية', 'Home', 'Accueil'], shop: ['المتجر', 'Shop', 'Boutique'], quiz: ['اكتشف عطرك', 'Scent finder', 'Trouver mon parfum'],
  builder: ['صمّم علبتك', 'Discovery box', 'Coffret découverte'], track: ['تتبع الطلب', 'Track order', 'Suivi'], stores: ['فروعنا', 'Boutiques', 'Nos boutiques'],
  admin: ['لوحة التحكم', 'Dashboard', 'Tableau de bord'], account: ['حسابي', 'My account', 'Mon compte'], wishlist: ['المفضلة', 'Wishlist', 'Favoris'],
  cart: ['السلة', 'Cart', 'Panier'], search: ['ابحث عن عطر أو نوتة…', 'Search a perfume or note…', 'Chercher un parfum ou une note…'],
  heroK: ['دار عطور أوروبية', 'European perfume house', 'Maison de parfum européenne'],
  heroT: ['عطرٌ يحكي مدينتك', 'A scent that tells your city', 'Un parfum qui raconte votre ville'],
  heroS: ['اثنا عشر عطراً، كل واحد منها مستوحى من مدينة أوروبية.', 'Twelve fragrances, each inspired by a European city.', 'Douze parfums, chacun inspiré d’une ville d’Europe.'],
  shopNow: ['تسوّق الآن', 'Shop now', 'Découvrir'], startQuiz: ['ابدأ اختبار العطر', 'Take the scent quiz', 'Faire le test'],
  ship: ['شحن سريع لأوروبا', 'Fast EU shipping', 'Livraison rapide'], shipS: ['2–5 أيام عمل', '2–5 working days', '2 à 5 jours ouvrés'],
  returns: ['إرجاع خلال 30 يوم', '30-day returns', 'Retours 30 jours'], returnsS: ['للعبوات غير المفتوحة', 'For sealed bottles', 'Flacons non ouverts'],
  samples: ['عينتان مجاناً', '2 free samples', '2 échantillons offerts'], samplesS: ['مع كل طلب', 'With every order', 'À chaque commande'],
  points: ['نقاط ولاء', 'Loyalty points', 'Points fidélité'], pointsS: ['نقطة لكل يورو', '1 point per euro', '1 point par euro'],
  best: ['الأكثر مبيعاً', 'Best sellers', 'Meilleures ventes'], families: ['تسوّق حسب العائلة العطرية', 'Shop by family', 'Par famille olfactive'],
  offer: ['عرض الأسبوع: خصم 20% على الطلبات فوق {x}', 'This week: 20% off orders over {x}', 'Cette semaine : -20 % dès {x}'],
  endsIn: ['ينتهي خلال', 'Ends in', 'Se termine dans'], recent: ['شاهدتها مؤخراً', 'Recently viewed', 'Vus récemment'],
  filters: ['الفلاتر', 'Filters', 'Filtres'], gender: ['الفئة', 'For', 'Pour'], family: ['العائلة', 'Family', 'Famille'], season: ['الموسم', 'Season', 'Saison'],
  maxPrice: ['أقصى سعر', 'Max price', 'Prix max'], inStock: ['المتوفر فقط', 'In stock only', 'En stock'], all: ['الكل', 'All', 'Tout'],
  sort: ['الترتيب', 'Sort', 'Trier'], sPop: ['الأكثر شعبية', 'Most popular', 'Popularité'], sLow: ['السعر: الأقل', 'Price: low to high', 'Prix croissant'],
  sHigh: ['السعر: الأعلى', 'Price: high to low', 'Prix décroissant'], sRate: ['الأعلى تقييماً', 'Top rated', 'Mieux notés'],
  results: ['{x} عطر', '{x} fragrances', '{x} parfums'], noResults: ['لا توجد نتائج. جرّب تغيير الفلاتر.', 'No results. Try other filters.', 'Aucun résultat.'], reset: ['مسح الفلاتر', 'Reset filters', 'Réinitialiser'],
  add: ['أضف للسلة', 'Add to cart', 'Ajouter'], quick: ['نظرة سريعة', 'Quick view', 'Aperçu'], compare: ['مقارنة', 'Compare', 'Comparer'], out: ['نفد المخزون', 'Sold out', 'Épuisé'],
  notify: ['أبلغني عند توفره', 'Notify me', 'Me prévenir'], notified: ['تمام، هنبلغك (تجريبي)', 'We will let you know (demo)', 'Nous vous préviendrons (démo)'],
  b_best: ['الأكثر مبيعاً', 'Best seller', 'Best-seller'], b_new: ['جديد', 'New', 'Nouveau'], b_limited: ['إصدار محدود', 'Limited', 'Édition limitée'], b_sale: ['خصم 15%', '-15%', '-15 %'],
  size: ['الحجم', 'Size', 'Contenance'], low: ['باقي {x} فقط', 'Only {x} left', 'Plus que {x}'], available: ['متوفر', 'In stock', 'En stock'],
  engrave: ['نقش اسم على الزجاجة (+{x})', 'Engrave a name (+{x})', 'Gravure du prénom (+{x})'], engravePh: ['الاسم، حتى 12 حرف', 'Name, up to 12 letters', 'Prénom, 12 lettres max'],
  pyramid: ['هرم العطر', 'Scent pyramid', 'Pyramide olfactive'], top: ['القمة', 'Top', 'Tête'], heart: ['القلب', 'Heart', 'Cœur'], base: ['القاعدة', 'Base', 'Fond'],
  longevity: ['الثبات', 'Longevity', 'Tenue'], sillage: ['الفوحان', 'Sillage', 'Sillage'], reviews: ['آراء العملاء', 'Reviews', 'Avis'],
  writeReview: ['اكتب رأيك', 'Write a review', 'Donner un avis'], yourName: ['اسمك', 'Your name', 'Votre nom'], yourReview: ['رأيك في العطر', 'Your review', 'Votre avis'], send: ['إرسال', 'Send', 'Envoyer'],
  sampleReview: ['مثال تجريبي', 'Sample review', 'Avis d’exemple'], similar: ['عطور مشابهة', 'You may also like', 'Vous aimerez aussi'], share: ['انسخ الرابط', 'Copy link', 'Copier le lien'], copied: ['تم نسخ الرابط', 'Link copied', 'Lien copié'],
  added: ['أضيف للسلة', 'Added to cart', 'Ajouté au panier'], wished: ['أضيف للمفضلة', 'Saved to wishlist', 'Ajouté aux favoris'], unwished: ['أزيل من المفضلة', 'Removed', 'Retiré'],
  compareMax: ['تقدر تقارن 3 عطور بحد أقصى', 'You can compare up to 3', '3 parfums maximum'], compareNow: ['قارن الآن', 'Compare now', 'Comparer'], clear: ['مسح', 'Clear', 'Effacer'],
  price: ['السعر', 'Price', 'Prix'], rating: ['التقييم', 'Rating', 'Note'], notes: ['النوتات', 'Notes', 'Notes'],
  emptyCart: ['سلتك فاضية', 'Your cart is empty', 'Votre panier est vide'], emptyWish: ['لسه مضفتش حاجة للمفضلة', 'No favourites yet', 'Aucun favori'],
  toFree: ['باقي {x} على الشحن المجاني', '{x} away from free shipping', 'Plus que {x} pour la livraison offerte'], gotFree: ['مبروك! الشحن مجاني 🎉', 'You have free shipping 🎉', 'Livraison offerte 🎉'],
  coupon: ['كود الخصم', 'Promo code', 'Code promo'], apply: ['تطبيق', 'Apply', 'Appliquer'], badCoupon: ['الكود غير صحيح', 'Invalid code', 'Code invalide'], minCoupon: ['الكود يتطلب حد أدنى {x}', 'This code needs a minimum of {x}', 'Minimum requis : {x}'], okCoupon: ['تم تطبيق الكود', 'Code applied', 'Code appliqué'],
  gift: ['تغليف هدية (+{x})', 'Gift wrap (+{x})', 'Emballage cadeau (+{x})'], giftMsg: ['رسالة على بطاقة الهدية', 'Gift card message', 'Message cadeau'],
  pickSamples: ['اختر عينتين مجانيتين', 'Pick 2 free samples', 'Choisissez 2 échantillons'],
  subtotal: ['المجموع', 'Subtotal', 'Sous-total'], discount: ['الخصم', 'Discount', 'Remise'], shipping: ['الشحن', 'Shipping', 'Livraison'], free: ['مجاني', 'Free', 'Offerte'], total: ['الإجمالي', 'Total', 'Total'], vatIncl: ['شامل ضريبة {p}% ({x})', 'Incl. {p}% VAT ({x})', 'TVA {p} % incluse ({x})'],
  usePoints: ['استخدم نقاطي ({n} = {x})', 'Use my points ({n} = {x})', 'Utiliser mes points ({n} = {x})'],
  checkout: ['إتمام الشراء', 'Checkout', 'Commander'], step1: ['بياناتك', 'Details', 'Coordonnées'], step2: ['التوصيل', 'Delivery', 'Livraison'], step3: ['الدفع', 'Payment', 'Paiement'],
  fullName: ['الاسم بالكامل', 'Full name', 'Nom complet'], email: ['البريد الإلكتروني', 'Email', 'E-mail'], address: ['العنوان', 'Address', 'Adresse'], city: ['المدينة', 'City', 'Ville'], zip: ['الرمز البريدي', 'Postcode', 'Code postal'], country: ['الدولة', 'Country', 'Pays'],
  next: ['التالي', 'Next', 'Suivant'], back: ['رجوع', 'Back', 'Retour'], standard: ['عادي (3–5 أيام)', 'Standard (3–5 days)', 'Standard (3–5 jours)'], express: ['سريع (1–2 يوم) +{x}', 'Express (1–2 days) +{x}', 'Express (1–2 jours) +{x}'],
  payCard: ['بطاقة بنكية', 'Card', 'Carte bancaire'], payPal: ['محفظة إلكترونية', 'Digital wallet', 'Portefeuille électronique'], payCod: ['الدفع عند الاستلام', 'Cash on delivery', 'À la livraison'],
  noPay: ['دي نسخة تجريبية: مفيش أي بيانات بطاقة مطلوبة ومفيش خصم فلوس.', 'Demo only: no card details are asked and nothing is charged.', 'Démo : aucune carte demandée, aucun débit.'],
  placeOrder: ['تأكيد الطلب', 'Place order', 'Confirmer'], thanks: ['شكراً! تم استلام طلبك', 'Thank you! Order received', 'Merci ! Commande reçue'], orderNo: ['رقم الطلب', 'Order number', 'N° de commande'], earned: ['كسبت {x} نقطة', 'You earned {x} points', 'Vous gagnez {x} points'], invoice: ['طباعة الفاتورة', 'Print invoice', 'Imprimer la facture'],
  st0: ['تم الاستلام', 'Received', 'Reçue'], st1: ['قيد التجهيز', 'Preparing', 'En préparation'], st2: ['في الطريق', 'On the way', 'Expédiée'], st3: ['تم التسليم', 'Delivered', 'Livrée'],
  trackPh: ['اكتب رقم الطلب، مثال AU-1001', 'Order number, e.g. AU-1001', 'N° de commande, ex. AU-1001'], notFound: ['لم نجد طلباً بهذا الرقم', 'Order not found', 'Commande introuvable'],
  myOrders: ['طلباتي', 'My orders', 'Mes commandes'], noOrders: ['مفيش طلبات لسه', 'No orders yet', 'Aucune commande'], myPoints: ['رصيد النقاط', 'Points balance', 'Solde de points'], level: ['المستوى', 'Tier', 'Niveau'],
  q1: ['العطر لمين؟', 'Who is it for?', 'Pour qui ?'], q2: ['إيه الجو اللي بتحبه؟', 'Which mood do you love?', 'Quelle ambiance aimez-vous ?'], q3: ['هتستخدمه إمتى أكتر؟', 'When will you wear it most?', 'Quand le porterez-vous ?'], q4: ['عاوز ثباته قد إيه؟', 'How strong should it be?', 'Quelle intensité ?'],
  light: ['خفيف', 'Light', 'Léger'], medium: ['متوسط', 'Medium', 'Moyen'], strong: ['قوي جداً', 'Very strong', 'Très intense'],
  yourMatch: ['العطور الأنسب لك', 'Your best matches', 'Vos parfums idéaux'], match: ['توافق {x}%', '{x}% match', '{x} % compatible'], again: ['أعد الاختبار', 'Retake', 'Recommencer'],
  boxT: ['صمّم علبة الاكتشاف', 'Build your discovery box', 'Composez votre coffret'], boxS: ['اختر 5 عينات (5 مل) بسعر ثابت {x}', 'Choose five 5 ml samples for {x}', 'Cinq échantillons de 5 ml pour {x}'], boxAdd: ['أضف العلبة للسلة', 'Add box to cart', 'Ajouter le coffret'], box: ['علبة الاكتشاف', 'Discovery box', 'Coffret découverte'], chosen: ['اخترت {x} من 5', '{x} of 5 chosen', '{x} sur 5'],
  dash: ['لوحة تحكم صاحب المتجر', 'Store owner dashboard', 'Tableau de bord'], dashNote: ['نسخة العرض: البيانات محفوظة على جهازك فقط.', 'Demo: data stays on this device.', 'Démo : données locales uniquement.'],
  ownerLogin: ['دخول صاحب المحل', 'Store owner sign in', 'Connexion propriétaire'], password: ['كلمة السر', 'Password', 'Mot de passe'], signIn: ['دخول', 'Sign in', 'Se connecter'], signOut: ['تسجيل الخروج', 'Sign out', 'Se déconnecter'], wrongPass: ['كلمة السر غلط', 'Wrong password', 'Mot de passe incorrect'],
  revenue: ['المبيعات', 'Revenue', 'Chiffre d’affaires'], orders: ['الطلبات', 'Orders', 'Commandes'], aov: ['متوسط الطلب', 'Avg. order', 'Panier moyen'], lowStock: ['منتجات قاربت على النفاد', 'Low stock', 'Stock faible'],
  week: ['مبيعات آخر 7 أيام', 'Last 7 days', '7 derniers jours'], products: ['المنتجات', 'Products', 'Produits'], stock: ['المخزون', 'Stock', 'Stock'], status: ['الحالة', 'Status', 'Statut'], customer: ['العميل', 'Customer', 'Client'], saved: ['تم الحفظ', 'Saved', 'Enregistré'], export: ['تصدير CSV', 'Export CSV', 'Exporter CSV'], resetDemo: ['إعادة ضبط البيانات', 'Reset demo data', 'Réinitialiser'],
  newsT: ['خصم 10% على أول طلب', '10% off your first order', '-10 % sur la 1re commande'], newsS: ['اشترك في النشرة وخد الكود فوراً.', 'Join the newsletter and get the code.', 'Abonnez-vous et recevez le code.'], subscribe: ['اشترك', 'Subscribe', 'S’abonner'], yourCode: ['الكود بتاعك: WELCOME10', 'Your code: WELCOME10', 'Votre code : WELCOME10'],
  chatHi: ['أهلاً! أنا مساعد العطور. اسألني عن هدية، صيف، شتاء، رجالي، نسائي، الشحن أو الخصم.', 'Hi! I am the scent assistant. Ask about gifts, summer, winter, men, women, shipping or discounts.', 'Bonjour ! Demandez-moi : cadeau, été, hiver, homme, femme, livraison ou remise.'],
  chatPh: ['اكتب سؤالك…', 'Type your question…', 'Votre question…'], chatTry: ['جرّب دول:', 'Try these:', 'Essayez :'], chatGift: ['للهدايا أنصحك بالأعلى تقييماً:', 'For a gift, our top rated:', 'En cadeau, les mieux notés :'], chatShip: ['الشحن مجاني فوق {x}، ويوصل خلال 2–5 أيام.', 'Free shipping over {x}; delivery in 2–5 days.', 'Livraison offerte dès {x}, en 2 à 5 jours.'], chatDeal: ['استخدم WELCOME10 لخصم 10% أو FREESHIP للشحن المجاني.', 'Use WELCOME10 for 10% off or FREESHIP.', 'Utilisez WELCOME10 (-10 %) ou FREESHIP.'], chatIdk: ['مش متأكد إني فهمت. جرّب: «عطر صيفي» أو «هدية» أو «الشحن».', 'Not sure I got that. Try “summer”, “gift” or “shipping”.', 'Essayez « été », « cadeau » ou « livraison ».'],
  about: ['متجر تجريبي لعرض إمكانيات المتاجر الإلكترونية. الأسماء والعناوين خيالية.', 'A demo showing what an online store can do. Names and addresses are fictional.', 'Démonstration. Noms et adresses fictifs.'], hours: ['مواعيد العمل', 'Opening hours', 'Horaires']
};
