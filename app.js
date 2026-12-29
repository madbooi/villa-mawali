const WHATSAPP_NUM = "6281338746365";
const NIGHTLY_RATE_IDR = 5500000;

const SPACES = [
  {
    id: "pool",
    tab: { en: "Pool & Terrace", id: "Kolam & Teras" },
    tag: { en: "YEAR-ROUND PRIVATE POOL", id: "KOLAM RENANG PRIBADI" },
    title: { en: "Private Courtyard Pool, Loungers & Terrace", id: "Kolam Renang Pribadi, Kursi Santai & Teras" },
    desc: {
      en: "Step straight from the living room and ground-floor suites onto your private pool deck framed by tropical trees, sun loungers, umbrellas, and outdoor dining seating — completely yours for the entire stay.",
      id: "Melangkah langsung dari ruang tamu dan kamar lantai dasar ke dek kolam renang pribadi yang teduh dengan kursi santai, payung, dan area makan outdoor."
    },
    bullets: {
      en: ["Free year-round private outdoor swimming pool (all ages)", "Pool & beach towels, sun loungers, and umbrellas included", "Outdoor dining area & terrace overlooking the pool"],
      id: ["Kolam renang outdoor pribadi sepanjang tahun (semua usia)", "Termasuk handuk kolam/pantai, kursi santai & payung", "Area makan outdoor & teras menghadap kolam"]
    },
    img: "assets/space-pool.jpg"
  },
  {
    id: "suites",
    tab: { en: "5 Bedrooms (11 Beds)", id: "5 Kamar (11 Kasur)" },
    tag: { en: "SLEEPS UP TO 10 GUESTS · ALL GROUND FLOOR", id: "MAKS 10 TAMU · LANTAI DASAR" },
    title: { en: "Five Separate AC Bedrooms & 5 Ensuite Baths", id: "Lima Kamar Tidur Ber-AC & 5 Kamar Mandi Dalam" },
    desc: {
      en: "Bedroom 1, 3 & 5 each feature a King bed; Bedroom 2 has 2 Twin beds; Bedroom 4 offers 2 Twin beds + 1 Full bed; plus 3 sofa beds in the living room and free baby cribs (0–3 yrs) on request.",
      id: "Kamar 1, 3 & 5 masing-masing berkasur King; Kamar 2 memiliki 2 kasur Twin; Kamar 4 memiliki 2 Twin + 1 Full; ditambah 3 sofa bed di ruang tamu dan boks bayi gratis (0–3 tahun)."
    },
    bullets: {
      en: ["5 private bathrooms with soaking bathtubs, rain showers & hairdryers", "Air conditioning, fan, wardrobe, bedside sockets & daily housekeeping", "Entire villa located on the ground floor (interconnected rooms available)"],
      id: ["5 kamar mandi pribadi dengan bathtub, rain shower & hairdryer", "AC, kipas angin, lemari, colokan dekat kasur & housekeeping harian", "Seluruh vila berada di lantai dasar (tersedia kamar terhubung)"]
    },
    img: "assets/space-suites.jpg"
  },
  {
    id: "lounge",
    tab: { en: "Living Room & Lounge", id: "Ruang Tamu & Lounge" },
    tag: { en: "OPEN SLIDING-GLASS PAVILION", id: "RUANG KELUARGA PINTU KACA" },
    title: { en: "Spacious Lounge Opening Directly to the Pool", id: "Ruang Keluarga Luas Menghadap Kolam" },
    desc: {
      en: "Bright indoor lounge with plush sofas, three sofa beds, coffee table, and a flat-screen cable TV — framed by wide sliding glass doors that open straight onto the pool terrace.",
      id: "Ruang tamu terang dengan sofa nyaman, tiga sofa bed, meja kopi, dan TV kabel layar datar — dilengkapi pintu kaca geser lebar langsung ke teras kolam."
    },
    bullets: {
      en: ["Flat-screen TV with cable channels & generous seating", "Free high-speed Wi-Fi across all indoor & outdoor areas", "Safe deposit box, key access & exterior CCTV security"],
      id: ["TV layar datar dengan saluran kabel & area duduk luas", "WiFi gratis berkecepatan tinggi di seluruh area vila", "Brankas, akses kunci pribadi & CCTV area luar"]
    },
    img: "assets/space-lounge.jpg"
  },
  {
    id: "kitchen",
    tab: { en: "Kitchen & Dining", id: "Dapur & Ruang Makan" },
    tag: { en: "PRIVATE FULL KITCHEN", id: "DAPUR PRIBADI LENGKAP" },
    title: { en: "Equipped Kitchen, Counter Bar & Dining Table", id: "Dapur Lengkap, Meja Bar & Ruang Makan" },
    desc: {
      en: "Prepare family breakfasts or late-night snacks with a full refrigerator, microwave, toaster, electric kettle, tea & coffee maker, kitchenware, dining table, and children's high chair.",
      id: "Siapkan sarapan keluarga dengan kulkas besar, microwave, pemanggang roti, ketel listrik, pembuat teh & kopi, peralatan masak lengkap, meja makan, dan kursi makan anak."
    },
    bullets: {
      en: ["Refrigerator, microwave, toaster, kettle & full kitchenware", "Children's high chair & group dining table included", "Taste Restaurant (40m) & The Naughty Duck (50m) steps away"],
      id: ["Kulkas, microwave, toaster, ketel & alat masak lengkap", "Tersedia kursi makan bayi & meja makan bersama", "Taste Restaurant (40m) & The Naughty Duck (50m) sangat dekat"]
    },
    img: "assets/space-kitchen.jpg"
  }
];

const GALLERY = [
  { img: "assets/gallery-1.jpg", cap: { en: "Villa Mawali Exterior & Private Swimming Pool", id: "Eksterior Villa Mawali & Kolam Renang Pribadi" } },
  { img: "assets/gallery-2.jpg", cap: { en: "Sunlit Living Room & Poolside Sliding Doors", id: "Ruang Tamu Cerah & Pintu Geser ke Kolam" } },
  { img: "assets/gallery-3.jpg", cap: { en: "Air-Conditioned King Bedroom Suite", id: "Kamar Tidur King Ber-AC" } },
  { img: "assets/gallery-4.jpg", cap: { en: "Private Ensuite Bathroom with Soaking Tub", id: "Kamar Mandi Dalam dengan Bathtub" } },
  { img: "assets/gallery-5.jpg", cap: { en: "Modern Corner Rain Shower Ensuite", id: "Kamar Mandi Modern dengan Rain Shower" } }
];

const PERKS = {
  en: [
    { t: "10 / 10 Guest Scores", d: "Perfect 10s for Staff, Cleanliness, Facilities, Comfort & Location on Booking.com." },
    { t: "Cleaned Daily", d: "Daily housekeeping, fresh bath & pool towels, plus laundry on request." },
    { t: "Family & Kid Ready", d: "Free baby cribs (0–3 yrs), high chair, and babysitting available." },
    { t: "Easy Airport Pickup", d: "Private shuttle from Ngurah Rai (3.8 km), baggage storage & money exchange." }
  ],
  id: [
    { t: "Skor 10 / 10 Tamu", d: "Nilai sempurna 10 untuk Staf, Kebersihan, Fasilitas, Kenyamanan & Lokasi." },
    { t: "Dibersihkan Setiap Hari", d: "Housekeeping harian, handuk kolam/pantai bersih, plus layanan laundry." },
    { t: "Ramah Keluarga & Anak", d: "Boks bayi gratis (0–3 thn), kursi makan anak, dan layanan babysitting." },
    { t: "Jemput Bandara Praktis", d: "Antar-jemput Bandara Ngurah Rai (3,8 km), titip koper & tukar uang." }
  ]
};

const REVIEWS = [
  {
    quote: {
      en: "Two minutes to Kuta Beach, zero street noise behind the gate, and all five bedrooms have their own bathroom with proper tubs.",
      id: "Dua menit ke Pantai Kuta, super tenang di dalam gerbang, dan kelima kamarnya punya kamar mandi dalam plus bathtub."
    },
    author: "Booking.com Guest",
    meta: { en: "10/10 Location & Cleanliness", id: "10/10 Lokasi & Kebersihan" }
  },
  {
    quote: {
      en: "Our whole group of 10 stayed on one level around the pool. Daily housekeeping kept the place spotless every single morning.",
      id: "Rombongan kami 10 orang semua di satu lantai mengelilingi kolam. Housekeeping harian bikin vila selalu kinclong tiap pagi."
    },
    author: "Family Group · Australia",
    meta: { en: "10/10 Staff & Comfort", id: "10/10 Staf & Kenyamanan" }
  },
  {
    quote: {
      en: "No fighting for sun loungers at 7am — the courtyard pool, outdoor bar, and full kitchen were completely ours all week.",
      id: "Nggak perlu rebutan kursi kolam — kolam renang, bar outdoor, dan dapur lengkap benar-benar milik kami sendiri seminggu penuh."
    },
    author: "Verified Stay",
    meta: { en: "9.7/10 Exceptional", id: "9,7/10 Luar Biasa" }
  },
  {
    quote: {
      en: "Walked straight out to cafés, Taste Restaurant, and sunset on Kuta Beach. Best 5-bedroom setup in Legian/Kuta.",
      id: "Keluar gang langsung ketemu kafe, Taste Restaurant, dan sunset Pantai Kuta. Vila 5 kamar terbaik di area Kuta/Legian."
    },
    author: "Group Stay · 5 Nights",
    meta: { en: "10/10 Facilities", id: "10/10 Fasilitas" }
  }
];

const STEPS = {
  en: [
    { num: "01", title: "Pick your dates", desc: "Choose check-in, check-out, and group size below to see your direct estimate." },
    { num: "02", title: "Message on WhatsApp", desc: "One tap opens WhatsApp with your dates already filled in. Our Kuta team confirms fast." },
    { num: "03", title: "Lock with 20% deposit", desc: "A 20% non-refundable deposit secures the entire 5-bedroom villa for your crew." },
    { num: "04", title: "Settle before you fly", desc: "Balance is due 2 weeks before check-in. Check-in 2pm, check-out 12pm." }
  ],
  id: [
    { num: "01", title: "Pilih tanggal", desc: "Masukkan check-in, check-out, dan jumlah tamu di bawah untuk melihat estimasi langsung." },
    { num: "02", title: "Chat WhatsApp", desc: "Sekali klik langsung buka WhatsApp dengan detail terisi. Tim Kuta kami cepat membalas." },
    { num: "03", title: "Kunci dengan DP 20%", desc: "DP 20% langsung mengunci seluruh vila 5 kamar khusus untuk rombongan Anda." },
    { num: "04", title: "Pelunasan sebelum tiba", desc: "Pelunasan 2 minggu sebelum check-in. Check-in jam 14.00, check-out jam 12.00." }
  ]
};

const FAQS = {
  en: [
    { q: "What are the exact bedroom and bed arrangements?", a: "5 separate bedrooms + living room (11 beds total, sleeps up to 10): BR1 King, BR2 two Twins, BR3 King, BR4 two Twins + one Full, BR5 King, plus 3 sofa beds in the living room. Free cribs (0–3 yrs) on request." },
    { q: "What are check-in, check-out, and house rules?", a: "Check-in is 14:00–15:00 (please share arrival time in advance) and check-out is 11:00–12:00. Quiet hours are 21:00–09:00. Non-smoking, no pets, and no parties/events." },
    { q: "How does direct booking & payment work?", a: "Message our Kuta team on WhatsApp (+62 813-3874-6365) to confirm dates directly without 15–18% OTA fees. A 20% deposit secures your dates, with the balance due 2 weeks before check-in." },
    { q: "Is there parking or airport shuttle?", a: "No on-site parking (Grand Istana Rama car park is 250 m away), and we arrange private airport shuttles directly from Ngurah Rai Airport (3.8 km)." }
  ],
  id: [
    { q: "Bagaimana susunan kamar tidur dan tempat tidurnya?", a: "5 kamar tidur terpisah + ruang tamu (total 11 kasur, maks 10 tamu): Kamar 1 King, Kamar 2 dua Twin, Kamar 3 King, Kamar 4 dua Twin + satu Full, Kamar 5 King, serta 3 sofa bed. Boks bayi gratis (0–3 thn) sesuai permintaan." },
    { q: "Jam berapa check-in, check-out, dan aturan vila?", a: "Check-in 14.00–15.00 (mohon info jam tiba) dan check-out 11.00–12.00. Jam tenang 21.00–09.00. Bebas rokok, tanpa hewan peliharaan, dan tanpa pesta/acara." },
    { q: "Bagaimana cara pesan langsung & pembayaran?", a: "Chat tim Kuta kami di WhatsApp (+62 813-3874-6365) tanpa komisi OTA 15–18%. DP 20% mengunci tanggal, pelunasan 2 minggu sebelum check-in." },
    { q: "Apakah tersedia parkir atau antar-jemput bandara?", a: "Tidak ada parkir di dalam vila (parkir Grand Istana Rama berjarak 250 m), dan kami melayani antar-jemput bandara Ngurah Rai (3,8 km)." }
  ]
};

const I18N = {
  en: {
    navEstate: "The Estate",
    navSpaces: "5 Suites & Spaces",
    navGallery: "Gallery",
    navRates: "Direct Rate",
    navLocation: "Location",
    navBook: "Reserve Villa",
    heroEyebrow: "WHOLE PRIVATE VILLA · JL. BENESARI, KUTA",
    heroLead: "Five ensuite bedrooms, a private courtyard pool, and an outdoor bar — all yours, two minutes on foot from Kuta Beach.",
    heroCta: "Check Direct Dates",
    heroExplore: "Tour the 5 Suites",
    heroPill: "100% Private · Whole Villa Only",
    factBeds: "Bedrooms",
    factBaths: "Ensuites",
    factGuests: "Guests",
    factWalk: "Kuta Beach",
    scrollCue: "Scroll",
    heroCardNote: "10/10 Staff, Cleanliness, Comfort & Location on Booking.com · Book direct via WhatsApp & save 15–18%.",
    estateKicker: "WHOLE VILLA · UP TO 10 GUESTS",
    estateHeading: "One villa, five ensuite rooms — never shared with strangers.",
    estateBody1: "Down a quiet lane off Jalan Benesari, Villa Mawali gives your family or crew a whole ground-floor 5-bedroom pool villa just 150 meters from Kuta Beach. Rated 9.7 on Booking.com with perfect 10/10 scores for Staff, Cleanliness, Comfort, and Location.",
    estateBody2: "Every booking gets the whole place: all five AC bedrooms (11 beds total), five ensuite bathrooms with soaking tubs and rain showers, a full kitchen, cable TV lounge, and daily housekeeping.",
    stat1Head: "9.7 / 10",
    stat1: "Exceptional · 10/10 Staff, Cleanliness & Location",
    stat2Head: "5 Suites · 11 Beds",
    stat2: "3 Kings, 4 Twins, 1 Full & 3 Sofa Beds (Sleeps 10)",
    stat3Head: "5 Baths + Tubs",
    stat3: "Private soaking tubs, rain showers & hairdryers",
    stat4Head: "Ground Floor",
    stat4: "Entire villa on one level · daily housekeeping",
    stat5Head: "150 Meters",
    stat5: "2-min walk to Kuta Beach · 3.8 km to DPS Airport",
    spacesKicker: "ALL INCLUDED WITH YOUR STAY",
    spacesHeading: "Inside the Villa",
    spaceCta: "Reserve Entire Villa",
    galKicker: "PHOTOGRAPHY",
    galHeading: "Real Photos of Villa Mawali",
    galSub: "Five bedrooms wrapped around one private pool courtyard. Tap any photo to inspect full size.",
    lifeKicker: "BUILT FOR FAMILIES & CREWS",
    lifeHeading: "More room than five hotel suites — and everyone's under one roof.",
    lifeDesc: "No splitting your group across different hotel floors. Private AC bedrooms when you want quiet sleep, and a central courtyard pool for morning coffee, cold drinks, and late-night swims.",
    revKicker: "VERIFIED GUEST PROOF",
    revHeading: "9.7 / 10 Exceptional · 10/10 Staff, Cleanliness & Location",
    stepsKicker: "HOW DIRECT BOOKING WORKS",
    stepsHeading: "From screen to pool lounger in four steps.",
    rateKicker: "DIRECT RESERVATION · ZERO OTA FEES",
    rateHeading: "Check Entire-Villa Direct Rate",
    rateDesc: "Choose your dates and group size below. We confirm live availability directly via WhatsApp with a transparent 20% deposit to lock your dates (balance due 2 weeks before arrival).",
    guar1: "✓ Entire 5BR villa — never shared",
    guar2: "✓ Save ~15–18% vs Airbnb & Booking.com",
    guar3: "✓ Custom weekly & monthly long-stay rates",
    lblCheckIn: "Check-in",
    lblCheckOut: "Check-out",
    lblGuests: "Group Size (Up to 10 Guests)",
    btnWa: "Ask About These Dates on WhatsApp",
    formFootnote: "Opens WhatsApp with your dates & estimate already filled in · No card charged today",
    locKicker: "WALKABLE KUTA · LEGIAN BORDER",
    locHeading: "Quiet laneway, 2 minutes to the sand.",
    locAddress: "Off Jalan Benesari, Kuta / Legian, Kabupaten Badung, Bali 80361",
    walk1: "Kuta Beach",
    walk2: "Dining & Cafés",
    walk3: "Legian Beach",
    walk4: "DPS Airport",
    mapOpen: "Open in Google Maps ↗",
    footerBio: "Villa Mawali is an exclusive 5-bedroom, 5-bathroom private pool estate tucked down a peaceful laneway off Jalan Benesari in Kuta, Bali — designed for families and groups of up to 10 guests seeking space, privacy, and walkable beach access.",
    awardKicker: "BOOKING.COM EXCEPTIONAL",
    awardTitle: "10/10 Location & Staff",
    awardSub: "13 Verified Reviews · Lic. 0202240003827",
    footContact: "Contact",
    footCall: "Call",
    footExplore: "Explore",
    footConnect: "Connect",
    footWaDirect: "WhatsApp Direct",
    footCopy: "Copyright © 2026 Villa Mawali · Kuta Beach, Bali"
  },
  id: {
    navEstate: "Tentang Vila",
    navSpaces: "5 Kamar & Ruang",
    navGallery: "Galeri",
    navRates: "Tarif Langsung",
    navLocation: "Lokasi",
    navBook: "Pesan Vila",
    heroEyebrow: "VILA PRIVAT UTUH · JL. BENESARI, KUTA",
    heroLead: "Lima kamar tidur ensuite, kolam renang pribadi, dan bar outdoor — khusus untuk keluarga atau rombongan Anda, hanya dua menit dari Pantai Kuta.",
    heroCta: "Cek Tanggal Langsung",
    heroExplore: "Lihat 5 Kamar",
    heroPill: "100% Privat · Sewa Satu Vila Utuh",
    factBeds: "Kamar",
    factBaths: "Ensuite",
    factGuests: "Tamu",
    factWalk: "Pantai Kuta",
    scrollCue: "Gulir",
    heroCardNote: "Nilai 10/10 untuk Staf, Kebersihan, Kenyamanan & Lokasi di Booking.com · Pesan langsung via WA hemat 15–18%.",
    estateKicker: "VILA PRIBADI UNTUK HINGGA 10 TAMU",
    estateHeading: "Satu alamat, lima kamar ensuite — tidak pernah berbagi dengan tamu lain.",
    estateBody1: "Bersembunyi di gang tenang Jl. Benesari, Legian, Villa Mawali menghadirkan kemewahan vila kolam pribadi 5 kamar di lantai dasar hanya 150 meter dari Pantai Kuta. Meraih skor 9,7 Luar Biasa dengan nilai sempurna 10/10 untuk Staf, Kebersihan, Kenyamanan, dan Lokasi.",
    estateBody2: "Setiap pemesanan mencakup akses eksklusif penuh ke 5 kamar tidur ber-AC (11 tempat tidur), 5 kamar mandi dalam dengan bathtub & rain shower, dapur lengkap, ruang TV kabel, dan housekeeping harian.",
    stat1Head: "9,7 / 10",
    stat1: "Luar Biasa · 10/10 Staf, Kebersihan & Lokasi",
    stat2Head: "5 Kamar · 11 Kasur",
    stat2: "3 King, 4 Twin, 1 Full & 3 Sofa Bed (Maks 10)",
    stat3Head: "5 Kamar Mandi + Tub",
    stat3: "Bathtub, rain shower & pengering rambut",
    stat4Head: "Lantai Dasar",
    stat4: "Seluruh vila di lantai dasar · housekeeping harian",
    stat5Head: "150 Meter",
    stat5: "2 menit jalan kaki ke Pantai Kuta · 3,8 km ke Bandara",
    spacesKicker: "SEMUA TERMASUK DALAM PEMESANAN",
    spacesHeading: "Jelajahi Ruang Villa Mawali",
    spaceCta: "Pesan Satu Vila Utuh",
    galKicker: "FOTOGRAFI",
    galHeading: "Di Dalam Villa Mawali",
    galSub: "Arsitektur tropis hangat yang dirancang untuk kenyamanan rombongan. Klik foto untuk memperbesar.",
    lifeKicker: "DIRANCANG UNTUK KELUARGA & GRUP",
    lifeHeading: "Lebih luas dari lima kamar hotel — semua kumpul di satu atap.",
    lifeDesc: "Tidak perlu terpisah di lantai hotel yang berbeda. Kamar ber-AC pribadi saat ingin istirahat tenang, dan kolam renang di tengah untuk ngopi pagi, minum santai, dan berenang malam.",
    revKicker: "BUKTI ULASAN TAMU",
    revHeading: "9,7 / 10 Luar Biasa · 10/10 Staf, Kebersihan & Lokasi",
    stepsKicker: "CARA PESAN LANGSUNG",
    stepsHeading: "Dari layar ke pinggir kolam dalam empat langkah.",
    rateKicker: "RESERVASI LANGSUNG · TANPA KOMISI OTA",
    rateHeading: "Cek Tarif Langsung Satu Vila",
    rateDesc: "Pilih tanggal dan jumlah tamu di bawah ini. Kami konfirmasi ketersediaan langsung via WhatsApp dengan DP 20% untuk mengunci tanggal (pelunasan 2 minggu sebelum tiba).",
    guar1: "✓ Seluruh vila 5 kamar — 100% privat",
    guar2: "✓ Hemat ~15–18% dibanding Airbnb & Booking.com",
    guar3: "✓ Tersedia harga khusus mingguan & bulanan",
    lblCheckIn: "Check-in",
    lblCheckOut: "Check-out",
    lblGuests: "Jumlah Tamu (Maks 10)",
    btnWa: "Tanya Tanggal Ini via WhatsApp",
    formFootnote: "Langsung buka WhatsApp dengan tanggal & estimasi terisi · Tanpa kartu kredit hari ini",
    locKicker: "STRATEGIS DI KUTA · LEGIAN",
    locHeading: "Gang tenang, 2 menit ke pasir Pantai Kuta.",
    locAddress: "Gang Jl. Benesari, Kuta / Legian, Kabupaten Badung, Bali 80361",
    walk1: "Pantai Kuta",
    walk2: "Resto & Kafe",
    walk3: "Pantai Legian",
    walk4: "Bandara DPS",
    mapOpen: "Buka di Google Maps ↗",
    footerBio: "Villa Mawali adalah vila kolam renang pribadi 5 kamar tidur & 5 kamar mandi di gang tenang Jl. Benesari, Kuta, Bali — ideal untuk keluarga dan rombongan hingga 10 tamu.",
    awardKicker: "BOOKING.COM LUAR BIASA",
    awardTitle: "10/10 Lokasi & Staf",
    awardSub: "13 Ulasan Terverifikasi · Izin 0202240003827",
    footContact: "Kontak",
    footCall: "Telepon",
    footExplore: "Jelajahi",
    footConnect: "Terhubung",
    footWaDirect: "WhatsApp Langsung",
    footCopy: "Hak Cipta © 2026 Villa Mawali · Pantai Kuta, Bali"
  }
};

let lang = "en";
let activeSpaceId = "pool";
let activeLightboxIdx = 0;

function fmtIDR(n) {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

function waUrl(text) {
  return `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(text)}`;
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d + days);
  return toISODate(dt);
}

document.addEventListener("DOMContentLoaded", () => {
  // Fade in hero video seamlessly on desktop/tablet (keep mobile on crisp photo)
  const heroVideo = document.getElementById("heroVideo");
  if (heroVideo && window.innerWidth > 680) {
    const showVideo = () => {
      heroVideo.classList.add("is-ready");
      heroVideo.play().catch(() => {});
    };
    if (heroVideo.readyState >= 2) {
      showVideo();
    } else {
      heroVideo.addEventListener("loadeddata", showVideo, { once: true });
      heroVideo.addEventListener("canplay", showVideo, { once: true });
    }
  }

  // Sticky header scroll transition
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Accessible mobile navigation drawer
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  function setDrawerOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const next = navToggle.getAttribute("aria-expanded") !== "true";
      setDrawerOpen(next);
    });
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) setDrawerOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (mobileDrawer.classList.contains("is-open") && !header.contains(e.target)) {
        setDrawerOpen(false);
      }
    });
  }

  // Default dates (+2 to +6 days from today) with strict min enforcement
  const checkInEl = document.getElementById("checkIn");
  const checkOutEl = document.getElementById("checkOut");
  const guestSelect = document.getElementById("guestSelect");
  const rateForm = document.getElementById("rateForm");

  const todayStr = toISODate(new Date());
  checkInEl.min = todayStr;
  checkInEl.value = addDays(todayStr, 2);
  checkOutEl.min = addDays(checkInEl.value, 1);
  checkOutEl.value = addDays(todayStr, 6);

  if (rateForm) {
    rateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const waBtn = document.getElementById("confirmWaBtn");
      if (waBtn && waBtn.href) window.open(waBtn.href, "_blank", "noopener,noreferrer");
    });
  }

  function updateGeneralWaLinks() {
    const generalMsg = lang === "id"
      ? "Halo Villa Mawali! Saya ingin cek ketersediaan langsung untuk seluruh vila 5 kamar di Kuta."
      : "Hi Villa Mawali! I'd like to check direct availability for the entire 5-bedroom villa in Kuta.";
    const url = waUrl(generalMsg);
    ["floatingWa", "footerWa", "footerWaSocial"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
  }

  function updateGuestOptions() {
    const selected = guestSelect.value || "8";
    const opts = lang === "id"
      ? [
          { v: "4", t: "4 Tamu" },
          { v: "6", t: "6 Tamu" },
          { v: "8", t: "8 Tamu" },
          { v: "10", t: "10 Tamu (Maks)" }
        ]
      : [
          { v: "4", t: "4 Guests" },
          { v: "6", t: "6 Guests" },
          { v: "8", t: "8 Guests" },
          { v: "10", t: "10 Guests (Max)" }
        ];
    guestSelect.innerHTML = opts
      .map((o) => `<option value="${o.v}"${o.v === selected ? " selected" : ""}>${o.t}</option>`)
      .join("");
  }

  function renderSpaceStage() {
    const current = SPACES.find((s) => s.id === activeSpaceId) || SPACES[0];
    document.getElementById("spaceTabs").innerHTML = SPACES.map((s) => {
      const isActive = s.id === current.id;
      return `
        <button
          type="button"
          class="space-tab ${isActive ? "active" : ""}"
          id="tab-${s.id}"
          role="tab"
          aria-selected="${isActive}"
          aria-controls="spaceStage"
          tabindex="${isActive ? "0" : "-1"}"
          data-space="${s.id}"
        >
          ${s.tab[lang]}
        </button>
      `;
    }).join("");

    const stage = document.getElementById("spaceStage");
    if (stage) stage.setAttribute("aria-labelledby", `tab-${current.id}`);

    const imgEl = document.getElementById("spaceImg");
    imgEl.alt = current.title[lang];
    if (imgEl.src && imgEl.src !== current.img) {
      imgEl.classList.add("is-swapping");
      setTimeout(() => {
        imgEl.src = current.img;
        imgEl.onload = () => imgEl.classList.remove("is-swapping");
        setTimeout(() => imgEl.classList.remove("is-swapping"), 260);
      }, 150);
    } else {
      imgEl.src = current.img;
    }
    document.getElementById("spaceTag").textContent = current.tag[lang];
    document.getElementById("spaceTitle").textContent = current.title[lang];
    document.getElementById("spaceDesc").textContent = current.desc[lang];
    document.getElementById("spaceBullets").innerHTML = current.bullets[lang].map((b) => `<li>${b}</li>`).join("");
  }

  function enforceValidDates() {
    if (!checkInEl.value || checkInEl.value < todayStr) {
      checkInEl.value = todayStr;
    }
    const minOut = addDays(checkInEl.value, 1);
    checkOutEl.min = minOut;
    if (!checkOutEl.value || checkOutEl.value <= checkInEl.value) {
      checkOutEl.value = minOut;
    }
  }

  function updateQuote() {
    enforceValidDates();

    const start = new Date(checkInEl.value + "T00:00:00");
    const end = new Date(checkOutEl.value + "T00:00:00");
    let nights = Math.round((end - start) / 86400000);
    if (!Number.isFinite(nights) || nights < 1) nights = 1;

    const guests = Number(guestSelect.value) || 8;
    const total = NIGHTLY_RATE_IDR * nights;
    const ota = Math.round(total * 1.18);
    const savings = ota - total;
    const deposit = Math.round(total * 0.2);
    const perGuestNight = Math.round(NIGHTLY_RATE_IDR / guests);
    const nightUnit = lang === "id" ? "malam" : (nights === 1 ? "night" : "nights");

    document.getElementById("quoteBox").innerHTML = `
      <div class="quote-row"><span>${lang === "id" ? "Vila 5 Kamar Utuh" : "Entire 5BR Estate"} (${nights} ${nightUnit})</span><strong>${fmtIDR(total)}</strong></div>
      <div class="quote-row ota"><span>${lang === "id" ? "Estimasi Airbnb / Booking.com" : "Est. Airbnb / Booking.com"}</span><span>${fmtIDR(ota)}</span></div>
      <div class="quote-row savings"><span>${lang === "id" ? "Hemat (~18% vs OTA)" : "You Save (~18% vs OTA)"}</span><strong>${fmtIDR(savings)}</strong></div>
      <div class="quote-row total"><span>${lang === "id" ? "Estimasi Tarif Langsung" : "Direct Rate Estimate"}</span><span>${fmtIDR(total)}</span></div>
      <div class="quote-row"><span>${lang === "id" ? "DP 20% Kunci Tanggal" : "20% Deposit to Secure"}</span><strong>${fmtIDR(deposit)}</strong></div>
      <p class="quote-per-guest">${lang === "id" ? `Hanya ${fmtIDR(perGuestNight)} / tamu / malam untuk ${guests} tamu` : `Only ${fmtIDR(perGuestNight)} / guest / night for ${guests} guests`}</p>
    `;

    const msg = lang === "id"
      ? `Halo Villa Mawali! Saya ingin cek ketersediaan langsung untuk seluruh vila 5 kamar:\n- Tanggal: ${checkInEl.value} s/d ${checkOutEl.value} (${nights} malam)\n- Tamu: ${guests} orang\n- Estimasi langsung: ${fmtIDR(total)}`
      : `Hi Villa Mawali! I'd like to check direct availability for the entire 5-bedroom villa:\n- Dates: ${checkInEl.value} to ${checkOutEl.value} (${nights} ${nightUnit})\n- Guests: ${guests}\n- Direct estimate: ${fmtIDR(total)}`;

    document.getElementById("confirmWaBtn").href = waUrl(msg);
  }

  function renderLightboxItem() {
    const item = GALLERY[activeLightboxIdx];
    if (!item) return;
    document.getElementById("lightboxImg").src = item.img;
    document.getElementById("lightboxImg").alt = item.cap[lang];
    document.getElementById("lightboxCap").textContent = item.cap[lang];
    const counter = document.getElementById("lightboxCounter");
    if (counter) counter.textContent = `${activeLightboxIdx + 1} / ${GALLERY.length}`;
  }

  function renderAll() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
    });

    updateGeneralWaLinks();
    updateGuestOptions();
    renderSpaceStage();

    document.getElementById("bentoGallery").innerHTML = GALLERY.map((g, i) => `
      <button type="button" class="bento-tile" data-gidx="${i}">
        <img src="${g.img}" alt="${g.cap[lang]}" loading="lazy">
        <span class="bento-cap">${g.cap[lang]}</span>
      </button>
    `).join("");

    document.getElementById("perksGrid").innerHTML = PERKS[lang].map((p) => `
      <div class="perk-item">
        <strong>${p.t}</strong>
        <span>${p.d}</span>
      </div>
    `).join("");

    const revTrack = document.getElementById("reviewsTrack");
    if (revTrack) {
      const cards = REVIEWS.map((r) => `
        <article class="review-card">
          <p class="review-quote">“${r.quote[lang]}”</p>
          <div class="review-foot">
            <strong>${r.author}</strong>
            <span>${r.meta[lang]}</span>
          </div>
        </article>
      `).join("");
      revTrack.innerHTML = cards + cards;
    }

    const stepsGrid = document.getElementById("stepsGrid");
    if (stepsGrid) {
      stepsGrid.innerHTML = STEPS[lang].map((s) => `
        <div class="step-card">
          <span class="step-num">${s.num}</span>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      `).join("");
    }

    document.getElementById("faqList").innerHTML = FAQS[lang].map((f, i) => `
      <details class="faq-item" ${i === 0 ? "open" : ""}>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>
    `).join("");

    updateQuote();
    if (lightbox && lightbox.open) renderLightboxItem();
  }

  const lightbox = document.getElementById("lightbox");
  renderAll();

  // Listeners
  const spaceTabsEl = document.getElementById("spaceTabs");
  spaceTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-space]");
    if (!btn) return;
    activeSpaceId = btn.dataset.space;
    renderSpaceStage();
  });
  spaceTabsEl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const idx = SPACES.findIndex((s) => s.id === activeSpaceId);
    const nextIdx = e.key === "ArrowRight"
      ? (idx + 1) % SPACES.length
      : (idx - 1 + SPACES.length) % SPACES.length;
    activeSpaceId = SPACES[nextIdx].id;
    renderSpaceStage();
    const nextTab = document.getElementById(`tab-${activeSpaceId}`);
    if (nextTab) nextTab.focus();
  });

  [checkInEl, checkOutEl, guestSelect].forEach((el) => el.addEventListener("change", updateQuote));

  document.getElementById("bentoGallery").addEventListener("click", (e) => {
    const tile = e.target.closest("[data-gidx]");
    if (!tile) return;
    activeLightboxIdx = Number(tile.dataset.gidx);
    renderLightboxItem();
    lightbox.showModal();
  });

  function stepLightbox(delta) {
    activeLightboxIdx = (activeLightboxIdx + delta + GALLERY.length) % GALLERY.length;
    renderLightboxItem();
  }

  document.getElementById("closeLightbox").addEventListener("click", () => lightbox.close());
  document.getElementById("prevLightbox").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("nextLightbox").addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      renderAll();
    });
  });

  // Fail-open Entrance & Masked Line Reveals
  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal, .line-mask");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px 80px 0px" });
    reveals.forEach((el) => io.observe(el));
    setTimeout(() => {
      document.querySelectorAll(".hero .line-mask").forEach((el) => el.classList.add("is-visible"));
    }, 180);
  }
});
