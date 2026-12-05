/* =========================================================
   Sri Muneeswaran Temple — main.js
   ---------------------------------------------------------
   !!! SAMPLE CONTENT !!!
   Everything in the SAMPLE_DATA block below is placeholder
   content for preview purposes. Replace it with the temple's
   verified information (names, history, poojas, address,
   phone numbers, timings, map location, social links).
   ========================================================= */

/* ---------------------- SAMPLE DATA ---------------------- */
const SAMPLE_DATA = {
  temple: {
    nameTa: "ஸ்ரீ முனீஸ்வரன் திருக்கோயில்",          // SAMPLE
    nameEn: "Sri Muneeswaran Temple",                 // SAMPLE
    address: "SAMPLE ADDRESS, Main Road, Salem, Tamil Nadu 636001", // SAMPLE
    phone: "+91 00000 00000",                         // SAMPLE
    phoneAlt: "+91 00000 00001",                      // SAMPLE
    email: "contact@sample-temple.example",           // SAMPLE
    hours: "காலை 6:00 – நண்பகல் 12:00 | மாலை 4:00 – இரவு 8:30", // SAMPLE
    hoursEn: "Morning 6:00 AM – 12:00 PM · Evening 4:00 PM – 8:30 PM", // SAMPLE
    // Google Maps embed query (SAMPLE location)
    mapQuery: "Salem, Tamil Nadu, India",             // SAMPLE
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Salem+Tamil+Nadu+India", // SAMPLE
    social: {
      facebook: "https://facebook.com/",              // SAMPLE
      instagram: "https://instagram.com/",            // SAMPLE
      youtube: "https://youtube.com/",                // SAMPLE
      whatsapp: "https://wa.me/910000000000"          // SAMPLE
    }
  },

  history: {
    headingTa: "திருக்கோயிலின் வரலாறு",                // SAMPLE
    paragraphs: [
      // SAMPLE history text — replace with verified history
      "இத்திருக்கோயில் தலைமுறை தலைமுறையாக ஊர் மக்களின் பக்தியால் போற்றப்பட்டு வரும் காவல் தெய்வ ஆலயம். பழமையான வழிபாட்டு மரபுகள் இன்றும் தொடர்கின்றன.", // SAMPLE
      "ஊர் மக்கள் ஒன்றிணைந்து திருப்பணிகள் செய்து, ஆண்டுதோறும் திருவிழாக்களை சிறப்பாக நடத்தி வருகின்றனர்." // SAMPLE
    ],
    facts: [
      { value: "1800s", label: "SAMPLE ஆண்டு" },            // SAMPLE
      { value: "7", label: "SAMPLE சன்னதிகள்" },            // SAMPLE
      { value: "365", label: "SAMPLE நாட்கள் வழிபாடு" }     // SAMPLE
    ]
  },

  specialities: [
    { ta: "பாரம்பரிய வழிபாட்டு முறைகள்", body: "தொன்றுதொட்டுப் போற்றப்படும் தமிழ் மரபு மற்றும் ஆகம விதிகளின்படி நடைபெறும் நித்திய வழிபாடுகள்.", more: "SAMPLE: நாள்தோறும் காலை மற்றும் மாலை வேளைகளில் பூஜைகள் பாரம்பரிய முறையில் நடைபெறுகின்றன.", img: "abhishekam.webp", imageAlt: "அபிஷேக வழிபாடு" },
    { ta: "சிறப்பு பூஜைகள் மற்றும் திருவிழாக்கள்", body: "பௌர்ணமி, அமாவாசை மற்றும் வருடாந்திர திருவிழாக்களில் பக்தர்கள் இணைந்து கொண்டாடும் புனித நிகழ்வுகள்.", more: "SAMPLE: பௌர்ணமி மற்றும் அமாவாசை நாட்களில் சிறப்பு வழிபாடுகள் நடத்தப்படுகின்றன.", img: "thiruvizha.webp", imageAlt: "மயிலாப்பூர் கபாலீஸ்வரர் கோயில் தேரோட்டம்" },
    { ta: "பல்வேறு தெய்வங்களின் சன்னதிகள்", body: "அம்மன், முருகப்பெருமான், நாக தேவதைகள் மற்றும் பரிவார தெய்வங்கள் தனித்தனி சன்னதிகளில் அருள்பாலிக்கும் அமைப்பு.", more: "SAMPLE: ஏழு சன்னதிகளில் தெய்வங்கள் அருள்பாலிக்கின்றனர்.", img: "jagathjanani.webp", imageAlt: "கஜுராஹோ தேவி ஜகதம்பி கோயிலின் மூலவர்" },
    { ta: "ஆன்மிக அமைதியும் பக்தி அனுபவமும்", body: "மன அமைதியையும் இறையுணர்வையும் தரும் தூய்மையான ஆலயச் சூழல்.", more: "SAMPLE: அமைதியான சூழலில் தியானமும் வழிபாடும் செய்ய வசதி உள்ளது.", img: "temple-entrance.webp", imageAlt: "சிங்கப்பூர் ஸ்ரீ முனீஸ்வரன் கோயில் முகப்பு" },
    { ta: "குடும்ப நலனும் காவலும்", body: "பக்தர்களின் குடும்ப நலனுக்காகவும் பாதுகாப்பிற்காகவும் வழிபாடுகள் நடைபெறுகின்றன.", more: "SAMPLE: குடும்ப ஒற்றுமைக்காக சிறப்பு அர்ச்சனைகள் செய்யப்படுகின்றன.", img: "karuppannasamy.webp", imageAlt: "மேல வெள்ளமடம் கருப்பசாமி கோயில்" }
  ],

  deities: [
    { ta: "ஸ்ரீ ரேணுகா பரமேஸ்வரி அம்மன்", img: "temple/img32.jpeg", imageClass: "gallery-photo", imageAlt: "ஸ்ரீ ரேணுகா பரமேஸ்வரி அம்மன் திருவுருவம்", symbol: "moon",
      text: "தாய்மையின் கருணையும் அளவற்ற சக்தியும் ஒருங்கே கொண்ட அன்னை ஸ்ரீ ரேணுகா பரமேஸ்வரி, பக்தர்களின் குடும்ப ஒற்றுமை, ஆரோக்கியம் மற்றும் நல்வாழ்விற்காக வழிபடப்படுகிறார். அன்னையின் அருளால் வாழ்வில் உள்ள தடைகள் நீங்கி மன அமைதி கிட்டும் என்பது பக்தர்களின் நம்பிக்கை." },
    { ta: "ஸ்ரீ ஜகத்ஜனனி அம்மன்", img: "temple/25.jpeg", imageClass: "gallery-photo", imageAlt: "ஸ்ரீ ஜகத்ஜனனி அம்மன் திருவுருவம்", symbol: "lotus",
      text: "உலக உயிர்கள் அனைத்தையும் ஈன்று காத்தருளும் ஜகத்மாதாவாக ஸ்ரீ ஜகத்ஜனனி அம்மன் போற்றப்படுகிறார். அன்பும் பரிவும் நிறைந்த அன்னையின் திருவருள், இல்லத்தில் மங்கலமும் செழிப்பும் பெருகவும், பக்தர்களின் ஆன்மிகப் பாதையில் ஒளி வீசவும் துணை புரிகிறது." },
    { ta: "ஸ்ரீ தில்லைக்காளி அம்மன்", img: "temple/ma.png", imageClass: "gallery-cutout", imageAlt: "ஸ்ரீ தில்லைக்காளி அம்மன் திருவுருவம்", symbol: "flame",
      text: "தீமைகளை அழித்து அறத்தை நிலைநாட்டும் வீரமும் கருணையும் கொண்ட அன்னையாக ஸ்ரீ தில்லைக்காளி அம்மன் அருள்பாலிக்கிறார். அச்சம், எதிர்மறை எண்ணங்கள் நீங்கி, மன தைரியமும் பாதுகாப்பும் பெற பக்தர்கள் அன்னையை மனமுருகி வழிபடுகின்றனர்." },
    { ta: "ஸ்ரீ நாக தேவதைகள்", img: "temple/9.png", imageClass: "gallery-photo", imageAlt: "நாகக் குடையுடன் நாக தேவதையின் திருவுருவம்", symbol: "naga",
      text: "இயற்கைச் சக்திகளின் வடிவமாகவும், சந்ததி நலன் காக்கும் தெய்வங்களாகவும் ஸ்ரீ நாக தேவதைகள் வழிபடப்படுகின்றனர். மஞ்சள், குங்குமம் மற்றும் பால் அபிஷேகத்துடன் வணங்கும் பக்தர்களுக்கு தோஷ நிவர்த்தியும் குடும்ப சுபிட்சமும் அருளப்படுவதாகப் போற்றப்படுகிறது." },
    { ta: "ஸ்ரீ கருப்பண்ணசாமி", img: "temple/k.png", imageClass: "gallery-cutout", imageAlt: "ஸ்ரீ கருப்பண்ணசாமி திருவுருவம்", symbol: "sword",
      text: "தமிழ் மரபில் சத்தியத்தையும் நீதியையும் காக்கும் காவல் தெய்வமாக ஸ்ரீ கருப்பண்ணசாமி போற்றப்படுகிறார். உண்மையுடன் வேண்டுவோரின் துயர் துடைத்து, தீய சக்திகளிலிருந்து பாதுகாத்து நல்வழி காட்டும் வல்லமை மிக்க தெய்வமாக வழிபடப்படுகிறார்." },
    { ta: "ஸ்ரீ வீரபத்திரர்", img: "assets/images/veerabhadrar.webp", imageAlt: "வீரபத்திரர் திருவுருவம்", symbol: "sword",
      text: "சிவபெருமானின் வீர அம்சமாகத் தோன்றிய ஸ்ரீ வீரபத்திரர், ஆணவத்தை அழித்து பணிவையும் தர்மத்தையும் காத்தருளும் தெய்வமாக வணங்கப்படுகிறார். இவரை வழிபடுவதால் மனத் தெளிவு, வீரம் மற்றும் காரிய சித்தி உண்டாகும் என்பது ஐதீகம்." },
    { ta: "ஸ்ரீ முருகப்பெருமான், வள்ளி, தெய்வானை", img: "temple/m.png", imageClass: "gallery-cutout", imageAlt: "வள்ளி, தெய்வானையுடன் முருகப்பெருமான் திருவுருவம்", symbol: "trident",
      text: "தமிழ்க் கடவுளாகிய ஸ்ரீ முருகப்பெருமான், இச்சா சக்தி வள்ளி மற்றும் கிரியா சக்தி தெய்வானையுடன் இணைந்து ஞானமும் அருளும் வழங்கும் மங்கல வடிவமாகக் காட்சியளிக்கிறார். இச்சன்னதியை வழிபடுவதால் அறிவு வளம், குடும்ப மகிழ்ச்சி மற்றும் வாழ்வில் மேன்மை கிட்டும்." },
    { ta: "ஸ்ரீ விநாயகர்", img: "temple/v.png", imageClass: "gallery-cutout", imageAlt: "மலர் மாலையுடன் ஸ்ரீ விநாயகர் திருவுருவம்",
      text: "யானை முகத்துடன் அருள்பாலிக்கும் விநாயகர் ஞானத்திற்கும் நல்வாழ்விற்கும் உரிய தெய்வமாகப் போற்றப்படுகிறார். புதிய முயற்சிகளைத் தொடங்கும்போது தடைகள் நீங்கவும், நல்லறிவும் தெளிவும் கிடைக்கவும் பக்தர்கள் அவரை முதலில் வழிபடுகின்றனர்." },
    { ta: "ஸ்ரீ வீரமாமுனி", img: "temple/lead.png", imageClass: "gallery-cutout", imageAlt: "அமர்ந்த கோலத்தில் ஸ்ரீ வீரமாமுனி திருவுருவம்",
      text: "வீரமாமுனி இச்சன்னதியில் அமைதியான அமர்ந்த கோலத்தில் காட்சியளிக்கிறார். மலர் மாலையும் ஆடையும் அணிவித்து அவரை வணங்கும் பக்தர்கள், மன உறுதியும் அமைதியும் வேண்டிப் பிரார்த்திக்கின்றனர்." },
    { ta: "ஸ்ரீ நவகிரக நாயகர்கள்", img: "temple/st.png", imageClass: "gallery-cutout", imageAlt: "ஒரே பீடத்தில் ஸ்ரீ நவகிரக நாயகர்களின் திருவுருவங்கள்",
      text: "சூரியன், சந்திரன், செவ்வாய், புதன், குரு, சுக்கிரன், சனி, ராகு, கேது ஆகிய ஒன்பது கிரகத் தெய்வங்களே நவகிரக நாயகர்கள். வாழ்வில் நலமும் சமநிலையும் நிலைக்க வேண்டி பக்தர்கள் இவர்களை வணங்குகின்றனர்." }
  ],

  poojas: [
    { ta: "பௌர்ணமி சிறப்பு பூஜை", en: "Pournami Special Pooja", img: "pournami.webp", imageAlt: "மாலை வானில் முழு நிலவு",
      body: "முழு நிலவு நாளில் குத்துவிளக்கு மற்றும் நறுமலர்களுடன் நடைபெறும் அமைதி நிறைந்த சிறப்பு வழிபாடு.",
      spirit: "மனத் தெளிவு, குடும்ப அமைதி மற்றும் நேர்மறை ஆற்றலைப் பெருக்கும் புனித வழிபாடு.",
      day: "ஒவ்வொரு பௌர்ணமி", timing: "மாலை 6:30 மணி (SAMPLE)" },              // SAMPLE timings
    { ta: "அமாவாசை காவல் பூஜை", en: "Amavasai Guardian Pooja", img: "amavasai.webp", imageAlt: "காமாட்சி விளக்கு",
      body: "மண் அகல் விளக்குகள் ஏற்றி, பாரம்பரிய நைவேத்தியங்களுடன் காவல் தெய்வத்திற்கு நடத்தப்படும் சிறப்பு பூஜை.",
      spirit: "முன்னோர் ஆசியும், தீய சக்திகளிலிருந்து பாதுகாப்பும் கிட்டும் சிறப்பு வழிபாட்டு நாள்.",
      day: "ஒவ்வொரு அமாவாசை", timing: "இரவு 7:00 மணி (SAMPLE)" },
    { ta: "சிறப்பு அபிஷேகம்", en: "Special Abhishekam", img: "abhishekam.webp", imageAlt: "அபிஷேக வழிபாடு",
      body: "புனித தீர்த்தம், பால், சந்தனம், மஞ்சள் மற்றும் நறுமணப் பொருட்களால் மூலவருக்குச் செய்யப்படும் பாரம்பரிய அபிஷேக வழிபாடு.",
      spirit: "உள்ளமும் உடலும் தூய்மையடைந்து இறையருள் பரிபூரணமாகக் கிடைக்கச் செய்யும் சடங்கு.",
      day: "ஞாயிறு மற்றும் வெள்ளி", timing: "காலை 8:00 மணி (SAMPLE)" },
    { ta: "மகா தீபாராதனை", en: "Maha Deepaaradhanai", img: "deepaaradhanai.webp", imageAlt: "தீபாராதனை விளக்கு",
      body: "ஆலய மணி ஓசையுடன் அடுக்குத் தீபங்கள் மற்றும் கற்பூர ஒளியில் இறைவனைத் தரிசிக்கும் தெய்வீகத் தருணம்.",
      spirit: "அறியாமை எனும் இருளை நீக்கி ஞான ஒளியை ஏற்றும் புனித ஆரத்தி வழிபாடு.",
      day: "தினமும்", timing: "மாலை 6:00 மணி (SAMPLE)" },
    { ta: "வருடாந்திர திருவிழா", en: "Annual Thiruvizha", img: "thiruvizha.webp", imageAlt: "மயிலாப்பூர் கபாலீஸ்வரர் கோயில் தேரோட்டம்",
      body: "மலர் மாலைகள், மங்கள வாத்தியங்கள் மற்றும் ஒளிரும் தீப அலங்காரங்களுடன் ஊர் மக்களும் பக்தர்களும் ஒன்றிணைந்து கொண்டாடும் மாபெரும் திருவிழா.",
      spirit: "சமூக ஒற்றுமையையும் பக்திப் பிணைப்பையும் வளர்த்து, இறையருளால் ஊர் செழிக்க வேண்டி நடத்தப்படும் புனிதப் பெருவிழா.",
      day: "SAMPLE: தமிழ் மாதம் ஒன்று", timing: "SAMPLE: நாள் அறிவிக்கப்படும்" }
  ]
};

/* ---------------------- Helpers ---------------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchOrSmall = () => window.matchMedia("(max-width: 860px)").matches;

// Icons (inline SVG, no external requests)
const ICON = {
  pin:   '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  mail:  '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/></svg>',
  fb:    '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg>',
  ig:    '<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  yt:    '<svg viewBox="0 0 24 24"><path d="M22 8.5a3 3 0 0 0-2-2C18 6 12 6 12 6s-6 0-8 .5a3 3 0 0 0-2 2A31 31 0 0 0 1.5 12 31 31 0 0 0 2 15.5a3 3 0 0 0 2 2C6 18 12 18 12 18s6 0 8-.5a3 3 0 0 0 2-2 31 31 0 0 0 .5-3.5 31 31 0 0 0-.5-3.5zM10 15V9l5 3-5 3z"/></svg>',
  wa:    '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3 4c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.2s.9 2.6 1 2.8c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5z"/></svg>'
};

/* ---------------------- Nav / header ---------------------- */
function initNav() {
  const navigation = $$(".site-header, .nav");
  if (!navigation.length) return;

  const path = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === path) {
      link.setAttribute("aria-current", "page");
    }
  });

  const toggle = $(".nav-toggle");
  if (toggle) {
    const menu = toggle.closest(".nav");
    menu.classList.add("has-menu-toggle");
    const setOpen = open => toggle.setAttribute("aria-expanded", String(open));
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    document.addEventListener("click", event => {
      if (isOpen() && !menu.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("pageshow", () => setOpen(false));
    window.matchMedia("(max-width: 860px)").addEventListener("change", () => setOpen(false));
  }

  // Start from the browser's restored scroll position on each page visit.
  let startY = Math.max(0, window.scrollY);
  window.addEventListener("pageshow", () => {
    startY = Math.max(0, window.scrollY);
    navigation.forEach(element => element.classList.remove("is-hidden"));
  });
  window.addEventListener("scroll", () => {
    const scrollY = Math.max(0, window.scrollY);
    if (scrollY === 0) {
      startY = 0;
      navigation.forEach(element => element.classList.remove("is-hidden"));
    } else if (scrollY > startY + 8) {
      navigation.forEach(element => element.classList.add("is-hidden"));
    }
  }, { passive: true });
}

/* ---------------------- Footer / sample values ---------------------- */
function fillSampleText() {
  $$("[data-sample]").forEach(el => {
    const key = el.dataset.sample;
    const val = key.split(".").reduce((o, k) => (o ? o[k] : undefined), SAMPLE_DATA);
    if (val !== undefined) el.textContent = val;
  });
  $$("[data-href]").forEach(el => {
    const key = el.dataset.href;
    const val = key.split(".").reduce((o, k) => (o ? o[k] : undefined), SAMPLE_DATA);
    if (val) el.setAttribute("href", val);
  });
}

/* ---------------------- Index: specialities ---------------------- */
function renderSpecialities() {
  const root = $("#spec-track");
  if (!root) return;
  root.innerHTML = SAMPLE_DATA.specialities.map((s, i) => `
    <article class="spec-item" tabindex="0" aria-expanded="false">
      <div class="frame rect"><img src="assets/images/${s.img}" alt="${s.imageAlt}" loading="lazy"></div>
      <div class="spec-body">
        <div class="spec-num">0${i + 1}</div>
        <h3>${s.ta}</h3>
        <p>${s.body}</p>
        <div class="spec-more"><p>${s.more}</p></div>
        <button class="spec-toggle" type="button">மேலும் அறிக</button>
      </div>
    </article>`).join("");

  $$(".spec-item", root).forEach(item => {
    const toggle = () => {
      const open = item.classList.toggle("open");
      item.setAttribute("aria-expanded", String(open));
      $(".spec-toggle", item).textContent = open ? "சுருக்கு" : "மேலும் அறிக";
    };
    item.addEventListener("click", toggle);
    item.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });
}

/* ---------------------- Deivangal: folding gallery ---------------------- */
function renderDeities() {
  const root = $("#deity-root");
  if (!root) return;
  root.innerHTML = SAMPLE_DATA.deities.map((d, i) => {
    const flip = i % 2 === 1;
    const shape = d.imageClass || (i % 2 === 0 ? "arch" : "round");
    const n = String(i + 1).padStart(2, "0");
    return `
    <section class="deity-scene" id="deity-${i + 1}" data-deity="${i + 1}" aria-labelledby="deity-title-${i + 1}">
      <div class="wrap">
        <div class="deity-row ${flip ? "flip" : ""}">
          <div class="deity-img">
            <span class="deity-num" aria-hidden="true">${n}</span>
            <div class="frame ${shape}" data-parallax>
              <img src="${d.img}" alt="${d.imageAlt}" loading="lazy">
            </div>
            <span class="ring" aria-hidden="true"></span>
          </div>
          <div class="deity-copy">
            <div class="eyebrow">சன்னதி ${n}</div>
            <h2 id="deity-title-${i + 1}">${d.ta}</h2>
            <p class="tagline">Sacred shrine ${n} · SAMPLE</p>
            <div class="manuscript" data-manuscript>
              <div class="manuscript-inner">
                <div class="leaf" data-leaf>
                  <div class="fold-shade" data-shade></div>
                  <div class="leaf-title">
                    <span>${d.ta}</span><small>வரலாறு</small>
                  </div>
                  <div class="leaf-body">
                    <div class="deco" data-deco><span></span><i></i><span></span></div>
                    <p>${d.text}</p>
                  </div>
                </div>
              </div>
            </div>
            <span class="fold-hint" data-hint><i></i>சுருளை விரிக்க கீழே உருட்டவும்</span>
          </div>
        </div>
      </div>
    </section>`;
  }).join("");

  // Side index rail
  const rail = $("#index-rail");
  if (rail) {
    rail.innerHTML = SAMPLE_DATA.deities.map((d, i) =>
      `<a href="#deity-${i + 1}" aria-label="${d.ta}"><span>${d.ta}</span></a>`).join("");
  }
}

/* ---------------------- Poojas: editorial chapters ---------------------- */
function renderPoojas() {
  const root = $("#pooja-root");
  if (!root) return;
  root.innerHTML = SAMPLE_DATA.poojas.map((p, i) => {
    const rev = i % 2 === 1;
    const alt = i % 2 === 1 ? " alt" : "";
    const n = String(i + 1).padStart(2, "0");
    return `
    <section class="pooja-chapter${alt}" data-pooja>
      <div class="wrap">
        <div class="pooja-grid ${rev ? "rev" : ""}">
          <div class="p-img" data-pooja-img>
            <span class="pooja-num" aria-hidden="true">${n}</span>
            <div class="frame rect" data-parallax>
              <img src="assets/images/${p.img}" alt="${p.imageAlt}" loading="lazy">
            </div>
            <div class="p-stamp" aria-hidden="true">${p.en.split(" ")[0]}<br>${n}</div>
          </div>
          <div class="p-copy" data-pooja-copy>
            <div class="eyebrow">${p.en}</div>
            <h2>${p.ta}</h2>
            <p>${p.body}</p>
            <div class="p-meta">
              <div><b>நாள் · Day</b><span>${p.day}</span></div>
              <div><b>நேரம் · Time</b><span>${p.timing}</span></div>
            </div>
            <p class="p-spirit">${p.spirit}</p>
          </div>
        </div>
      </div>
    </section>`;
  }).join("");

  // Calendar table
  const tbody = $("#cal-body");
  if (tbody) {
    tbody.innerHTML = SAMPLE_DATA.poojas.map(p => `
      <tr><td class="name">${p.ta}</td><td>${p.day}</td><td>${p.timing}</td></tr>`).join("");
  }
}

/* ---------------------- Contact: maps ---------------------- */
function renderMaps() {
  $$("[data-map]").forEach(box => {
    const q = encodeURIComponent(SAMPLE_DATA.temple.mapQuery);
    const iframe = document.createElement("iframe");
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = "Google Maps — sample location";
    iframe.src = `https://www.google.com/maps?q=${q}&output=embed`;
    box.appendChild(iframe);
  });
}

/* ---------------------- Init ---------------------- */
document.addEventListener("DOMContentLoaded", () => {
  fillSampleText();
  initNav();
  renderSpecialities();
  renderDeities();
  renderPoojas();
  renderMaps();
  document.dispatchEvent(new CustomEvent("content:ready"));
});
