const STORES = [
  {
    id: 'RST-101',
    name: 'ครัวไทยรสเด็ด',
    tagline: 'อาหารตามสั่ง & ต้มยำรสจัด',
    rating: 4.9,
    deliveryTime: '20-30 นาที',
    bestsellerId: 'FD-101',
  },
  {
    id: 'RST-102',
    name: 'เส้นเด็ด เยาวราช',
    tagline: 'ผัดไทย & ซุปต้มยำสูตรโบราณ',
    rating: 4.8,
    deliveryTime: '25-35 นาที',
    bestsellerId: 'FD-201',
  },
  {
    id: 'RST-103',
    name: 'แซ่บนัว อีสานคาเฟ่',
    tagline: 'ส้มตำครกแตก & ไก่ทอดกรอบ',
    rating: 4.9,
    deliveryTime: '20-30 นาที',
    bestsellerId: 'FD-301',
  },
  {
    id: 'RST-104',
    name: 'หวานใจ ไทยสวีท',
    tagline: 'ขนมไทย & เครื่องดื่มเย็นชื่นใจ',
    rating: 4.8,
    deliveryTime: '15-25 นาที',
    bestsellerId: 'FD-401',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'rice', label: 'อาหารจานเดียว' },
  { id: 'noodles', label: 'ก๋วยเตี๋ยว & ซุป' },
  { id: 'snacks', label: 'ของทานเล่น' },
  { id: 'drinks', label: 'เครื่องดื่ม & ของหวาน' },
];

const MENU_ITEMS = [
  // Store 1: ครัวไทยรสเด็ด
  {
    id: 'FD-101',
    storeId: 'RST-101',
    name: 'ข้าวผัดกะเพราหมูสับไข่ดาว',
    category: 'rice',
    price: 65,
    isBestSeller: true,
    description: 'เมนูขายดีอันดับ 1 ผัดกะเพราพริกแห้งหอมใบกะเพรา เสิร์ฟพร้อมไข่ดาวกรอบ',
    image: 'images/kaprao.svg',
    reviews: [
      { user: 'คุณพลอย', rating: 5, comment: 'เผ็ดกำลังดี หอมกะเพราแท้ๆ ไข่ดาวกรอบมากค่ะ', date: 'วันนี้' },
      { user: 'คุณต้น', rating: 5, comment: 'สั่งซ้ำตลอด ให้หมูสับเยอะคุ้มราคา', date: 'เมื่อวาน' },
    ],
  },
  {
    id: 'FD-102',
    storeId: 'RST-101',
    name: 'ข้าวผัดกุ้ง',
    category: 'rice',
    price: 85,
    isBestSeller: false,
    description: 'ข้าวผัดเม็ดร่วนหอมกลิ่นกระทะ กุ้งสดตัวโต พร้อมแตงกวาและมะนาว',
    image: 'images/fried-rice.jpg',
    reviews: [
      { user: 'คุณบอส', rating: 5, comment: 'กุ้งสดเด้ง ข้าวไม่แฉะ อร่อยมากครับ', date: '2 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-103',
    storeId: 'RST-101',
    name: 'ต้มยำกุ้งน้ำข้น',
    category: 'noodles',
    price: 140,
    isBestSeller: false,
    description: 'ต้มยำกุ้งแม่น้ำรสจัดจ้าน หอมสมุนไพรข่า ตะไคร้ ใบมะกรูด',
    image: 'images/tomyum.jpg',
    reviews: [
      { user: 'คุณแพร', rating: 4, comment: 'น้ำซุปเข้มข้นมาก ซดร้อนๆ คล่องคอดีค่ะ', date: '3 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-104',
    storeId: 'RST-101',
    name: 'ชาไทยเย็น',
    category: 'drinks',
    price: 45,
    isBestSeller: false,
    description: 'ชาไทยสูตรเข้มข้น หอมมัน หวานกำลังดี',
    image: 'images/thai-tea.jpg',
    reviews: [
      { user: 'คุณเจ', rating: 5, comment: 'หอมชา ไม่หวานแสบคอ', date: 'วันนี้' },
    ],
  },
  {
    id: 'FD-105',
    storeId: 'RST-101',
    name: 'แกงเขียวหวานไก่',
    category: 'rice',
    price: 85,
    isBestSeller: false,
    description: 'พริกแกงเขียวหวานโขลกสด กะทิคั้นเข้มข้น มะเขือเปราะกรอบ ใบโหระพาหอมๆ',
    image: 'images/green-curry.svg',
    reviews: [
      { user: 'คุณเมย์', rating: 5, comment: 'กะทิหอมมัน พริกแกงถึงเครื่องมากค่ะ', date: 'วันนี้' },
    ],
  },

  // Store 2: เส้นเด็ด เยาวราช
  {
    id: 'FD-201',
    storeId: 'RST-102',
    name: 'ผัดไทยกุ้งสด',
    category: 'noodles',
    price: 90,
    isBestSeller: true,
    description: 'เมนูขายดีประจำร้าน เส้นจันท์เหนียวนุ่มผัดซอสมะขามเข้มข้น กุ้งสดตัวโต',
    image: 'images/padthai.jpg',
    reviews: [
      { user: 'คุณมิ้นท์', rating: 5, comment: 'เส้นเหนียวนุ่ม ซอสมะขามกลมกล่อม ไม่ต้องปรุงเพิ่มเลย', date: 'วันนี้' },
      { user: 'คุณอาร์ม', rating: 5, comment: 'กุ้งสดมาก ถั่วคั่วหอมสุดๆ', date: 'เมื่อวาน' },
    ],
  },
  {
    id: 'FD-202',
    storeId: 'RST-102',
    name: 'ต้มยำกุ้งน้ำข้น',
    category: 'noodles',
    price: 145,
    isBestSeller: false,
    description: 'ต้มยำรสแซ่บถึงเครื่องสมุนไพรไทย กุ้งสดเนื้อแน่น',
    image: 'images/tomyum.jpg',
    reviews: [
      { user: 'คุณนัท', rating: 5, comment: 'จัดจ้านถึงใจ คุ้มราคาครับ', date: '2 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-203',
    storeId: 'RST-102',
    name: 'ปีกไก่ทอดน้ำปลา',
    category: 'snacks',
    price: 95,
    isBestSeller: false,
    description: 'ปีกไก่หมักน้ำปลาแท้ทอดกรอบนอกนุ่มใน เสิร์ฟคู่น้ำจิ้มไก่',
    image: 'images/fried-chicken.jpg',
    reviews: [
      { user: 'คุณกิ๊ฟ', rating: 4, comment: 'หนังกรอบมาก ทานคู่ผัดไทยเข้ากันสุดๆ', date: '4 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-204',
    storeId: 'RST-102',
    name: 'ชาไทยเย็น',
    category: 'drinks',
    price: 45,
    isBestSeller: false,
    description: 'ชาไทยชงสด ราดนมข้นจืดหอมมัน',
    image: 'images/thai-tea.jpg',
    reviews: [
      { user: 'คุณเบสท์', rating: 5, comment: 'เข้มข้น หวานมันกำลังดี', date: 'เมื่อวาน' },
    ],
  },
  {
    id: 'FD-205',
    storeId: 'RST-102',
    name: 'ก๋วยเตี๋ยวเรือน้ำตก',
    category: 'noodles',
    price: 75,
    isBestSeller: false,
    description: 'น้ำซุปน้ำตกเข้มข้นหอมเครื่องเทศ เนื้อนุ่ม ลูกชิ้นเด้ง พร้อมกากหมูเจียวกรอบ',
    image: 'images/boat-noodle.svg',
    reviews: [
      { user: 'คุณป๊อป', rating: 5, comment: 'น้ำซุปข้นคลั่ก แทบไม่ต้องปรุงเพิ่มเลยครับ', date: 'วันนี้' },
    ],
  },

  // Store 3: แซ่บนัว อีสานคาเฟ่
  {
    id: 'FD-301',
    storeId: 'RST-103',
    name: 'ส้มตำไทย',
    category: 'snacks',
    price: 60,
    isBestSeller: true,
    description: 'เมนูขายดีสุดแซ่บ มะละกอสับกรอบ คลุกเคล้าน้ำปลามะนาวสดและกุ้งแห้ง',
    image: 'images/somtam.jpg',
    reviews: [
      { user: 'คุณแอน', rating: 5, comment: 'เปรี้ยวหวานเค็มเผ็ดครบรส มะละกอกรอบมาก', date: 'วันนี้' },
      { user: 'คุณภูมิ', rating: 5, comment: 'ถั่วคั่วใหม่ๆ หอมมากครับ', date: 'เมื่อวาน' },
    ],
  },
  {
    id: 'FD-302',
    storeId: 'RST-103',
    name: 'ปีกไก่ทอดน้ำปลา',
    category: 'snacks',
    price: 95,
    isBestSeller: false,
    description: 'ปีกไก่ทอดกรอบโรยกระเทียมเจียวหอมๆ กินคู่ส้มตำฟินมาก',
    image: 'images/fried-chicken.jpg',
    reviews: [
      { user: 'คุณฟ้า', rating: 5, comment: 'กรอบนอกนุ่มใน ไม่อมน้ำมันเลยค่ะ', date: '2 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-303',
    storeId: 'RST-103',
    name: 'ข้าวผัดกะเพราหมูสับไข่ดาว',
    category: 'rice',
    price: 65,
    isBestSeller: false,
    description: 'กะเพราหมูสับคั่วแห้งรสจัดจ้าน พร้อมไข่ดาว',
    image: 'images/kaprao.svg',
    reviews: [
      { user: 'คุณเอก', rating: 4, comment: 'รสจัดดี อิ่มกำลังพอดี', date: '3 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-304',
    storeId: 'RST-103',
    name: 'ข้าวเหนียวมะม่วง',
    category: 'drinks',
    price: 80,
    isBestSeller: false,
    description: 'มะม่วงน้ำดอกไม้สุกหวานฉ่ำ คู่ข้าวเหนียวมูนกะทิสด',
    image: 'images/mango-sticky-rice.jpg',
    reviews: [
      { user: 'คุณปู', rating: 5, comment: 'ตัดเผ็ดส้มตำได้ดีมาก กะทิหอมเค็มมัน', date: 'เมื่อวาน' },
    ],
  },
  {
    id: 'FD-305',
    storeId: 'RST-103',
    name: 'ลาบหมูคั่วข้าวคั่วหอม',
    category: 'snacks',
    price: 80,
    isBestSeller: false,
    description: 'ลาบหมูรสนัว ข้าวคั่วใหม่หอมๆ พริกป่นคั่วเอง มะนาวสด และใบสะระแหน่',
    image: 'images/larb-moo.svg',
    reviews: [
      { user: 'คุณบอล', rating: 5, comment: 'ข้าวคั่วหอมมาก รสแซ่บถึงใจครับ', date: 'วันนี้' },
    ],
  },

  // Store 4: หวานใจ ไทยสวีท
  {
    id: 'FD-401',
    storeId: 'RST-104',
    name: 'ข้าวเหนียวมะม่วง',
    category: 'drinks',
    price: 80,
    isBestSeller: true,
    description: 'เมนูขายดีอันดับ 1 มะม่วงน้ำดอกไม้คัดพิเศษ หวานฉ่ำ ข้าวเหนียวมูนกะทิสด',
    image: 'images/mango-sticky-rice.jpg',
    reviews: [
      { user: 'คุณมายด์', rating: 5, comment: 'มะม่วงหวานฉ่ำมาก ข้าวเหนียวมูนนุ่มไม่แข็งเลย', date: 'วันนี้' },
      { user: 'คุณเค้ก', rating: 5, comment: 'น้ำกะทิข้นหอมถั่วทองกรอบอร่อยมาก', date: '2 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-402',
    storeId: 'RST-104',
    name: 'ชาไทยเย็น',
    category: 'drinks',
    price: 45,
    isBestSeller: false,
    description: 'ชาไทยสูตรพรีเมียม หอมเข้มข้น เย็นชื่นใจ',
    image: 'images/thai-tea.jpg',
    reviews: [
      { user: 'คุณนิว', rating: 5, comment: 'ชาหอมมาก แก้วใหญ่คุ้มราคา', date: 'วันนี้' },
    ],
  },
  {
    id: 'FD-403',
    storeId: 'RST-104',
    name: 'ข้าวผัดกุ้ง',
    category: 'rice',
    price: 85,
    isBestSeller: false,
    description: 'ข้าวผัดกุ้งจานด่วนสูตรโฮมเมด กุ้งสดเด้ง',
    image: 'images/fried-rice.jpg',
    reviews: [
      { user: 'คุณโอม', rating: 4, comment: 'ทานง่าย อร่อยสะอาดครับ', date: '3 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-404',
    storeId: 'RST-104',
    name: 'ผัดไทยกุ้งสด',
    category: 'noodles',
    price: 90,
    isBestSeller: false,
    description: 'ผัดไทยกุ้งสดรสกลมกล่อม เสิร์ฟพร้อมเครื่องเคียงครบชุด',
    image: 'images/padthai.jpg',
    reviews: [
      { user: 'คุณแป้ง', rating: 5, comment: 'อร่อยเกินคาดสำหรับร้านของหวานค่ะ', date: '4 วันที่แล้ว' },
    ],
  },
  {
    id: 'FD-405',
    storeId: 'RST-104',
    name: 'บิงซูชาไทยไข่มุก',
    category: 'drinks',
    price: 115,
    isBestSeller: false,
    description: 'เกล็ดน้ำแข็งไสชาไทยเนื้อนุ่มละลายในปาก ท็อปครีมชีสและไข่มุกหนึบหนับ',
    image: 'images/bingsu-thai-tea.svg',
    reviews: [
      { user: 'คุณออม', rating: 5, comment: 'ชาไทยเข้มข้นมาก ไข่มุกหนึบสุดๆ ค่ะ', date: 'วันนี้' },
    ],
  },
];

const RIDERS = [
  { id: 'RDR-1042', name: 'นายสมศักดิ์ วิ่งไว', phone: '089-412-8831', vehicle: 'Honda Wave 125i (1กข 4521)' },
  { id: 'RDR-2088', name: 'นางสาวพิมพ์ชนก ส่งดี', phone: '086-773-1920', vehicle: 'Yamaha Grand Filano (2ขค 8834)' },
  { id: 'RDR-3155', name: 'นายธนากร รวดเร็ว', phone: '092-551-0492', vehicle: 'Honda PCX 160 (4งจ 1190)' },
  { id: 'RDR-4209', name: 'นายกิตติพงษ์ ทันใจ', phone: '084-903-6675', vehicle: 'Yamaha NMAX (3ฉช 7723)' },
];

const PROMOTIONS = [
  {
    id: 'PRM-101',
    name: 'อิ่มคุ้มลดทันที 30 บาท',
    type: 'flat',
    value: 30,
    minSubtotal: 150,
  },
  {
    id: 'PRM-102',
    name: 'ลดแรง 15% ทั้งออเดอร์',
    type: 'percent',
    value: 15,
    minSubtotal: 200,
  },
  {
    id: 'PRM-103',
    name: 'โปรจัดหนักลด 50 บาท',
    type: 'flat',
    value: 50,
    minSubtotal: 300,
  },
];

const DELIVERY_FEE = 25;
const FREE_DELIVERY_THRESHOLD = 300;
const STORAGE_KEYS = {
  orders: 'aroigo_orders_v1',
  address: 'aroigo_saved_address_v1',
  reviews: 'aroigo_reviews_v1',
};

const state = {
  activeView: 'menu',
  selectedStoreId: STORES[0].id,
  selectedCategory: 'all',
  searchQuery: '',
  orderStatusFilter: 'all',
  cart: [],
  selectedPromoId: '',
  orders: loadOrders(),
  customReviews: loadCustomReviews(),
  pendingCancelOrderId: null,
  activeReviewItemId: null,
};

// DOM References
const menuView = document.getElementById('menuView');
const ordersView = document.getElementById('ordersView');
const navTabs = document.querySelectorAll('.nav-tab');
const activeOrdersBadge = document.getElementById('activeOrdersBadge');
const storeSelectorEl = document.getElementById('storeSelector');
const searchInput = document.getElementById('searchInput');
const categoryFiltersEl = document.getElementById('categoryFilters');
const menuGridEl = document.getElementById('menuGrid');
const emptyMenuStateEl = document.getElementById('emptyMenuState');

const cartPanel = document.getElementById('cartPanel');
const mobileCartBtn = document.getElementById('mobileCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const mobileCartCount = document.getElementById('mobileCartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartSummaryEl = document.getElementById('cartSummary');
const subtotalPriceEl = document.getElementById('subtotalPrice');
const promoSelectEl = document.getElementById('promoSelect');
const promoHintEl = document.getElementById('promoHint');
const discountRowEl = document.getElementById('discountRow');
const discountLabelEl = document.getElementById('discountLabel');
const discountPriceEl = document.getElementById('discountPrice');
const deliveryFeeEl = document.getElementById('deliveryFee');
const totalPriceEl = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const ordersListEl = document.getElementById('ordersList');
const orderStatusFiltersEl = document.getElementById('orderStatusFilters');

const checkoutDialog = document.getElementById('checkoutDialog');
const checkoutForm = document.getElementById('checkoutForm');
const fillSampleAddressBtn = document.getElementById('fillSampleAddressBtn');
const checkoutItemCountEl = document.getElementById('checkoutItemCount');
const checkoutPromoRowEl = document.getElementById('checkoutPromoRow');
const checkoutPromoLabelEl = document.getElementById('checkoutPromoLabel');
const checkoutPromoDiscountEl = document.getElementById('checkoutPromoDiscount');
const checkoutTotalEl = document.getElementById('checkoutTotal');

const cancelDialog = document.getElementById('cancelDialog');
const cancelForm = document.getElementById('cancelForm');
const cancelOrderIdTextEl = document.getElementById('cancelOrderIdText');
const cancelReasonEl = document.getElementById('cancelReason');

const reviewDialog = document.getElementById('reviewDialog');
const reviewDishHeaderEl = document.getElementById('reviewDishHeader');
const reviewListEl = document.getElementById('reviewList');
const reviewForm = document.getElementById('reviewForm');
const reviewerNameInput = document.getElementById('reviewerName');
const reviewRatingInput = document.getElementById('reviewRating');
const reviewCommentInput = document.getElementById('reviewComment');

const toastEl = document.getElementById('toast');
let toastTimer = null;

function formatBaht(amount) {
  return `฿${amount.toLocaleString('th-TH')}`;
}

function getCategoryLabel(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.label : catId;
}

function getStoreById(storeId) {
  return STORES.find((s) => s.id === storeId) || STORES[0];
}

function loadCustomReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.reviews);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCustomReviews() {
  try {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(state.customReviews));
  } catch {
    // Ignore storage errors
  }
}

function getItemReviews(item) {
  const extra = state.customReviews[item.id] || [];
  return [...extra, ...(item.reviews || [])];
}

function getItemAverageRating(item) {
  const reviews = getItemReviews(item);
  if (reviews.length === 0) return '5.0';
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return (sum / reviews.length).toFixed(1);
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.orders);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage errors
  }

  const initialOrders = [
    {
      id: 'ORD-1001',
      createdAt: new Date(Date.now() - 12 * 60 * 1000).toLocaleString('th-TH'),
      status: 'delivering',
      rider: RIDERS[0],
      customer: {
        id: 'CUS-1001',
        name: 'คุณวิภาดา สุขสันต์',
        phone: '081-234-5678',
        address: '99/12 คอนโดสุขุมวิท ซอยสุขุมวิท 24 แขวงคลองตัน เขตคลองเตย กรุงเทพมหานคร 10110',
        note: 'วางไว้ที่โต๊ะรปภ. หน้าตึกได้เลยค่ะ',
        paymentMethod: 'พร้อมเพย์ QR Code',
      },
      items: [
        { id: 'FD-101', name: 'ข้าวผัดกะเพราหมูสับไข่ดาว (ครัวไทยรสเด็ด • RST-101)', price: 65, qty: 2 },
        { id: 'FD-104', name: 'ชาไทยเย็น (ครัวไทยรสเด็ด • RST-101)', price: 45, qty: 1 },
      ],
      subtotal: 175,
      discount: 30,
      promotion: { id: 'PRM-101', name: 'อิ่มคุ้มลดทันที 30 บาท' },
      deliveryFee: 25,
      total: 170,
      cancelReason: null,
    },
  ];
  saveOrders(initialOrders);
  return initialOrders;
}

function saveOrders(orders = state.orders) {
  try {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  } catch {
    // Ignore storage errors
  }
}

function loadSavedAddress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.address);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveAddress(customer) {
  try {
    localStorage.setItem(STORAGE_KEYS.address, JSON.stringify(customer));
  } catch {
    // Ignore storage errors
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

// Navigation
function switchView(viewName) {
  state.activeView = viewName;
  const isMenu = viewName === 'menu';
  menuView.hidden = !isMenu;
  ordersView.hidden = isMenu;

  navTabs.forEach((tab) => {
    const active = tab.dataset.view === viewName;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-pressed', String(active));
  });

  if (!isMenu) {
    renderOrders();
  }
}

// Store Selector
function renderStores() {
  storeSelectorEl.innerHTML = '';
  STORES.forEach((store) => {
    const isActive = state.selectedStoreId === store.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `store-card ${isActive ? 'is-active' : ''}`;
    btn.innerHTML = `
      <span class="store-id-badge">ID ร้าน: ${store.id}</span>
      <div class="store-card-top">
        <span>${store.name}</span>
        <span>⭐ ${store.rating}</span>
      </div>
      <div class="store-card-meta">${store.tagline}</div>
      <div class="store-card-meta">🛵 ${store.deliveryTime}</div>
    `;
    btn.addEventListener('click', () => {
      state.selectedStoreId = store.id;
      state.selectedCategory = 'all';
      renderStores();
      renderCategories();
      renderMenu();
    });
    storeSelectorEl.appendChild(btn);
  });
}

// Categories & Menu Rendering
function getStoreMenuItems() {
  return MENU_ITEMS.filter((item) => item.storeId === state.selectedStoreId);
}

function renderCategories() {
  const storeItems = getStoreMenuItems();
  categoryFiltersEl.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const count =
      cat.id === 'all'
        ? storeItems.length
        : storeItems.filter((item) => item.category === cat.id).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill ${state.selectedCategory === cat.id ? 'is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(state.selectedCategory === cat.id));
    btn.innerHTML = `${cat.label} <span class="pill-count">(${count})</span>`;
    btn.addEventListener('click', () => {
      state.selectedCategory = cat.id;
      renderCategories();
      renderMenu();
    });
    categoryFiltersEl.appendChild(btn);
  });
}

function getFilteredMenu() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = getStoreMenuItems().filter((item) => {
    const matchesCat = state.selectedCategory === 'all' || item.category === state.selectedCategory;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      getCategoryLabel(item.category).toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  // Always place bestseller items at the very top
  return filtered.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
}

function getCartItemQty(itemId) {
  const found = state.cart.find((c) => c.id === itemId);
  return found ? found.qty : 0;
}

function renderMenu() {
  const items = getFilteredMenu();
  menuGridEl.innerHTML = '';
  emptyMenuStateEl.hidden = items.length > 0;

  items.forEach((item) => {
    const qty = getCartItemQty(item.id);
    const reviews = getItemReviews(item);
    const avgRating = getItemAverageRating(item);

    const card = document.createElement('article');
    card.className = `food-card ${item.isBestSeller ? 'is-bestseller' : ''}`;

    const bestsellerTag = item.isBestSeller
      ? '<span class="food-bestseller-tag">⭐ ขายดีประจำร้าน</span>'
      : '';

    card.innerHTML = `
      <div class="food-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="food-category-tag">${getCategoryLabel(item.category)}</span>
        ${bestsellerTag}
      </div>
      <div class="food-body">
        <span class="food-id-badge">ID อาหาร: ${item.id}</span>
        <h3 class="food-title">${item.name}</h3>
        <div class="food-rating-row">
          <span class="rating-pill">⭐ ${avgRating} (${reviews.length} รีวิว)</span>
          <button type="button" class="review-trigger-btn">ดูรีวิว / รีวิวอาหาร</button>
        </div>
        <p class="food-desc">${item.description}</p>
        <div class="food-footer">
          <span class="food-price">${formatBaht(item.price)}</span>
          <div class="food-action"></div>
        </div>
      </div>
    `;

    card.querySelector('.review-trigger-btn').addEventListener('click', () => {
      openReviewDialog(item.id);
    });

    const actionWrap = card.querySelector('.food-action');
    if (qty === 0) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn btn-primary btn-sm';
      addBtn.textContent = '+ เพิ่มลงตะกร้า';
      addBtn.addEventListener('click', () => updateCartQty(item.id, 1));
      actionWrap.appendChild(addBtn);
    } else {
      actionWrap.appendChild(createStepper(item.id, qty));
    }

    menuGridEl.appendChild(card);
  });
}

function createStepper(itemId, qty) {
  const stepper = document.createElement('div');
  stepper.className = 'qty-stepper';

  const minusBtn = document.createElement('button');
  minusBtn.type = 'button';
  minusBtn.className = 'qty-btn';
  minusBtn.textContent = '−';
  minusBtn.setAttribute('aria-label', 'ลดจำนวน');
  minusBtn.addEventListener('click', () => updateCartQty(itemId, -1));

  const val = document.createElement('span');
  val.className = 'qty-val';
  val.textContent = String(qty);

  const plusBtn = document.createElement('button');
  plusBtn.type = 'button';
  plusBtn.className = 'qty-btn';
  plusBtn.textContent = '+';
  plusBtn.setAttribute('aria-label', 'เพิ่มจำนวน');
  plusBtn.addEventListener('click', () => updateCartQty(itemId, 1));

  stepper.append(minusBtn, val, plusBtn);
  return stepper;
}

// Reviews Dialog
function openReviewDialog(itemId) {
  state.activeReviewItemId = itemId;
  renderReviewDialogContent();
  reviewDialog.showModal();
}

function renderReviewDialogContent() {
  const item = MENU_ITEMS.find((m) => m.id === state.activeReviewItemId);
  if (!item) return;

  const store = getStoreById(item.storeId);
  const reviews = getItemReviews(item);
  const avgRating = getItemAverageRating(item);

  reviewDishHeaderEl.innerHTML = `
    <img src="${item.image}" alt="${item.name}" />
    <div>
      <h3>${item.name}</h3>
      <div class="muted-text" style="color: var(--text-muted); font-size: 0.84rem;">
        ID อาหาร: ${item.id} • ร้าน: ${store.name} (${store.id}) • ⭐ ${avgRating} จาก ${reviews.length} รีวิว
      </div>
    </div>
  `;

  reviewListEl.innerHTML = '';
  reviews.forEach((rev) => {
    const stars = '⭐'.repeat(Number(rev.rating));
    const el = document.createElement('div');
    el.className = 'review-item';
    el.innerHTML = `
      <div class="review-item-top">
        <strong>${rev.user}</strong>
        <span>${stars} <small style="color: var(--text-muted)">(${rev.date})</small></span>
      </div>
      <p class="review-item-comment">${rev.comment}</p>
    `;
    reviewListEl.appendChild(el);
  });
}

function handleReviewSubmit(event) {
  event.preventDefault();
  const itemId = state.activeReviewItemId;
  if (!itemId) return;

  const user = reviewerNameInput.value.trim();
  const rating = Number(reviewRatingInput.value);
  const comment = reviewCommentInput.value.trim();
  if (!user || !comment) return;

  if (!state.customReviews[itemId]) {
    state.customReviews[itemId] = [];
  }
  state.customReviews[itemId].unshift({
    user,
    rating,
    comment,
    date: 'เมื่อสักครู่',
  });
  saveCustomReviews();

  reviewForm.reset();
  renderReviewDialogContent();
  renderMenu();
  showToast('บันทึกรีวิวอาหารเรียบร้อยแล้ว!');
}

// Cart Management
function updateCartQty(itemId, delta) {
  const menuItem = MENU_ITEMS.find((m) => m.id === itemId);
  if (!menuItem) return;

  const store = getStoreById(menuItem.storeId);
  const existing = state.cart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += delta;
    if (existing.qty <= 0) {
      state.cart = state.cart.filter((c) => c.id !== itemId);
    }
  } else if (delta > 0) {
    state.cart.push({
      id: menuItem.id,
      name: `${menuItem.name} (${store.name} • ${store.id})`,
      price: menuItem.price,
      image: menuItem.image,
      qty: delta,
    });
    showToast(`เพิ่ม "${menuItem.name}" ลงตะกร้าแล้ว`);
  }

  renderMenu();
  renderCart();
}

function getCartTotals() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

  let discount = 0;
  let appliedPromo = null;
  let promoShortfall = 0;

  if (state.selectedPromoId) {
    const promo = PROMOTIONS.find((p) => p.id === state.selectedPromoId);
    if (promo) {
      if (subtotal >= promo.minSubtotal) {
        appliedPromo = promo;
        discount =
          promo.type === 'percent'
            ? Math.round((subtotal * promo.value) / 100)
            : promo.value;
        discount = Math.min(discount, subtotal);
      } else {
        promoShortfall = promo.minSubtotal - subtotal;
      }
    }
  }

  const total = Math.max(0, subtotal - discount + deliveryFee);
  return {
    totalCount,
    subtotal,
    discount,
    appliedPromo,
    promoShortfall,
    deliveryFee,
    total,
  };
}

function renderPromoOptions() {
  const current = state.selectedPromoId;
  promoSelectEl.innerHTML = '<option value="">-- ไม่ใช้โปรโมชั่น --</option>';
  PROMOTIONS.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `[${p.id}] ${p.name} (ขั้นต่ำ ฿${p.minSubtotal})`;
    if (p.id === current) opt.selected = true;
    promoSelectEl.appendChild(opt);
  });
}

function renderCart() {
  const {
    totalCount,
    subtotal,
    discount,
    appliedPromo,
    promoShortfall,
    deliveryFee,
    total,
  } = getCartTotals();
  mobileCartCount.textContent = String(totalCount);

  cartItemsEl.innerHTML = '';
  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>ยังไม่มีอาหารในตะกร้า</p>
        <p>เลือกเมนูอร่อยๆ ทางด้านซ้ายได้เลยครับ</p>
      </div>
    `;
    cartSummaryEl.hidden = true;
    return;
  }

  cartSummaryEl.hidden = false;
  renderPromoOptions();

  state.cart.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-price">ID: ${item.id} • ${formatBaht(item.price * item.qty)}</span>
      </div>
    `;
    row.appendChild(createStepper(item.id, item.qty));
    cartItemsEl.appendChild(row);
  });

  if (promoShortfall > 0) {
    promoHintEl.textContent = `สั่งเพิ่มอีก ${formatBaht(promoShortfall)} เพื่อใช้โปรโมชั่นนี้`;
    promoHintEl.hidden = false;
  } else {
    promoHintEl.hidden = true;
  }

  if (appliedPromo && discount > 0) {
    discountLabelEl.textContent = `ส่วนลด (${appliedPromo.id})`;
    discountPriceEl.textContent = `-${formatBaht(discount)}`;
    discountRowEl.hidden = false;
  } else {
    discountRowEl.hidden = true;
  }

  subtotalPriceEl.textContent = formatBaht(subtotal);
  deliveryFeeEl.textContent = deliveryFee === 0 ? 'ฟรี' : formatBaht(deliveryFee);
  totalPriceEl.textContent = formatBaht(total);
}

// Checkout & Order Creation
function openCheckout() {
  if (state.cart.length === 0) return;

  const saved = loadSavedAddress();
  if (saved) {
    checkoutForm.customerId.value = saved.id || generateCustomerId();
    checkoutForm.customerName.value = saved.name || '';
    checkoutForm.customerPhone.value = saved.phone || '';
    checkoutForm.addressLine.value = saved.addressLine || '';
    checkoutForm.subdistrict.value = saved.subdistrict || '';
    checkoutForm.district.value = saved.district || '';
    checkoutForm.province.value = saved.province || '';
    checkoutForm.postalCode.value = saved.postalCode || '';
    checkoutForm.deliveryNote.value = saved.note || '';
  } else {
    checkoutForm.customerId.value = generateCustomerId();
  }

  const { totalCount, appliedPromo, discount, total } = getCartTotals();
  checkoutItemCountEl.textContent = `${totalCount} รายการ`;
  if (appliedPromo && discount > 0) {
    checkoutPromoLabelEl.textContent = `โปรโมชั่น [${appliedPromo.id}] ${appliedPromo.name}`;
    checkoutPromoDiscountEl.textContent = `-${formatBaht(discount)}`;
    checkoutPromoRowEl.hidden = false;
  } else {
    checkoutPromoRowEl.hidden = true;
  }
  checkoutTotalEl.textContent = formatBaht(total);
  checkoutDialog.showModal();
}

function generateCustomerId() {
  return `CUS-${Math.floor(1000 + Math.random() * 9000)}`;
}

function fillSampleAddress() {
  checkoutForm.customerId.value = checkoutForm.customerId.value.trim() || 'CUS-1001';
  checkoutForm.customerName.value = 'สมชาย ใจดี';
  checkoutForm.customerPhone.value = '089-123-4567';
  checkoutForm.addressLine.value = '128/45 หมู่บ้านสุขใจ ซอยลาดพร้าว 71';
  checkoutForm.subdistrict.value = 'สะพานสอง';
  checkoutForm.district.value = 'วังทองหลาง';
  checkoutForm.province.value = 'กรุงเทพมหานคร';
  checkoutForm.postalCode.value = '10310';
  checkoutForm.deliveryNote.value = 'โทรแจ้งเมื่อถึงหน้าบ้านครับ';
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (state.cart.length === 0) return;

  const formData = new FormData(checkoutForm);
  const addressParts = [
    formData.get('addressLine').trim(),
    `แขวง/ตำบล ${formData.get('subdistrict').trim()}`,
    `เขต/อำเภอ ${formData.get('district').trim()}`,
    formData.get('province').trim(),
    formData.get('postalCode').trim(),
  ];

  const customerData = {
    id: formData.get('customerId').trim() || generateCustomerId(),
    name: formData.get('customerName').trim(),
    phone: formData.get('customerPhone').trim(),
    addressLine: formData.get('addressLine').trim(),
    subdistrict: formData.get('subdistrict').trim(),
    district: formData.get('district').trim(),
    province: formData.get('province').trim(),
    postalCode: formData.get('postalCode').trim(),
    note: formData.get('deliveryNote').trim(),
  };
  saveAddress(customerData);

  const { subtotal, discount, appliedPromo, deliveryFee, total } = getCartTotals();
  const assignedRider = RIDERS[Math.floor(Math.random() * RIDERS.length)];
  const orderNumber = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder = {
    id: orderNumber,
    createdAt: new Date().toLocaleString('th-TH'),
    status: 'preparing',
    rider: assignedRider,
    customer: {
      id: customerData.id,
      name: customerData.name,
      phone: customerData.phone,
      address: addressParts.join(' '),
      note: customerData.note || '-',
      paymentMethod: formData.get('paymentMethod'),
    },
    items: state.cart.map((item) => ({ ...item })),
    subtotal,
    discount,
    promotion: appliedPromo ? { id: appliedPromo.id, name: appliedPromo.name } : null,
    deliveryFee,
    total,
    cancelReason: null,
  };

  state.orders.unshift(newOrder);
  saveOrders();
  state.cart = [];
  state.selectedPromoId = '';

  checkoutDialog.close();
  cartPanel.classList.remove('is-open');
  renderMenu();
  renderCart();
  updateActiveOrdersBadge();
  switchView('orders');
  showToast(`สั่งอาหารสำเร็จ! ออเดอร์ ${newOrder.id} (ไรเดอร์ ${assignedRider.id})`);
}

// Orders & Cancel Flow
const STATUS_META = {
  preparing: { label: 'กำลังเตรียมอาหาร', className: 'status-preparing', icon: '🍳' },
  delivering: { label: 'ไรเดอร์กำลังจัดส่ง', className: 'status-delivering', icon: '🛵' },
  completed: { label: 'จัดส่งสำเร็จ', className: 'status-completed', icon: '✅' },
  cancelled: { label: 'ยกเลิกแล้ว', className: 'status-cancelled', icon: '❌' },
};

function updateActiveOrdersBadge() {
  const activeCount = state.orders.filter(
    (o) => o.status === 'preparing' || o.status === 'delivering'
  ).length;
  activeOrdersBadge.textContent = String(activeCount);
  activeOrdersBadge.hidden = activeCount === 0;
}

function renderOrders() {
  const filtered = state.orders.filter((order) => {
    if (state.orderStatusFilter === 'all') return true;
    if (state.orderStatusFilter === 'active') {
      return order.status === 'preparing' || order.status === 'delivering';
    }
    return order.status === state.orderStatusFilter;
  });

  ordersListEl.innerHTML = '';
  if (filtered.length === 0) {
    ordersListEl.innerHTML = `
      <div class="empty-state">
        <p class="empty-emoji" aria-hidden="true">🧾</p>
        <h3>ยังไม่มีรายการสั่งซื้อในหมวดนี้</h3>
        <p>เลือกสั่งอาหารอร่อยๆ จากหน้าเมนูได้เลยครับ</p>
      </div>
    `;
    return;
  }

  filtered.forEach((order) => {
    const meta = STATUS_META[order.status] || STATUS_META.preparing;
    const canCancel = order.status === 'preparing' || order.status === 'delivering';
    const canAdvance = order.status === 'preparing' || order.status === 'delivering';

    const card = document.createElement('article');
    card.className = 'order-card';

    const itemsHtml = order.items
      .map(
        (item) => `
        <div class="order-item-line">
          <span><small style="color: var(--text-muted)">[${item.id}]</small> ${item.name} × ${item.qty}</span>
          <span>${formatBaht(item.price * item.qty)}</span>
        </div>
      `
      )
      .join('');

    const promoHtml =
      order.promotion && order.discount > 0
        ? `<div class="promo-applied-tag">🎁 โปรโมชั่น: <strong>${order.promotion.id}</strong> — ${order.promotion.name} (ลด ${formatBaht(order.discount)})</div>`
        : '';

    const cancelNoteHtml =
      order.status === 'cancelled' && order.cancelReason
        ? `<div class="cancel-reason-note"><strong>เหตุผลที่ยกเลิก:</strong> ${order.cancelReason}</div>`
        : '';

    card.innerHTML = `
      <div class="order-card-top">
        <div>
          <div class="order-id">ออเดอร์ #${order.id}</div>
          <div class="order-date">สั่งเมื่อ: ${order.createdAt} • ${order.customer.paymentMethod}</div>
        </div>
        <span class="status-badge ${meta.className}">${meta.icon} ${meta.label}</span>
      </div>

      <div class="order-meta-grid">
        <div class="info-box">
          <h3 class="info-box-title">🛵 ข้อมูลไรเดอร์</h3>
          <span class="rider-id-pill">ID ไรเดอร์: ${order.rider.id}</span>
          <p><strong>ชื่อ:</strong> ${order.rider.name}</p>
          <p><strong>เบอร์โทร:</strong> ${order.rider.phone}</p>
          <p><strong>พาหนะ:</strong> ${order.rider.vehicle}</p>
        </div>

        <div class="info-box">
          <h3 class="info-box-title">📍 ที่อยู่ลูกค้า</h3>
          <span class="customer-id-pill">ID ลูกค้า: ${order.customer.id || 'CUS-1001'}</span>
          <p><strong>ผู้รับ:</strong> ${order.customer.name} (${order.customer.phone})</p>
          <p><strong>ที่อยู่:</strong> ${order.customer.address}</p>
          <p><strong>หมายเหตุ:</strong> ${order.customer.note}</p>
        </div>
      </div>

      <div class="order-items-table">
        ${itemsHtml}
        <div class="order-item-line muted-text">
          <span>ค่าจัดส่ง</span>
          <span>${order.deliveryFee === 0 ? 'ฟรี' : formatBaht(order.deliveryFee)}</span>
        </div>
      </div>

      ${promoHtml}
      ${cancelNoteHtml}

      <div class="order-card-bottom">
        <div class="order-id">ยอดรวมสุทธิ: <span style="color: var(--primary)">${formatBaht(order.total)}</span></div>
        <div class="order-actions"></div>
      </div>
    `;

    const actionsEl = card.querySelector('.order-actions');
    if (canAdvance) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'btn btn-secondary btn-sm';
      nextBtn.textContent =
        order.status === 'preparing' ? 'อัปเดต: ไรเดอร์รับอาหารแล้ว' : 'อัปเดต: จัดส่งสำเร็จ';
      nextBtn.addEventListener('click', () => advanceOrderStatus(order.id));
      actionsEl.appendChild(nextBtn);
    }

    if (canCancel) {
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn btn-outline-danger btn-sm';
      cancelBtn.textContent = 'ยกเลิกออเดอร์';
      cancelBtn.addEventListener('click', () => openCancelDialog(order.id));
      actionsEl.appendChild(cancelBtn);
    }

    ordersListEl.appendChild(card);
  });
}

function advanceOrderStatus(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order) return;

  if (order.status === 'preparing') {
    order.status = 'delivering';
    showToast(`ออเดอร์ ${order.id}: ไรเดอร์ ${order.rider.id} กำลังนำอาหารไปส่ง`);
  } else if (order.status === 'delivering') {
    order.status = 'completed';
    showToast(`ออเดอร์ ${order.id}: จัดส่งอาหารสำเร็จแล้ว`);
  }

  saveOrders();
  updateActiveOrdersBadge();
  renderOrders();
}

function openCancelDialog(orderId) {
  state.pendingCancelOrderId = orderId;
  cancelOrderIdTextEl.textContent = `#${orderId}`;
  cancelDialog.showModal();
}

function handleCancelSubmit(event) {
  event.preventDefault();
  const orderId = state.pendingCancelOrderId;
  const order = state.orders.find((o) => o.id === orderId);
  if (order && (order.status === 'preparing' || order.status === 'delivering')) {
    order.status = 'cancelled';
    order.cancelReason = cancelReasonEl.value;
    saveOrders();
    updateActiveOrdersBadge();
    renderOrders();
    showToast(`ยกเลิกออเดอร์ #${order.id} เรียบร้อยแล้ว`);
  }
  state.pendingCancelOrderId = null;
  cancelDialog.close();
}

// Event Listeners
navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});

searchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  renderMenu();
});

mobileCartBtn.addEventListener('click', () => cartPanel.classList.add('is-open'));
closeCartBtn.addEventListener('click', () => cartPanel.classList.remove('is-open'));
promoSelectEl.addEventListener('change', (e) => {
  state.selectedPromoId = e.target.value;
  renderCart();
});
checkoutBtn.addEventListener('click', openCheckout);
fillSampleAddressBtn.addEventListener('click', fillSampleAddress);
checkoutForm.addEventListener('submit', handleCheckoutSubmit);
cancelForm.addEventListener('submit', handleCancelSubmit);
reviewForm.addEventListener('submit', handleReviewSubmit);

orderStatusFiltersEl.querySelectorAll('.pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.orderStatusFilter = btn.dataset.status;
    orderStatusFiltersEl.querySelectorAll('.pill').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderOrders();
  });
});

document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dialog = document.getElementById(btn.dataset.closeDialog);
    if (dialog) dialog.close();
  });
});

[checkoutDialog, cancelDialog, reviewDialog].forEach((dialog) => {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});

// Initialize
renderStores();
renderCategories();
renderMenu();
renderCart();
updateActiveOrdersBadge();
