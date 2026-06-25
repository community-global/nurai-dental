export const WHATSAPP_NUMBER = "77471291999";
export const PHONE_NUMBER = "+7 771 129 1999";
export const PHONE_HREF = "tel:+77711291999";
export const ADDRESS = "Қошмамбет ауылы, Дихан көшесі 122/1";
export const HOURS = "Күн сайын 09:00 – 19:00";
export const MAPS_URL =
  "https://maps.google.com/maps?q=Қошмамбет,+Дихан+көшесі+122,+Қарасай+ауданы,+Алматы+облысы&z=15&output=embed";

export const WA_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WA_BOOKING = `${WA_BASE}?text=${encodeURIComponent(
  "Жаңа жазылу\nАты:\nТелефон:\nҚызмет:\nКүні:\nКомментарий:"
)}`;

export const NAV_ITEMS = [
  { label: "Басты бет", href: "#home" },
  { label: "Қызметтер", href: "#services" },
  { label: "Бағалар", href: "#pricing" },
  { label: "Галерея", href: "#gallery" },
  { label: "Пікірлер", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Байланыс", href: "#contact" },
];

export const FEATURES = [
  {
    icon: "🏅",
    title: "Тәжірибелі мамандар",
    description: "Біліктілігі жоғары дәрігерлер заманауи әдістермен жұмыс істейді.",
  },
  {
    icon: "⚙️",
    title: "Заманауи жабдықтар",
    description: "Дәл диагностика мен ауыртпалықсыз емдеуге арналған технологиялар.",
  },
  {
    icon: "🧪",
    title: "Толық стерильділік",
    description: "Әрбір аспап халықаралық стандарттар бойынша өңделеді.",
  },
  {
    icon: "📋",
    title: "Жеке емдеу жоспары",
    description: "Әр пациентке жағдайына сай дербес шешім ұсынылады.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Балалар мен ересектерге",
    description: "Бүкіл отбасына арналған қамқорлы әрі мейірімді қызмет.",
  },
  {
    icon: "💰",
    title: "Қолжетімді бағалар",
    description: "Жоғары сапа адал әрі түсінікті баға саясатымен ұштасады.",
  },
];

export const SERVICES = [
  { name: "Кариес емдеу", category: "Терапия" },
  { name: "Пломба қою", category: "Терапия" },
  { name: "Каналдарды емдеу", category: "Терапия" },
  { name: "Тіс жұлу", category: "Хирургия" },
  { name: "Ақыл тісін жұлу", category: "Хирургия" },
  { name: "Балалар стоматологиясы", category: "Балалар" },
  { name: "Брекет жүйелері", category: "Ортодонтия" },
  { name: "Кәсіби тазалау", category: "Гигиена" },
  { name: "Air Flow", category: "Гигиена" },
  { name: "Ультрадыбыстық тазалау", category: "Гигиена" },
  { name: "Протездеу", category: "Протездеу" },
  { name: "Эстетикалық стоматология", category: "Эстетика" },
];

export const PRICING = [
  {
    service: "Консультация",
    subtitle: "алғашқы қабылдау",
    price: "Тегін",
    isFree: true,
  },
  {
    service: "Кариес емдеу",
    subtitle: "бастап",
    price: "15 000 ₸",
  },
  {
    service: "Кәсіби тазалау + Air Flow",
    subtitle: "ең танымал",
    price: "20 000 ₸",
    badge: "Хит",
  },
  {
    service: "Каналдарды емдеу",
    subtitle: "бастап",
    price: "25 000 ₸",
  },
  {
    service: "Тіс жұлу",
    subtitle: "бастап",
    price: "8 000 ₸",
  },
  {
    service: "Протездеу",
    subtitle: "бастап",
    price: "60 000 ₸",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Жазылу",
    description: "Телефон, WhatsApp немесе онлайн форма арқылы",
  },
  {
    number: "02",
    title: "Тексеру",
    description: "Толық диагностика және ауыз қуысын бағалау",
  },
  {
    number: "03",
    title: "Емдеу жоспары",
    description: "Жеке жоспар мен ашық бағаны ұсынамыз",
  },
  {
    number: "04",
    title: "Емдеу",
    description: "Заманауи әрі ауыртпалықсыз процедуралар",
  },
  {
    number: "05",
    title: "Нәтиже",
    description: "Сау, әдемі күлкі және бақылау кеңесі",
  },
];

export const GALLERY_IMAGES = [
  {
    src: "https://framerusercontent.com/images/pIoLwmpTT0IkuCSjmAhmyZW1jc.jpg?width=1600&height=1067",
    alt: "Клиника интерьері",
    aspect: "landscape",
  },
  {
    src: "https://framerusercontent.com/images/fP6ZO2feqGezh6i3LDMOTHPy5c.jpg?width=1000&height=1500",
    alt: "Кабинет",
    aspect: "portrait",
  },
  {
    src: "https://framerusercontent.com/images/id2KtJTGga8BRnW2pzbnCixul74.jpg?width=1200&height=800",
    alt: "Жабдықтар",
    aspect: "landscape",
  },
  {
    src: "https://framerusercontent.com/images/3U04HZGMyTADtEsjPp3gQwcooc.jpg?width=1600&height=1200",
    alt: "Қабылдау бөлмесі",
    aspect: "landscape",
  },
  {
    src: "https://framerusercontent.com/images/r5aAwiJ6gNXxLOAOS2SsM0Cjf4.jpg?width=1000&height=1250",
    alt: "Дәрігер",
    aspect: "portrait",
  },
  {
    src: "https://framerusercontent.com/images/N97VNb7lwqglWJjYESJuTktyBCs.jpg?width=1200&height=800",
    alt: "Емдеу процесі",
    aspect: "landscape",
  },
  {
    src: "https://framerusercontent.com/images/VqXaWFOQuOaH5v2aLzk4YlvCqk.jpg?width=1600&height=1186",
    alt: "Клиника ғимараты",
    aspect: "landscape",
  },
  {
    src: "https://framerusercontent.com/images/xDzMwnDDNyCU3xDjtomoIpOXxE.jpg?width=1000&height=1500",
    alt: "Аспаптар",
    aspect: "portrait",
  },
];

export const BEFORE_IMAGE = {
  src: "https://framerusercontent.com/images/r1bhjjLisPbgCwK7QcsZmP8Z0.jpg?width=1200&height=878",
  alt: "Дейін",
};

export const AFTER_IMAGE = {
  src: "https://framerusercontent.com/images/N97VNb7lwqglWJjYESJuTktyBCs.jpg?width=1200&height=800",
  alt: "Кейін",
};

export const REVIEWS = [
  {
    text: "Дәрігерлер өте мұқият әрі жайлы. Балама да қорықпай емделдік, рахмет!",
    author: "Айгерім С.",
    location: "Қошмамбет",
    rating: 5,
  },
  {
    text: "Заманауи жабдық, ауыртпалықсыз емдеу. Баға да қолжетімді екен.",
    author: "Данияр Қ.",
    location: "Қарасай ауданы",
    rating: 5,
  },
  {
    text: "Күлкімді толық қалпына келтірді. Нәтижеге өте ризамын!",
    author: "Әсем Н.",
    location: "Алматы",
    rating: 5,
  },
  {
    text: "Алғашқы консультациядан бастап барлығы өте кәсіби деңгейде өтті.",
    author: "Нұрлан М.",
    location: "Алматы",
    rating: 5,
  },
  {
    text: "Балам тіс дәрігерінен қорқатын, бірақ мұнда мүлде басқаша болды. Өте жайлы атмосфера!",
    author: "Гүлнар А.",
    location: "Қарасай ауданы",
    rating: 5,
  },
];

export const FAQ_ITEMS = [
  {
    question: "Қандай төлем әдістері бар?",
    answer:
      "Қолма-қол ақша, карта (Kaspi, Visa, MasterCard) арқылы төлеуге болады. Kaspi бөліп төлеу мүмкіндігі де бар.",
  },
  {
    question: "Балаларды қабылдайсыздар ма?",
    answer:
      "Иә, біз барлық жас топтарын қабылдаймыз. Балалар стоматологиясы — біздің мамандандырылған бағыттарымыздың бірі. Балаларға арнайы тәсіл қолданылады.",
  },
  {
    question: "Алдын ала жазылу қажет пе?",
    answer:
      "Алдын ала жазылу ұсынылады, бірақ міндетті емес. Телефон немесе WhatsApp арқылы бірнеше минутта жазылуға болады.",
  },
  {
    question: "Емдеу ауырта ма?",
    answer:
      "Барлық процедуралар заманауи анестезия арқылы жүргізіледі. Пациенттің жайлылығы — біздің басты назарымыздағы мәселе.",
  },
  {
    question: "Жұмыс уақыты қандай?",
    answer: "Клиника күн сайын, демалыс және мереке күндерінде де 09:00-ден 19:00-ге дейін жұмыс істейді.",
  },
];

export const HERO_IMAGE =
  "https://framerusercontent.com/images/uOVfRThKNSjNHzoK8PrlehwY5M.jpg?width=1000&height=1500";
