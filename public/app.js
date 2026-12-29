const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const T = {
  en: {
    workspace: "WORKSPACE", dashboard: "Dashboard", liveAlerts: "Live alerts", safetyGuide: "Safety guide", emergencySOS: "Emergency SOS",
    preparedness: "PREPAREDNESS", emergencyKit: "Emergency kit", familyPlan: "Family plan", contacts: "Emergency contacts", safePlaces: "Safe places",
    knowledge: "KNOWLEDGE", learningCenter: "Learning center", safetyQuiz: "Safety quiz", notifications: "Notifications",
    systemLive: "SYSTEM LIVE", overview: "Your safety overview", welcome: "A clear view of your preparedness and the latest seismic activity.", activeToday: "Earthquakes today",
    nearest: "Strongest today", kitProgress: "Kit readiness", contactsSaved: "Contacts saved", updatedLive: "Updated from USGS live feed",
    globalFeed: "Global earthquake activity", latestEvents: "Latest seismic events from around the world", recentActivity: "Recent activity",
    readiness: "Preparedness checklist", readinessDesc: "Small steps today make a big difference tomorrow.", quickActions: "Quick actions",
    safety: "Safety guide", safetyDesc: "Know what to do before, during and after an earthquake.", before: "Before", during: "During", after: "After",
    alerts: "Live earthquake alerts", alertsDesc: "Earthquake information from the USGS Earthquake Hazards Program.", map: "Earthquake map", events: "Recent earthquakes",
    sos: "Emergency SOS", sosDesc: "Get help and share your location with people you trust.", sosTitle: "Need help right now?", sosText: "Call your local emergency service. SOS sharing opens your messaging app; it never sends without your confirmation.",
    kit: "Emergency kit", kitDesc: "Build a 72-hour kit and keep essentials where you can reach them.", family: "Family emergency plan", familyDesc: "Make a simple plan together and choose a meeting place.",
    contactsTitle: "Emergency contacts", contactsDesc: "Keep trusted people one tap away.", places: "Safe places", placesDesc: "Save places your household has identified as safer gathering points. Confirm access and conditions locally.",
    learn: "Learning center", learnDesc: "Build your understanding of earthquakes and preparedness.", quiz: "Safety quiz", quizDesc: "Test your knowledge and practice the right response.",
    notificationsTitle: "Notifications", notificationsDesc: "Updates and reminders for your preparedness.", profile: "Your profile", profileDesc: "Manage your account and preferences.", admin: "Admin dashboard",
    addContact: "Add contact", addItem: "Add item", addPlace: "Add place", save: "Save", cancel: "Cancel", name: "Name", phone: "Phone number", relationship: "Relationship",
    locationName: "Place name", address: "Address or notes", itemName: "Item name", markSafe: "Call emergency services", noData: "No recent earthquakes to show.",
    loaded: "Updated just now", loading: "Loading USGS earthquake data…", refresh: "Refresh", useCurrentLocation: "Use my location", signOut: "Sign out",
    language: "Language", fullName: "Full name", email: "Email address", saved: "Saved", clear: "Clear completed", noContacts: "No emergency contacts yet. Add someone you trust.",
    noPlaces: "No saved places yet. Add a meeting point your household knows.", noNotifications: "You're all caught up. New important earthquake updates will appear here.",
    noAdmin: "Admin access is available to Firebase accounts with the admin custom claim.", adminStatus: "Operations overview", dataSource: "Data source",
    magnitude: "Magnitude", depth: "Depth", time: "Time", location: "Location", searchNearby: "Find nearby gathering places", openMap: "Search maps",
    quizCorrect: "That's right. Drop, Cover, and Hold On is the recommended action.", quizWrong: "Not quite. Choose the safest action and try again.", next: "Next question", finishQuiz: "See results",
    score: "Your score", retake: "Try again", offlineReady: "Offline ready", offlineText: "Safety guides saved on this device", guide: "Read guide",
    educational: "Earthquake basics", magnitudeGuide: "Magnitude guide", addNote: "Add a note", call: "Call", remove: "Remove", done: "Done",
    setLocation: "Allow location access to include your coordinates.", noMap: "Map tiles could not load. The earthquake list is still available.",
    saving: "Saving…", alertUnavailable: "Live earthquake data is temporarily unavailable.", emergencyNumber: "India emergency number", rescue: "Emergency response",
    sosConfirmation: "Open your messaging app with your emergency contacts and location? Review before sending.", notificationCreated: "Notification added.",
    update: "Update", current: "Current", today: "Today", lastWeek: "Past 7 days", lastMonth: "Past 30 days", biggest: "Largest recorded event in this feed",
    safeNote: "There is no universally safe building or site after an earthquake. Follow local authorities and avoid damaged structures.",
    currentEvent: "Latest USGS events", officialFeed: "Official USGS earthquake feed", adminNotice: "Admin announcements are for this signed-in account in this demo. Configure Firebase custom claims and backend authorization before public production use."
  },
  ta: {
    workspace: "பணியிடம்", dashboard: "முகப்பு", liveAlerts: "நேரலை எச்சரிக்கைகள்", safetyGuide: "பாதுகாப்பு வழிகாட்டி", emergencySOS: "அவசர SOS",
    preparedness: "தயார்நிலை", emergencyKit: "அவசரப் பெட்டி", familyPlan: "குடும்பத் திட்டம்", contacts: "அவசரத் தொடர்புகள்", safePlaces: "பாதுகாப்பான இடங்கள்",
    knowledge: "அறிவு", learningCenter: "கற்றல் மையம்", safetyQuiz: "பாதுகாப்பு வினாடி வினா", notifications: "அறிவிப்புகள்",
    systemLive: "நேரலை அமைப்பு", overview: "உங்கள் பாதுகாப்பு நிலை", welcome: "உங்கள் தயார்நிலை மற்றும் சமீபத்திய நில அதிர்வு பற்றிய தெளிவான பார்வை.", activeToday: "இன்றைய நிலநடுக்கங்கள்",
    nearest: "இன்றைய வலிமையானது", kitProgress: "பெட்டித் தயார்நிலை", contactsSaved: "சேமித்த தொடர்புகள்", updatedLive: "USGS நேரலைத் தரவு",
    globalFeed: "உலக நிலநடுக்கச் செயல்பாடு", latestEvents: "உலகின் சமீபத்திய நில அதிர்வு நிகழ்வுகள்", recentActivity: "சமீபத்திய செயல்பாடு",
    readiness: "தயார்நிலைப் பட்டியல்", readinessDesc: "இன்றைய சிறிய படிகள் நாளை பெரிய மாற்றத்தைத் தரும்.", quickActions: "விரைவு செயல்கள்",
    safety: "பாதுகாப்பு வழிகாட்டி", safetyDesc: "நிலநடுக்கத்திற்கு முன், நடுவில், பின் என்ன செய்ய வேண்டும் என்பதை அறியுங்கள்.", before: "முன்", during: "நடுவில்", after: "பின்",
    alerts: "நேரலை நிலநடுக்க எச்சரிக்கைகள்", alertsDesc: "USGS நிலநடுக்க அபாயத் திட்டத்தின் தகவல்கள்.", map: "நிலநடுக்க வரைபடம்", events: "சமீபத்திய நிலநடுக்கங்கள்",
    sos: "அவசர SOS", sosDesc: "உதவி பெற்று, நம்பிக்கையானவர்களுடன் உங்கள் இருப்பிடத்தைப் பகிரவும்.", sosTitle: "இப்போது உதவி தேவையா?", sosText: "உங்கள் உள்ளூர் அவசர சேவையை அழைக்கவும். SOS பகிர்வு செய்தி பயன்பாட்டைத் திறக்கும்; உங்கள் உறுதிப்பாடின்றி செய்தி அனுப்பாது.",
    kit: "அவசரப் பெட்டி", kitDesc: "72 மணி நேரத்திற்கான பொருட்களைச் சேர்த்து எளிதில் எடுக்கக்கூடிய இடத்தில் வையுங்கள்.", family: "குடும்ப அவசரத் திட்டம்", familyDesc: "ஒன்றாகத் திட்டமிட்டு சந்திக்கும் இடத்தைத் தேர்ந்தெடுங்கள்.",
    contactsTitle: "அவசரத் தொடர்புகள்", contactsDesc: "நம்பிக்கையானவர்களை ஒரே தொடுதலில் அணுகுங்கள்.", places: "பாதுகாப்பான இடங்கள்", placesDesc: "குடும்பம் தேர்ந்தெடுத்த சந்திப்பு இடங்களைச் சேமிக்கவும். உள்ளூர் நிலைமையை உறுதிப்படுத்தவும்.",
    learn: "கற்றல் மையம்", learnDesc: "நிலநடுக்கம் மற்றும் தயார்நிலை அறிவை வளர்த்துக்கொள்ளுங்கள்.", quiz: "பாதுகாப்பு வினாடி வினா", quizDesc: "உங்கள் அறிவைச் சோதித்து சரியான நடவடிக்கையைப் பயிற்சி செய்யுங்கள்.",
    notificationsTitle: "அறிவிப்புகள்", notificationsDesc: "தயார்நிலை புதுப்பிப்புகள் மற்றும் நினைவூட்டல்கள்.", profile: "உங்கள் சுயவிவரம்", profileDesc: "கணக்கு மற்றும் விருப்பங்களை நிர்வகிக்கவும்.", admin: "நிர்வாகப் பலகை",
    addContact: "தொடர்பைச் சேர்", addItem: "பொருளைச் சேர்", addPlace: "இடத்தைச் சேர்", save: "சேமி", cancel: "ரத்து", name: "பெயர்", phone: "தொலைபேசி எண்", relationship: "உறவு",
    locationName: "இடத்தின் பெயர்", address: "முகவரி அல்லது குறிப்பு", itemName: "பொருளின் பெயர்", markSafe: "அவசர சேவையை அழைக்கவும்", noData: "சமீபத்திய நிலநடுக்கங்கள் இல்லை.",
    loaded: "இப்போது புதுப்பிக்கப்பட்டது", loading: "USGS தரவு ஏற்றப்படுகிறது…", refresh: "புதுப்பி", useCurrentLocation: "எனது இருப்பிடத்தைப் பயன்படுத்து", signOut: "வெளியேறு",
    language: "மொழி", fullName: "முழுப் பெயர்", email: "மின்னஞ்சல் முகவரி", saved: "சேமிக்கப்பட்டது", clear: "முடிந்தவற்றை நீக்கு", noContacts: "அவசரத் தொடர்புகள் இல்லை. நம்பிக்கையான ஒருவரைச் சேர்க்கவும்.",
    noPlaces: "சேமித்த இடங்கள் இல்லை. குடும்பத்திற்குத் தெரிந்த சந்திப்பு இடத்தைச் சேர்க்கவும்.", noNotifications: "அனைத்தும் புதுப்பிக்கப்பட்டுள்ளன. முக்கிய அறிவிப்புகள் இங்கே தோன்றும்.",
    noAdmin: "Firebase நிர்வாக custom claim உள்ள கணக்குகளுக்கு மட்டுமே நிர்வாக அணுகல் கிடைக்கும்.", adminStatus: "செயல்பாட்டு நிலை", dataSource: "தரவு மூலம்",
    magnitude: "அளவு", depth: "ஆழம்", time: "நேரம்", location: "இடம்", searchNearby: "அருகிலுள்ள சந்திப்பு இடங்களைக் கண்டறி", openMap: "வரைபடத்தில் தேடு",
    quizCorrect: "சரி. குனிந்து, மூடி, பிடித்துக்கொள்வதே பரிந்துரைக்கப்படும் நடவடிக்கை.", quizWrong: "மீண்டும் முயற்சிக்கவும். பாதுகாப்பான நடவடிக்கையைத் தேர்ந்தெடுக்கவும்.", next: "அடுத்த கேள்வி", finishQuiz: "முடிவைக் காண்க",
    score: "உங்கள் மதிப்பெண்", retake: "மீண்டும் முயற்சி", offlineReady: "இணையமின்றியும் தயார்", offlineText: "பாதுகாப்பு வழிகாட்டிகள் சாதனத்தில் சேமிக்கப்பட்டுள்ளன", guide: "வழிகாட்டியைப் படி",
    educational: "நிலநடுக்க அடிப்படைகள்", magnitudeGuide: "நிலநடுக்க அளவு வழிகாட்டி", addNote: "குறிப்பைச் சேர்", call: "அழை", remove: "நீக்கு", done: "முடிந்தது",
    setLocation: "இருப்பிடத்தைச் சேர்க்க அனுமதி வழங்கவும்.", noMap: "வரைபடம் ஏற்றப்படவில்லை. நிலநடுக்கப் பட்டியல் கிடைக்கிறது.",
    saving: "சேமிக்கப்படுகிறது…", alertUnavailable: "நேரலை நிலநடுக்கத் தரவு தற்காலிகமாகக் கிடைக்கவில்லை.", emergencyNumber: "இந்திய அவசர எண்", rescue: "அவசர உதவி",
    sosConfirmation: "உங்கள் அவசரத் தொடர்புகள் மற்றும் இருப்பிடத்துடன் செய்தி பயன்பாட்டைத் திறக்கவா? அனுப்பும் முன் சரிபார்க்கவும்.", notificationCreated: "அறிவிப்பு சேர்க்கப்பட்டது.",
    update: "புதுப்பி", current: "தற்போது", today: "இன்று", lastWeek: "கடந்த 7 நாட்கள்", lastMonth: "கடந்த 30 நாட்கள்", biggest: "இந்தத் தரவில் மிகப்பெரியது",
    safeNote: "நிலநடுக்கத்திற்குப் பின் எந்தக் கட்டிடமும் இடமும் எப்போதும் பாதுகாப்பானது என உறுதி இல்லை. உள்ளூர் அதிகாரிகளின் வழிகாட்டுதலைப் பின்பற்றுங்கள்.",
    currentEvent: "சமீபத்திய USGS நிகழ்வுகள்", officialFeed: "அதிகாரப்பூர்வ USGS நிலநடுக்கத் தரவு", adminNotice: "இந்த மாதிரியில் நிர்வாக அறிவிப்புகள் இந்தக் கணக்கில் மட்டுமே இருக்கும். பொதுப் பயன்பாட்டிற்கு Firebase custom claims மற்றும் backend authorization அமைக்கவும்."
  }
};
const t = (key) => (T[state.language] || T.en)[key] || T.en[key] || key;

const initialKit = [
  { id: "water", name: "Water (1 gallon per person / day)", checked: false },
  { id: "food", name: "Non-perishable food (3-day supply)", checked: false },
  { id: "first-aid", name: "First aid kit & prescriptions", checked: false },
  { id: "light", name: "Flashlight and extra batteries", checked: false },
  { id: "radio", name: "Battery or hand-crank radio", checked: false },
  { id: "power", name: "Phone charger and power bank", checked: false },
  { id: "documents", name: "Copies of important documents", checked: false },
  { id: "cash", name: "Cash and local emergency numbers", checked: false },
  { id: "hygiene", name: "Personal hygiene and sanitation supplies", checked: false },
  { id: "warmth", name: "Sturdy shoes, warm clothing and a whistle", checked: false }
];
const guideContent = {
  before: [
    ["Secure your space", "Secure heavy furniture, water heaters and appliances to wall studs. Keep heavy items on lower shelves."],
    ["Make a household plan", "Choose an out-of-area contact and two meeting places. Practice how to Drop, Cover, and Hold On."],
    ["Build a kit", "Store water, food, first aid, medications, a flashlight, radio and essential documents for at least 3 days."],
    ["Know how to shut off utilities", "Learn how to safely turn off gas, water and electricity. Do not turn gas back on yourself after a leak."]
  ],
  during: [
    ["Drop", "Get down on your hands and knees before the shaking knocks you down."],
    ["Cover", "Protect your head and neck under a sturdy table or desk. If no cover is nearby, crouch by an interior wall."],
    ["Hold On", "Hold your shelter and move with it. Stay inside until shaking stops; protect your head and neck."],
    ["If outside or driving", "Move to an open area away from buildings and power lines. If driving, pull over safely and stay in the vehicle."]
  ],
  after: [
    ["Check for injuries", "Give first aid if trained. Expect aftershocks; Drop, Cover, and Hold On again if shaking resumes."],
    ["Check your surroundings", "Leave damaged buildings carefully. Do not enter damaged structures or touch fallen power lines."],
    ["Check utilities safely", "If you smell gas or see damaged lines, leave and report it from a safe location. Use texts when phone networks are busy."],
    ["Follow trusted updates", "Listen to local emergency management and official alerts. Use water and supplies carefully until services recover."]
  ]
};
const guideContentTa = {
  before: [
    ["உங்கள் இடத்தைப் பாதுகாக்கவும்", "கனமான மரச்சாமான்கள், நீர் சூடாக்கி மற்றும் உபகரணங்களைச் சுவரில் உறுதியாகப் பொருத்துங்கள். கனமான பொருட்களை கீழ் அலமாரிகளில் வையுங்கள்."],
    ["குடும்பத் திட்டம் அமைக்கவும்", "வெளியூரிலுள்ள தொடர்பாளர் மற்றும் இரண்டு சந்திப்பு இடங்களைத் தேர்ந்தெடுங்கள். குனிந்து, மூடி, பிடித்துக்கொள்வதைப் பயிற்சி செய்யுங்கள்."],
    ["அவசரப் பெட்டி தயார் செய்யவும்", "குறைந்தது 3 நாட்களுக்கான நீர், உணவு, முதலுதவி, மருந்துகள், மின்விளக்கு, வானொலி மற்றும் முக்கிய ஆவணங்களைச் சேமிக்கவும்."],
    ["பயன்பாட்டு இணைப்புகளைத் துண்டிப்பது அறியவும்", "எரிவாயு, நீர் மற்றும் மின்சாரத்தைப் பாதுகாப்பாக நிறுத்துவது எப்படி என அறியுங்கள். கசிவு ஏற்பட்டால் நீங்களே எரிவாயுவை மீண்டும் திறக்க வேண்டாம்."]
  ],
  during: [
    ["குனியுங்கள்", "நிலநடுக்கம் உங்களைத் தள்ளிவிடுவதற்கு முன் கைகள் மற்றும் முழங்கால்களில் கீழே இறங்குங்கள்."],
    ["மூடிப் பாதுகாக்கவும்", "உறுதியான மேசை அல்லது மேஜையின் கீழ் தலை மற்றும் கழுத்தைப் பாதுகாக்கவும். அருகில் மூடிடம் இல்லையெனில் உட்புறச் சுவரருகே குனியுங்கள்."],
    ["பிடித்துக்கொள்ளுங்கள்", "உங்கள் பாதுகாப்பிடத்தைப் பிடித்துக் கொண்டு அதனுடன் நகருங்கள். அதிர்வு நிற்கும் வரை உள்ளேயே இருந்து தலை மற்றும் கழுத்தைப் பாதுகாக்கவும்."],
    ["வெளியில் அல்லது வாகனத்தில் இருந்தால்", "கட்டிடங்கள் மற்றும் மின்கம்பங்களிலிருந்து விலகிய திறந்த இடத்திற்குச் செல்லுங்கள். ஓட்டும்போது பாதுகாப்பாக நிறுத்தி வாகனத்திலேயே இருங்கள்."]
  ],
  after: [
    ["காயங்களைச் சரிபார்க்கவும்", "பயிற்சி பெற்றிருந்தால் முதலுதவி அளிக்கவும். பின்அதிர்வுகள் வரலாம்; மீண்டும் அதிர்ந்தால் குனிந்து, மூடி, பிடித்துக்கொள்ளுங்கள்."],
    ["சுற்றுப்புறத்தைச் சரிபார்க்கவும்", "சேதமடைந்த கட்டிடங்களிலிருந்து கவனமாக வெளியேறுங்கள். சேதமான கட்டிடத்திற்குள் செல்லாதீர்கள்; விழுந்த மின்கம்பிகளைத் தொடாதீர்கள்."],
    ["பயன்பாட்டு இணைப்புகளைப் பாதுகாப்பாகச் சரிபார்க்கவும்", "எரிவாயு வாசனை அல்லது சேதமான கம்பிகள் இருந்தால் வெளியேறி பாதுகாப்பான இடத்திலிருந்து தெரிவிக்கவும். தொலைபேசி வலைப்பின்னல் நெரிசலாக இருந்தால் குறுஞ்செய்தி அனுப்புங்கள்."],
    ["நம்பகமான தகவல்களைப் பின்பற்றுங்கள்", "உள்ளூர் அவசர மேலாண்மை மற்றும் அதிகாரப்பூர்வ எச்சரிக்கைகளைக் கேளுங்கள். சேவைகள் மீளும் வரை நீர் மற்றும் பொருட்களைச் சிக்கனமாகப் பயன்படுத்துங்கள்."]
  ]
};
const quizQuestions = [
  { question: "The shaking starts while you are inside. What should you do?", options: ["Run outside immediately", "Drop, Cover, and Hold On", "Stand in a doorway"], answer: 1 },
  { question: "Where should a household emergency kit be prepared for?", options: ["One day", "At least three days", "One hour"], answer: 1 },
  { question: "What should you do if you smell gas after an earthquake?", options: ["Turn on a light to check", "Leave the area and report it from a safe place", "Use a match to see"], answer: 1 },
  { question: "If you are driving when shaking begins, you should:", options: ["Stop under an overpass", "Pull over safely away from hazards and stay in the vehicle", "Speed up"], answer: 1 },
  { question: "After the main shaking stops, what should you expect?", options: ["Aftershocks may happen", "No more shaking is possible", "Buildings are automatically safe"], answer: 0 }
];
const quizQuestionsTa = [
  { question: "நீங்கள் கட்டிடத்திற்குள் இருக்கும்போது அதிர்வு தொடங்குகிறது. என்ன செய்ய வேண்டும்?", options: ["உடனே வெளியே ஓடுங்கள்", "குனிந்து, மூடி, பிடித்துக்கொள்ளுங்கள்", "கதவு நிலைச்சட்டத்தில் நில்லுங்கள்"], answer: 1 },
  { question: "குடும்ப அவசரப் பெட்டியில் எத்தனை நாட்களுக்கான பொருட்கள் இருக்க வேண்டும்?", options: ["ஒரு நாள்", "குறைந்தது மூன்று நாட்கள்", "ஒரு மணி நேரம்"], answer: 1 },
  { question: "நிலநடுக்கத்திற்குப் பின் எரிவாயு வாசனை வந்தால் என்ன செய்வீர்கள்?", options: ["விளக்கை ஏற்றி பார்க்கவும்", "வெளியேறி பாதுகாப்பான இடத்திலிருந்து தெரிவிக்கவும்", "தீக்குச்சி கொண்டு பார்க்கவும்"], answer: 1 },
  { question: "வாகனம் ஓட்டும்போது நிலநடுக்கம் ஏற்பட்டால்:", options: ["மேம்பாலத்தின் கீழ் நிறுத்துங்கள்", "ஆபத்துகளிலிருந்து விலகி பாதுகாப்பாக நிறுத்தி வாகனத்திலேயே இருங்கள்", "வேகத்தை அதிகரிக்கவும்"], answer: 1 },
  { question: "முக்கிய அதிர்வு நின்ற பின் எதை எதிர்பார்க்க வேண்டும்?", options: ["பின்அதிர்வுகள் ஏற்படலாம்", "மீண்டும் அதிர்வு ஏற்படாது", "கட்டிடங்கள் தானாகவே பாதுகாப்பானவை"], answer: 0 }
];
const learning = [
  ["⌁", "EARTHQUAKE BASICS", "How earthquakes happen", "Learn how tectonic plates, faults and seismic waves shape earthquake activity.", "basics"],
  ["◉", "BE PREPARED", "Make your home safer", "Simple actions to secure furniture, identify hazards and prepare household supplies.", "home"],
  ["♡", "COMMUNITY", "Check on your neighbors", "Ways to communicate, coordinate and support your community after an event.", "community"],
  ["⌖", "AFTER AN EVENT", "Aftershocks & recovery", "Understand aftershocks, damaged buildings and reliable recovery information.", "recovery"],
  ["▣", "SUPPLIES", "Build an emergency kit", "Choose supplies that meet your household's needs, including medicines and pets.", "kit"],
  ["↗", "OFFICIAL GUIDANCE", "ShakeOut resources", "Practice earthquake safety and explore preparedness resources from trusted agencies.", "shakeout"]
];
const learningTa = [
  ["⌁", "நிலநடுக்க அடிப்படைகள்", "நிலநடுக்கங்கள் எவ்வாறு ஏற்படுகின்றன", "புவித்தட்டுகள், பிளவுகள் மற்றும் நில அதிர்வு அலைகள் பற்றி அறியுங்கள்.", "basics"],
  ["◉", "தயார்நிலை", "வீட்டை பாதுகாப்பாக்குதல்", "மரச்சாமான்களை உறுதிப்படுத்தவும், அபாயங்களை கண்டறியவும், பொருட்களைத் தயார் செய்யவும்.", "home"],
  ["♡", "சமூகம்", "அண்டை வீட்டாருக்கு உதவுங்கள்", "நிகழ்வுக்குப் பிறகு தகவல் தொடர்பு மற்றும் சமூக ஆதரவை ஒருங்கிணைக்கவும்.", "community"],
  ["⌖", "நிகழ்வுக்குப் பின்", "பின்அதிர்வுகள் மற்றும் மீட்பு", "பின்அதிர்வுகள், சேதமடைந்த கட்டிடங்கள் மற்றும் நம்பகமான தகவல்களைப் புரிந்துகொள்ளுங்கள்.", "recovery"],
  ["▣", "பொருட்கள்", "அவசரப் பெட்டி தயார் செய்தல்", "மருந்துகள் மற்றும் செல்லப்பிராணிகள் உட்பட குடும்பத் தேவைக்கேற்ப பொருட்களைத் தேர்ந்தெடுங்கள்.", "kit"],
  ["↗", "அதிகாரப்பூர்வ வழிகாட்டுதல்", "ShakeOut வளங்கள்", "அங்கீகரிக்கப்பட்ட நிறுவனங்களின் வளங்களுடன் பாதுகாப்புப் பயிற்சி செய்யுங்கள்.", "shakeout"]
];
const articleBodies = {
  basics: "Earthquakes occur when built-up stress is released as rocks move along faults. Seismologists describe an earthquake's size using magnitude. The USGS feed reports reviewed event information and may update as more data becomes available.",
  home: "Anchor bookcases and water heaters to wall studs, secure televisions and heavy objects, and move breakables to lower shelves. Identify safe cover spots in every room and practice Drop, Cover, and Hold On.",
  community: "Agree on an out-of-area contact and meeting places. Check whether neighbors may need assistance, but do not enter damaged buildings or approach downed power lines. Follow local emergency management instructions.",
  recovery: "Aftershocks can occur minutes, days or longer after an earthquake. Leave damaged structures, watch for hazards, and use official local information. A building that looks intact may still be unsafe.",
  kit: "Store water, non-perishable food, first aid, personal medicines, flashlight, radio, batteries, phone power, copies of key documents and sanitation supplies. Tailor the kit for children, older adults, pets and local climate.",
  shakeout: "Join an earthquake drill with your household, school or workplace. The recommended protective action is Drop, Cover, and Hold On. Use guidance from local emergency management and established earthquake safety organizations."
};
const articleBodiesTa = {
  basics: "பாறைகள் பிளவுகளின் வழியாக நகரும்போது தேங்கிய அழுத்தம் வெளியேறுவதால் நிலநடுக்கங்கள் ஏற்படுகின்றன. நிலநடுக்கத்தின் அளவை அறிவியலாளர்கள் magnitude எனக் குறிப்பிடுகின்றனர். புதிய தகவல்கள் கிடைக்கும்போது USGS தரவு புதுப்பிக்கப்படலாம்.",
  home: "புத்தக அலமாரிகள் மற்றும் நீர் சூடாக்கிகளைச் சுவரில் உறுதியாகப் பொருத்துங்கள். தொலைக்காட்சி மற்றும் கனமான பொருட்களைப் பாதுகாக்கவும். உடையக்கூடியவற்றைக் கீழ் அலமாரிகளில் வைக்கவும். ஒவ்வொரு அறையிலும் பாதுகாப்பான இடத்தை அடையாளம் கண்டு பயிற்சி செய்யுங்கள்.",
  community: "வெளியூரிலுள்ள தொடர்பாளர் மற்றும் சந்திப்பு இடங்களைத் தீர்மானியுங்கள். உதவி தேவைப்படும் அண்டை வீட்டாரை விசாரியுங்கள்; சேதமான கட்டிடத்திற்குள் செல்லாதீர்கள். உள்ளூர் அவசர மேலாண்மை அறிவுறுத்தல்களைப் பின்பற்றுங்கள்.",
  recovery: "நிலநடுக்கத்திற்குப் பின் நிமிடங்கள், நாட்கள் அல்லது அதற்கு மேலும் பின்அதிர்வுகள் ஏற்படலாம். சேதமான கட்டிடங்களை விட்டு வெளியேறி ஆபத்துகளைத் தவிர்த்து அதிகாரப்பூர்வ தகவல்களைப் பின்பற்றுங்கள்.",
  kit: "நீர், கெடாத உணவு, முதலுதவி, மருந்துகள், மின்விளக்கு, வானொலி, மின்கலங்கள், கைப்பேசி மின்சாரம், முக்கிய ஆவண நகல்கள் மற்றும் சுகாதாரப் பொருட்களைச் சேமிக்கவும். குழந்தைகள், முதியவர்கள் மற்றும் செல்லப்பிராணிகளுக்கேற்ப மாற்றவும்.",
  shakeout: "குடும்பம், பள்ளி அல்லது பணியிடத்துடன் நிலநடுக்கப் பயிற்சியில் பங்கேற்கவும். பரிந்துரைக்கப்படும் பாதுகாப்பு நடவடிக்கை: குனிந்து, மூடி, பிடித்துக்கொள்ளுங்கள். உள்ளூர் அவசர மேலாண்மை மற்றும் நம்பகமான நிறுவனங்களின் வழிகாட்டுதலைப் பின்பற்றுங்கள்."
};

const state = {
  user: null, firebaseAuth: null, firebase: null, firestore: null, config: {}, page: "dashboard", language: localStorage.getItem("quakely:language") || "en",
  data: {}, quakes: [], range: "day", safetyTab: "before", quizIndex: 0, quizScore: 0, quizAnswer: null,
  maps: [], toastTimer: null, feedInitialized: false, seenQuakes: new Set()
};
const emptyData = () => ({
  contacts: [], places: [], notifications: [], plan: { meeting: "", outOfArea: "", members: [] },
  kit: initialKit.map((item) => ({ ...item })), profile: { name: "", phone: "", language: "en" }
});
const dataKey = () => `quakely:data:${state.user.uid}`;
const persist = () => {
  localStorage.setItem(dataKey(), JSON.stringify(state.data));
  if (state.firestore && state.user?.firebaseAuth) {
    state.firestore.collection("userData").doc(state.user.uid).set(state.data, { merge: true })
      .catch((error) => showToast(`Cloud sync failed: ${error.message}`, true));
  }
};
const loadData = () => {
  try { state.data = { ...emptyData(), ...JSON.parse(localStorage.getItem(dataKey()) || "{}") }; }
  catch { state.data = emptyData(); }
  state.data.plan = { ...emptyData().plan, ...(state.data.plan || {}) };
  state.data.profile = { ...emptyData().profile, ...(state.data.profile || {}) };
  if (!Array.isArray(state.data.kit) || !state.data.kit.length) state.data.kit = emptyData().kit;
  if (!Array.isArray(state.data.contacts)) state.data.contacts = [];
  if (!Array.isArray(state.data.places)) state.data.places = [];
  if (!Array.isArray(state.data.notifications)) state.data.notifications = [];
};
function showToast(message, error = false) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.toggle("error", error); toast.classList.add("show");
  clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
function setLanguage(language) {
  state.language = language === "ta" ? "ta" : "en";
  localStorage.setItem("quakely:language", state.language);
  if (state.data.profile) { state.data.profile.language = state.language; persist(); }
  document.documentElement.lang = state.language;
  $("#language-select").value = state.language;
  $$("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
  if (!$("#app-shell").classList.contains("hidden")) render();
}
function localUsers() {
  try { return JSON.parse(localStorage.getItem("quakely:users") || "[]"); } catch { return []; }
}
async function digest(value) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function signedIn(user) {
  state.user = user;
  if (user.name) state.data = emptyData(), state.data.profile.name = user.name;
  loadData();
  try { state.seenQuakes = new Set(JSON.parse(localStorage.getItem(`quakely:seen:${user.uid}`) || "[]")); }
  catch { state.seenQuakes = new Set(); }
  state.feedInitialized = false;
  if (!state.data.profile.name && user.name) state.data.profile.name = user.name;
  state.language = state.data.profile.language || state.language;
  $("#auth-screen").classList.add("hidden"); $("#app-shell").classList.remove("hidden");
  $("#side-name").textContent = state.data.profile.name || user.name || user.email.split("@")[0];
  $("#side-email").textContent = user.email; $("#side-avatar").textContent = ($("#side-name").textContent[0] || "Q").toUpperCase();
  $("#top-avatar").textContent = $("#side-avatar").textContent;
  $("#admin-link").classList.toggle("hidden", !user.isAdmin);
  setLanguage(state.language);
  render(); loadEarthquakes();
  if (state.firestore && user.firebaseAuth) {
    state.firestore.collection("userData").doc(user.uid).get().then((snapshot) => {
      if (snapshot.exists) {
        state.data = { ...emptyData(), ...snapshot.data() };
        state.data.profile = { ...emptyData().profile, ...(state.data.profile || {}) };
        state.data.plan = { ...emptyData().plan, ...(state.data.plan || {}) };
        if (!Array.isArray(state.data.contacts)) state.data.contacts = [];
        if (!Array.isArray(state.data.places)) state.data.places = [];
        if (!Array.isArray(state.data.notifications)) state.data.notifications = [];
        if (!Array.isArray(state.data.kit)) state.data.kit = emptyData().kit;
        persist();
      } else {
        persist();
      }
      render();
    }).catch((error) => showToast(`Could not load cloud data: ${error.message}`, true));
  }
  if (!window.__quakelyRefresh) window.__quakelyRefresh = setInterval(loadEarthquakes, 60000);
}
function signOut() {
  if (state.firebaseAuth) state.firebaseAuth.signOut().catch((error) => showToast(error.message, true));
  localStorage.removeItem("quakely:session"); state.user = null; state.firebaseAuth = null;
  $("#app-shell").classList.add("hidden"); $("#auth-screen").classList.remove("hidden");
}
function isNativeApp() {
  return window.Capacitor?.isNativePlatform?.() === true
    || window.location.protocol === "capacitor:"
    || (window.location.protocol === "https:" && window.location.hostname === "localhost" && !window.location.port);
}
async function initAuth() {
  try {
    const response = await fetch(isNativeApp() ? "/native-config.json" : "/api/config");
    if (response.ok) state.config = await response.json();
  } catch { /* Offline mode uses local accounts. */ }
  const f = state.config.firebase || {};
  const configured = f.apiKey && f.authDomain && f.projectId && f.appId;
  if (configured) {
    try {
      await Promise.all([
        loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"),
        loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"),
        loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js")
      ]);
      state.firebase = window.firebase;
      state.firebase.initializeApp(f);
      state.firebaseAuth = state.firebase.auth();
      state.firestore = state.firebase.firestore();
      state.firebaseAuth.onAuthStateChanged(async (firebaseUser) => {
        if (!firebaseUser) return;
        const token = await firebaseUser.getIdTokenResult();
        signedIn({ uid: firebaseUser.uid, email: firebaseUser.email || "", name: firebaseUser.displayName || "", isAdmin: token.claims.admin === true, firebaseAuth: true });
      });
    } catch (error) { $("#auth-error").textContent = `Firebase could not initialize: ${error.message}`; }
  } else {
    try {
      const session = JSON.parse(localStorage.getItem("quakely:session") || "null");
      if (session?.uid && session?.email) signedIn(session);
    } catch { localStorage.removeItem("quakely:session"); }
  }
}
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script"); script.src = src; script.onload = resolve; script.onerror = () => reject(new Error("Could not load Firebase SDK"));
    document.head.append(script);
  });
}
async function handleAuth(event) {
  event.preventDefault();
  const email = $("#auth-email").value.trim().toLowerCase(), password = $("#auth-password").value;
  const mode = $(".auth-tab.active").dataset.mode, errorNode = $("#auth-error"), submit = $("#auth-submit");
  errorNode.textContent = ""; submit.disabled = true; submit.textContent = t("saving");
  try {
    let user;
    if (state.firebaseAuth) {
      if (mode === "register") {
        const name = $("#auth-name").value.trim();
        const credential = await state.firebaseAuth.createUserWithEmailAndPassword(email, password);
        await credential.user.updateProfile({ displayName: name });
        user = { uid: credential.user.uid, email, name, isAdmin: false, firebaseAuth: true };
      } else {
        const credential = await state.firebaseAuth.signInWithEmailAndPassword(email, password);
        const token = await credential.user.getIdTokenResult();
        user = { uid: credential.user.uid, email, name: credential.user.displayName || "", isAdmin: token.claims.admin === true, firebaseAuth: true };
      }
    } else {
      const users = localUsers(), existing = users.find((entry) => entry.email === email);
      if (mode === "register") {
        if (!$("#auth-name").value.trim()) throw new Error("Please enter your name.");
        if (existing) throw new Error("An account with this email already exists.");
        user = { uid: crypto.randomUUID(), email, name: $("#auth-name").value.trim(), passwordHash: await digest(password) };
        localStorage.setItem("quakely:users", JSON.stringify([...users, user]));
      } else {
        if (!existing || existing.passwordHash !== await digest(password)) throw new Error("Email or password is incorrect.");
        user = { uid: existing.uid, email, name: existing.name, isAdmin: false };
      }
      const session = { uid: user.uid, email, name: user.name, isAdmin: false };
      localStorage.setItem("quakely:session", JSON.stringify(session)); user = session;
    }
    signedIn(user);
  } catch (error) { errorNode.textContent = friendlyAuthError(error); }
  finally { submit.disabled = false; submit.innerHTML = `${mode === "register" ? "Create account" : "Sign in"} <span>→</span>`; }
}
function friendlyAuthError(error) {
  const code = error.code || "";
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) return "Email or password is incorrect.";
  if (code.includes("email-already-in-use")) return "An account with this email already exists.";
  if (code.includes("weak-password")) return "Choose a stronger password with at least 6 characters.";
  if (code.includes("invalid-email")) return "Enter a valid email address.";
  if (code.includes("network-request-failed")) return "Network unavailable. Try again when you are online.";
  return error.message || "Sign in failed. Please try again.";
}
async function loadEarthquakes() {
  try {
    const endpoint = isNativeApp()
      ? `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_${encodeURIComponent(state.range)}.geojson`
      : `/api/earthquakes?range=${encodeURIComponent(state.range)}`;
    const response = await fetch(endpoint, { cache: "no-store" });
    if (!response.ok) throw new Error((await response.json()).error || t("alertUnavailable"));
    const geojson = await response.json();
    const updatedQuakes = (geojson.features || []).map((feature) => ({
      id: feature.id, mag: Number(feature.properties.mag) || 0, place: feature.properties.place || "Location unavailable",
      time: feature.properties.time, url: feature.properties.url, status: feature.properties.status,
      coordinates: feature.geometry?.coordinates || [0, 0]
    })).sort((a, b) => b.time - a.time);
    if (state.feedInitialized) {
      const newNotable = updatedQuakes.filter((quake) => quake.mag >= 5 && Date.now() - quake.time < 20 * 60 * 1000 && !state.seenQuakes.has(quake.id));
      for (const quake of newNotable) {
        state.data.notifications.unshift({
          id: crypto.randomUUID(), title: `Magnitude ${quake.mag.toFixed(1)} earthquake`,
          body: `${quake.place}. Follow official local guidance and check for updates.`, time: quake.time, read: false
        });
      }
      if (newNotable.length) persist();
    }
    state.quakes = updatedQuakes;
    updatedQuakes.forEach((quake) => state.seenQuakes.add(quake.id));
    if (state.seenQuakes.size > 1000) state.seenQuakes = new Set([...state.seenQuakes].slice(-800));
    localStorage.setItem(`quakely:seen:${state.user.uid}`, JSON.stringify([...state.seenQuakes]));
    state.feedInitialized = true;
    state.quakeError = "";
    $("#alert-count").textContent = state.quakes.length;
    render();
  } catch (error) {
    state.quakeError = error.message || t("alertUnavailable");
    render();
  }
}
const timeAgo = (timestamp) => {
  if (!timestamp) return "—";
  const diff = Math.max(0, Date.now() - timestamp);
  if (diff < 3600000) return `${Math.max(1, Math.round(diff / 60000))} min ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} hr ago`;
  return `${Math.floor(diff / 86400000)} d ago`;
};
const fmtTime = (timestamp) => timestamp ? new Date(timestamp).toLocaleString(state.language === "ta" ? "ta-IN" : "en-US", { dateStyle: "medium", timeStyle: "short" }) : "—";
const magClass = (mag) => mag >= 5 ? "high" : "";
function pageTitle(page) {
  const titles = { dashboard: "dashboard", alerts: "alerts", safety: "safety", sos: "sos", kit: "kit", plan: "family", contacts: "contactsTitle", locations: "places", learn: "learn", quiz: "quiz", notifications: "notificationsTitle", profile: "profile", admin: "admin" };
  return t(titles[page] || "dashboard");
}
function heading(title, description, actions = "") {
  return `<div class="page-heading"><div><p class="eyebrow">QUAKELY / ${escapeHTML(pageTitle(state.page).toUpperCase())}</p><h1>${escapeHTML(title)}</h1><p>${escapeHTML(description)}</p></div><div class="heading-actions">${actions}</div></div>`;
}
function stat(label, value, note, icon, good = false) {
  return `<div class="stat-card"><div class="stat-top"><span>${escapeHTML(label)}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${escapeHTML(String(value))}</div><div class="stat-sub ${good ? "good" : ""}">${escapeHTML(note)}</div></div>`;
}
function quakeRows(events, limit = 5) {
  if (state.quakeError && !events.length) return `<div class="empty-state">${escapeHTML(state.quakeError)}</div>`;
  if (!events.length) return `<div class="empty-state">${escapeHTML(t("noData"))}</div>`;
  return events.slice(0, limit).map((quake) => `<div class="quake-item"><div class="magnitude ${magClass(quake.mag)}">${quake.mag.toFixed(1)}</div><div class="quake-info"><b title="${escapeHTML(quake.place)}">${escapeHTML(quake.place)}</b><span>${t("depth")} ${Math.max(0, quake.coordinates[2]).toFixed(0)} km · ${escapeHTML(fmtTime(quake.time))}</span></div><span class="quake-time">${escapeHTML(timeAgo(quake.time))}</span></div>`).join("");
}
function panelHeader(title, subtitle, link = "") {
  return `<div class="panel-header"><div><h2>${escapeHTML(title)}</h2><p>${escapeHTML(subtitle)}</p></div>${link}</div>`;
}
function renderDashboard() {
  const todayCount = state.quakes.filter((quake) => Date.now() - quake.time < 86400000).length;
  const strongest = state.quakes.reduce((max, quake) => Math.max(max, quake.mag), 0);
  const ready = state.data.kit.filter((item) => item.checked).length;
  const percent = Math.round(ready / Math.max(state.data.kit.length, 1) * 100);
  return `${heading(`${t("overview")}${state.data.profile.name ? `, ${state.data.profile.name.split(" ")[0]}` : ""}`, t("welcome"), `<button class="button button-outline" data-action="refresh">${t("refresh")} ↻</button>`)}
    <div class="grid stats-grid">${stat(t("activeToday"), state.quakeError && !state.quakes.length ? "—" : todayCount, t("updatedLive"), "⌁", true)}${stat(t("nearest"), strongest ? strongest.toFixed(1) : "—", t("biggest"), "↗")}${stat(t("kitProgress"), `${percent}%`, `${ready} / ${state.data.kit.length} ${t("done")}`, "▣")}${stat(t("contactsSaved"), state.data.contacts.length, t("contactsTitle"), "♡")}</div>
    <div class="grid dashboard-grid"><div><section class="panel">${panelHeader(t("globalFeed"), t("latestEvents"), `<button class="text-link" data-page="alerts">${t("alerts")} →</button>`)}<div class="earthquake-map" id="dashboard-map"></div><div class="map-legend" style="margin-top:11px"><span><i class="legend-dot" style="background:#75ad7e"></i>M &lt; 3</span><span><i class="legend-dot" style="background:#d9a14b"></i>M 3–5</span><span><i class="legend-dot" style="background:#d66b55"></i>M 5+</span></div></section>
    <section class="panel">${panelHeader(t("recentActivity"), t("currentEvent"), `<button class="text-link" data-page="alerts">View all →</button>`)}<div class="quake-list">${state.quakeError && !state.quakes.length ? `<div class="empty-state">${escapeHTML(state.quakeError)}</div>` : quakeRows(state.quakes, 4)}</div></section></div>
    <div><section class="panel">${panelHeader(t("readiness"), t("readinessDesc"), `<div class="prep-meter" data-value="${percent}%" style="--progress:${percent}"></div>`)}<div class="check-progress"><div><b>${percent}%</b></div><div>${ready} of ${state.data.kit.length} kit items ready</div></div><div class="list-progress" style="margin:12px 0 15px"><span style="width:${percent}%"></span></div><div class="task-list">${state.data.kit.slice(0, 5).map((item) => `<label class="task-row"><input type="checkbox" data-action="toggle-kit" data-id="${escapeHTML(item.id)}" ${item.checked ? "checked" : ""}>${escapeHTML(item.name)}</label>`).join("")}</div><button class="text-link" style="padding:14px 0 0" data-page="kit">Manage emergency kit →</button></section>
    <section class="panel">${panelHeader(t("quickActions"), "")}<div class="feature-card"><span class="feature-icon">✳</span><div class="feature-copy"><b>${t("emergencySOS")}</b><span>Quickly call or share your location</span></div><button data-page="sos">→</button></div><div class="feature-card"><span class="feature-icon">♡</span><div class="feature-copy"><b>${t("familyPlan")}</b><span>Prepare a plan with your family</span></div><button data-page="plan">→</button></div><div class="feature-card"><span class="feature-icon">⌖</span><div class="feature-copy"><b>${t("safePlaces")}</b><span>Save community meeting points</span></div><button data-page="locations">→</button></div></section>
    <section class="panel">${panelHeader(t("offlineReady"), t("offlineText"))}<p style="font-size:10px;color:#87938a;line-height:1.6;margin:0">Your safety instructions and preparedness checklist are available even when you are offline.</p><button class="button button-secondary" style="margin-top:12px;font-size:10px" data-page="safety">${t("guide")} →</button></section></div></div>`;
}
function renderSafety() {
  const steps = (state.language === "ta" ? guideContentTa : guideContent)[state.safetyTab];
  const dropCoverHold = state.language === "ta"
    ? [["குனியுங்கள்", "கைகள் மற்றும் முழங்கால்களில் கீழே இறங்குங்கள்."], ["மூடிப் பாதுகாக்கவும்", "உறுதியான மேசையின் கீழ் தலை மற்றும் கழுத்தைப் பாதுகாக்கவும்."], ["பிடித்துக்கொள்ளுங்கள்", "அதிர்வு நிற்கும் வரை உங்கள் பாதுகாப்பிடத்தைப் பிடித்துக்கொள்ளுங்கள்."]]
    : [["DROP", "Get down on your hands and knees."], ["COVER", "Protect your head and neck beneath sturdy furniture."], ["HOLD ON", "Hold your shelter until the shaking stops."]];
  return `${heading(t("safety"), t("safetyDesc"), `<button class="button button-outline" data-action="print">${t("guide")} ⤓</button>`)}
    <div class="two-column"><section class="content-card"><div class="tab-row">${["before", "during", "after"].map((tab) => `<button class="small-tab ${state.safetyTab === tab ? "active" : ""}" data-safety-tab="${tab}">${t(tab)}</button>`).join("")}</div>
    <div class="steps-list">${steps.map((step, index) => `<article class="guide-step"><span class="step-number">${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHTML(step[0])}</h3><p>${escapeHTML(step[1])}</p></div></article>`).join("")}</div></section>
    <aside><section class="content-card"><h2>${state.language === "ta" ? "நிலநடுக்கத்தின் போது" : "During an earthquake"}</h2><p>${state.language === "ta" ? "இந்த மூன்று படிகளையும் குடும்பத்துடன் பயிற்சி செய்யுங்கள்." : "Remember three steps. Practice them with your household and workplace."}</p><div class="steps-list">${dropCoverHold.map((item, index) => `<article class="guide-step"><span class="step-number">${index + 1}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div></article>`).join("")}</div></section><div class="warning-box">⚠ &nbsp; ${t("safeNote")}</div></aside></div>`;
}
function renderAlerts() {
  const ranges = ["hour", "day", "week", "month"];
  return `${heading(t("alerts"), t("alertsDesc"), `<button class="button button-outline" data-action="refresh">${t("refresh")} ↻</button>`)}
    <section class="content-card"><div class="alert-toolbar"><div class="filter-row">${ranges.map((range) => `<button class="filter-button ${state.range === range ? "active" : ""}" data-range="${range}">${range === "hour" ? "Past hour" : range === "day" ? t("today") : range === "week" ? t("lastWeek") : t("lastMonth")}</button>`).join("")}</div><span class="panel-badge">${state.quakeError ? "● Offline" : "● USGS LIVE"}</span></div>
    ${state.quakeError ? `<div class="warning-box" style="margin-bottom:13px">${escapeHTML(state.quakeError)}</div>` : ""}
    <div class="two-column"><div><div class="map-large" id="alerts-map"></div><div class="map-legend" style="margin-top:11px"><span><i class="legend-dot" style="background:#75ad7e"></i>M &lt; 3</span><span><i class="legend-dot" style="background:#d9a14b"></i>M 3–5</span><span><i class="legend-dot" style="background:#d66b55"></i>M 5+</span></div></div><div><h2 style="font:700 13px Manrope;margin:0 0 11px">${t("events")} <span style="color:#96a198;font-size:10px">(${state.quakes.length})</span></h2><div class="quake-list">${state.quakes.length ? quakeRows(state.quakes, 20) : `<div class="empty-state">${escapeHTML(state.quakeError || t("loading"))}</div>`}</div></div></div></section>`;
}
function renderSOS() {
  const contacts = state.data.contacts;
  return `${heading(t("sos"), t("sosDesc"))}<section class="sos-banner"><div><h2>${t("sosTitle")}</h2><p>${t("sosText")}</p></div><button class="sos-button" data-action="sos">SOS<br>HELP</button></section>
    <div class="two-column"><section class="content-card"><h2>${t("emergencyNumber")}</h2><p>India's emergency response support system</p><div class="emergency-number">112</div><a class="button button-primary" href="tel:112" style="display:inline-flex;align-items:center;text-decoration:none">☎ &nbsp; ${t("call")} 112</a></section>
    <section class="content-card"><h2>${t("contactsTitle")}</h2><p>Your trusted emergency contacts are available below.</p>${contacts.length ? contacts.map((contact) => `<div class="list-row"><div class="list-row-main"><div class="avatar">${escapeHTML((contact.name || "?")[0].toUpperCase())}</div><div><h3>${escapeHTML(contact.name)}</h3><p>${escapeHTML(contact.relationship || "Contact")}</p></div></div><a class="button button-secondary" href="tel:${escapeHTML(contact.phone)}">${t("call")}</a></div>`).join("") : `<div class="empty-state">${t("noContacts")}</div>`}<button class="text-link" style="margin-top:10px" data-page="contacts">${t("addContact")} →</button></section></div>`;
}
function renderKit() {
  const checked = state.data.kit.filter((item) => item.checked).length, percent = Math.round(checked / Math.max(state.data.kit.length, 1) * 100);
  return `${heading(t("kit"), t("kitDesc"), `<button class="button button-outline" data-action="clear-kit">${t("clear")}</button>`)}<div class="two-column"><section class="content-card">${panelHeader(t("readiness"), `${checked} / ${state.data.kit.length} items ready`, `<div class="prep-meter" data-value="${percent}%" style="--progress:${percent}"></div>`)}<div class="list-progress" style="margin-bottom:18px"><span style="width:${percent}%"></span></div>${state.data.kit.map((item) => `<div class="list-row"><label class="list-row-main" style="cursor:pointer"><input type="checkbox" data-action="toggle-kit" data-id="${escapeHTML(item.id)}" ${item.checked ? "checked" : ""} style="accent-color:var(--green)"><div><h3 style="${item.checked ? "text-decoration:line-through;color:#99a49b" : ""}">${escapeHTML(item.name)}</h3><p>${item.checked ? t("done") : "Add to your household kit"}</p></div></label><button class="icon-action" data-action="remove-kit" data-id="${escapeHTML(item.id)}" aria-label="${t("remove")}">×</button></div>`).join("")}<form class="form-inline" id="kit-form"><input name="name" required maxlength="80" placeholder="${t("itemName")}"><button class="button button-primary">${t("addItem")}</button></form></section><aside><section class="content-card"><h2>Kit essentials</h2><p>Plan for at least three days. Adapt supplies to household needs, local conditions and official guidance.</p><div class="warning-box">Include medicines, infant supplies, pet food, mobility aids and copies of key documents relevant to your household.</div></section></aside></div>`;
}
function renderPlan() {
  const plan = state.data.plan, members = plan.members || [];
  return `${heading(t("family"), t("familyDesc"), `<button class="button button-primary" form="plan-form" type="submit">${t("save")}</button>`)}<div class="two-column"><section class="content-card"><form id="plan-form"><label class="field">${t("locationName")} — ${t("before")} earthquake<input name="meeting" value="${escapeHTML(plan.meeting)}" placeholder="A nearby open area everyone knows"></label><label class="field">${t("locationName")} — if separated<input name="outOfArea" value="${escapeHTML(plan.outOfArea)}" placeholder="Trusted out-of-area contact or meeting point"></label><label class="field">Family members / important needs<textarea name="members" rows="4" placeholder="Names, medications, accessibility needs…">${escapeHTML(members.join("\n"))}</textarea></label><button class="button button-primary">${t("save")} ${t("familyPlan")}</button></form></section><aside><section class="content-card"><h2>Plan together</h2><p>Choose an indoor and outdoor meeting point. Pick an out-of-area contact everyone can reach if local networks are disrupted. Practice your plan and update it when your household changes.</p><div class="warning-box">${t("safeNote")}</div></section><section class="content-card"><h2>Useful quick access</h2><button class="button button-secondary" data-page="contacts">${t("contactsTitle")} →</button></section></aside></div>`;
}
function renderContacts() {
  const contacts = state.data.contacts;
  return `${heading(t("contactsTitle"), t("contactsDesc"), `<button class="button button-primary" data-action="add-contact">+ ${t("addContact")}</button>`)}<section class="content-card">${contacts.length ? contacts.map((contact) => `<div class="list-row"><div class="list-row-main"><div class="avatar">${escapeHTML((contact.name || "?")[0].toUpperCase())}</div><div><h3>${escapeHTML(contact.name)}</h3><p>${escapeHTML(contact.relationship || "Contact")} · ${escapeHTML(contact.phone)}</p></div></div><div class="list-actions"><a class="icon-action" href="tel:${escapeHTML(contact.phone)}" aria-label="${t("call")}">☎</a><button class="icon-action" data-action="remove-contact" data-id="${escapeHTML(contact.id)}" aria-label="${t("remove")}">×</button></div></div>`).join("") : `<div class="empty-state">${t("noContacts")}</div>`}</section><div class="warning-box">Only add people who have agreed to be an emergency contact. Keep a paper copy of important numbers in your kit.</div>`;
}
function renderLocations() {
  const places = state.data.places;
  return `${heading(t("places"), t("placesDesc"), `<button class="button button-primary" data-action="add-place">+ ${t("addPlace")}</button>`)}<div class="warning-box" style="margin-bottom:14px">${t("safeNote")}</div><section class="content-card">${places.length ? places.map((place) => `<div class="place-card"><span class="place-pin">⌖</span><div style="flex:1"><h3>${escapeHTML(place.name)}</h3><p>${escapeHTML(place.address || "No notes")}</p><span class="verified">✓ Saved by you · confirm locally</span></div><div class="list-actions"><button class="icon-action" data-action="open-place" data-address="${escapeHTML(place.address || place.name)}" aria-label="${t("openMap")}">↗</button><button class="icon-action" data-action="remove-place" data-id="${escapeHTML(place.id)}" aria-label="${t("remove")}">×</button></div></div>`).join("") : `<div class="empty-state">${t("noPlaces")}</div>`}<button class="button button-secondary" data-action="nearby">${t("searchNearby")} ↗</button></section><section class="content-card"><h2>Choosing a meeting point</h2><p>Identify open areas away from buildings, bridges, trees and power lines. Verify that locations are accessible and follow instructions from local authorities after an earthquake.</p></section>`;
}
function renderLearning() {
  const cards = state.language === "ta" ? learningTa : learning;
  const magnitudes = state.language === "ta" ? [
    ["< 2.0", "மிகச் சிறியது", "பொதுவாக உணரப்படாது; கருவிகளால் பதிவு செய்யப்படும்."], ["2.0–3.9", "சிறியது", "அருகில் உணரப்படலாம்; சேதம் அரிது."],
    ["4.0–4.9", "இலேசானது", "உணரக்கூடிய அதிர்வு; குறைந்த சேதம் ஏற்படலாம்."], ["5.0–5.9", "மிதமானது", "பாதிக்கப்படக்கூடிய கட்டிடங்களில் சேதம் ஏற்படலாம்."],
    ["6.0–6.9", "வலிமையானது", "நிகழ்வுக்கு அருகில் குறிப்பிடத்தக்க சேதம் ஏற்படலாம்."], ["7.0–7.9", "பெரியது", "பரந்த பகுதியில் கடுமையான சேதம் சாத்தியம்."],
    ["8.0+", "மிகப் பெரியது", "மிகப்பெரிய நிகழ்வு; அதிகாரப்பூர்வ அறிவுறுத்தல்களைப் பின்பற்றுங்கள்."]
  ] : [
    ["< 2.0", "Micro", "Usually not felt; recorded by instruments."], ["2.0–3.9", "Minor", "Often felt nearby; damage is uncommon."],
    ["4.0–4.9", "Light", "Noticeable shaking; limited damage may occur."], ["5.0–5.9", "Moderate", "Damage possible, especially in vulnerable buildings."],
    ["6.0–6.9", "Strong", "Potential for significant damage near the event."], ["7.0–7.9", "Major", "Serious damage possible over a wide area."],
    ["8.0+", "Great", "Very large event; follow official instructions."]
  ];
  const magnitudeDescription = state.language === "ta"
    ? "நிலநடுக்கத்தின் அளவு அதன் வலிமையை விவரிக்கிறது; உள்ளூர் அதிர்வு மற்றும் பாதிப்புகள் தூரம், ஆழம், நில அமைப்பு மற்றும் கட்டிட வடிவமைப்பைப் பொறுத்து மாறும்."
    : "Magnitude describes the earthquake's size; local shaking and impacts vary with distance, depth, ground conditions and building design.";
  const sourceNotice = state.language === "ta"
    ? "உள்ளூர் அவசர மேலாண்மை அலுவலகம் மற்றும் அங்கீகரிக்கப்பட்ட அறிவியல் நிறுவனங்களின் தகவல்களைப் பயன்படுத்துங்கள்."
    : "Use information from your local emergency management office and recognized scientific agencies.";
  return `${heading(t("learn"), t("learnDesc"))}<section class="content-card"><h2>${t("magnitudeGuide")}</h2><p>${magnitudeDescription}</p><div class="magnitude-guide">${magnitudes.map((item) => `<div class="mag-card"><b>${item[0]}</b><strong>${item[1]}</strong><p>${item[2]}</p></div>`).join("")}</div></section><div class="grid learning-grid">${cards.map((article) => `<article class="learn-card"><div class="learn-card-art">${article[0]}</div><div class="learn-card-body"><p class="eyebrow">${article[1]}</p><h3>${article[2]}</h3><p>${article[3]}</p><button data-action="article" data-article="${article[4]}">${t("guide")} →</button></div></article>`).join("")}</div><div class="warning-box" style="margin-top:14px">${sourceNotice} ${t("officialFeed")}.</div>`;
}
function renderQuiz() {
  const questions = state.language === "ta" ? quizQuestionsTa : quizQuestions;
  const question = questions[state.quizIndex];
  if (!question) return `${heading(t("quiz"), t("quizDesc"))}<section class="content-card"><div class="profile-big">${state.quizScore}/${questions.length}</div><h2 style="margin-top:14px">${t("score")}: ${state.quizScore} / ${questions.length}</h2><p>${state.language === "ta" ? "குடும்பத்துடன் தொடர்ந்து பயிற்சி செய்யுங்கள். தவறிய தலைப்புகளை பாதுகாப்பு வழிகாட்டியில் மீண்டும் படியுங்கள்." : "Keep practicing with your household. Review the safety guide for any topic you missed."}</p><button class="button button-primary" data-action="quiz-restart">${t("retake")}</button><button class="button button-secondary" data-page="safety" style="margin-left:7px">${t("safetyGuide")}</button></section>`;
  return `${heading(t("quiz"), t("quizDesc"))}<section class="content-card" style="max-width:740px"><p class="eyebrow">${state.language === "ta" ? "கேள்வி" : "QUESTION"} ${state.quizIndex + 1} / ${questions.length}</p><h2 style="margin:0 0 15px">${question.question}</h2>${question.options.map((option, index) => {
    let className = "quiz-option";
    if (state.quizAnswer !== null && index === question.answer) className += " correct";
    else if (state.quizAnswer === index) className += " wrong";
    return `<button class="${className}" data-action="answer" data-answer="${index}" ${state.quizAnswer !== null ? "disabled" : ""}>${String.fromCharCode(65 + index)}. &nbsp; ${option}</button>`;
  }).join("")}${state.quizAnswer !== null ? `<div class="quiz-feedback">${state.quizAnswer === question.answer ? t("quizCorrect") : t("quizWrong")}</div><button class="button button-primary" data-action="quiz-next">${state.quizIndex === questions.length - 1 ? t("finishQuiz") : t("next")} →</button>` : ""}</section>`;
}
function renderNotifications() {
  const notifications = state.data.notifications;
  return `${heading(t("notificationsTitle"), t("notificationsDesc"), `<button class="button button-outline" data-action="mark-read">${t("done")}</button>`)}<section class="content-card">${notifications.length ? notifications.map((note) => `<div class="notification-item"><span class="status-dot"></span><div style="flex:1"><div style="display:flex;justify-content:space-between;gap:8px"><h3>${escapeHTML(note.title)}</h3><time>${escapeHTML(fmtTime(note.time))}</time></div><p>${escapeHTML(note.body)}</p></div><button class="icon-action" data-action="remove-notification" data-id="${escapeHTML(note.id)}" aria-label="${t("remove")}">×</button></div>`).join("") : `<div class="empty-state">${t("noNotifications")}</div>`}</section>`;
}
function renderProfile() {
  const profile = state.data.profile;
  return `${heading(t("profile"), t("profileDesc"))}<div class="two-column"><section class="content-card"><div class="profile-header"><span class="profile-big">${escapeHTML((profile.name || state.user.name || "Q")[0].toUpperCase())}</span><div><h2>${escapeHTML(profile.name || state.user.name || "QUAKELY user")}${state.user.isAdmin ? `<span class="admin-tag">ADMIN</span>` : ""}</h2><p>${escapeHTML(state.user.email)}</p></div></div><form id="profile-form"><label class="field">${t("fullName")}<input name="name" value="${escapeHTML(profile.name || state.user.name)}" required maxlength="80"></label><label class="field">${t("phone")}<input name="phone" type="tel" value="${escapeHTML(profile.phone || "")}" maxlength="30"></label><label class="field">${t("language")}<select name="language"><option value="en" ${state.language === "en" ? "selected" : ""}>English</option><option value="ta" ${state.language === "ta" ? "selected" : ""}>தமிழ்</option></select></label><button class="button button-primary">${t("save")}</button></form><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><button class="button button-danger" data-action="signout">${t("signOut")}</button></section><aside><section class="content-card"><h2>Privacy & offline use</h2><p>In local-account mode, your profile, checklist, contacts, plan and notification data are stored in this browser on this device. They are not synced to Firebase or another database.</p><p>With Firebase configured, Firebase Authentication manages sign-in; app profile data remains in this browser in this version. Never store sensitive medical or identity data here.</p><div class="warning-box">${t("safeNote")}</div></section></aside></div>`;
}
function renderAdmin() {
  if (!state.user.isAdmin) return `${heading(t("admin"), t("adminStatus"))}<section class="content-card"><div class="warning-box">${t("noAdmin")}</div><p style="font-size:10px;color:#819087;line-height:1.6">Grant the Firebase Authentication custom claim <code>admin: true</code> from a trusted server using the Firebase Admin SDK. Claims are verified from the signed-in user's ID token.</p></section>`;
  return `${heading(t("admin"), t("adminStatus"))}<div class="grid stats-grid">${stat("USGS feed", state.quakeError ? "Unavailable" : "Connected", t("officialFeed"), "⌁", !state.quakeError)}${stat("Events in current feed", state.quakes.length, `Range: ${state.range}`, "↗")}${stat("Feed refresh", "60 sec", "Automatic updates", "◷")}${stat("Data source", "USGS", "Earthquake Hazards Program", "◎")}</div><section class="content-card"><h2>System status</h2><p>Earthquake feed requests are proxied by the QUAKELY Express server. Firebase Auth admin visibility is based on the verified admin custom claim. No cross-user records are available in this local-first build.</p><p class="warning-box">${t("adminNotice")}</p></section><section class="content-card"><h2>${t("events")}</h2><div class="quake-list">${quakeRows(state.quakes, 8)}</div></section>`;
}
const renderers = { dashboard: renderDashboard, alerts: renderAlerts, safety: renderSafety, sos: renderSOS, kit: renderKit, plan: renderPlan, contacts: renderContacts, locations: renderLocations, learn: renderLearning, quiz: renderQuiz, notifications: renderNotifications, profile: renderProfile, admin: renderAdmin };
function render() {
  if (!state.user) return;
  state.maps.forEach((map) => { try { map.remove(); } catch { /* Map already removed. */ } }); state.maps = [];
  state.page = renderers[state.page] ? state.page : "dashboard";
  $("#page-title").textContent = pageTitle(state.page);
  $$(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.page === state.page));
  $("#page-content").innerHTML = renderers[state.page]();
  $$(".notification-dot").forEach((dot) => dot.classList.toggle("hidden", !state.data.notifications.some((note) => !note.read)));
  $("#sidebar").classList.remove("open");
  if (state.page === "dashboard") setTimeout(() => createMap("dashboard-map", 235), 0);
  if (state.page === "alerts") setTimeout(() => createMap("alerts-map", 270), 0);
}
function createMap(id, maxMarkers) {
  const element = document.getElementById(id);
  if (!element) return;
  if (!window.L) { element.innerHTML = `<div class="empty-state">${t("noMap")}</div>`; return; }
  try {
    const map = L.map(element, { scrollWheelZoom: false }).setView([18, 12], 2);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
    state.quakes.slice(0, maxMarkers).forEach((quake) => {
      const color = quake.mag >= 5 ? "#d66b55" : quake.mag >= 3 ? "#d9a14b" : "#75ad7e";
      const marker = L.circleMarker([quake.coordinates[1], quake.coordinates[0]], { radius: Math.max(4, Math.min(12, 4 + quake.mag)), color, fillColor: color, fillOpacity: .62, weight: 1 }).addTo(map);
      marker.bindPopup(`<b>M ${quake.mag.toFixed(1)}</b><br>${escapeHTML(quake.place)}<br>${escapeHTML(fmtTime(quake.time))}`);
    });
    state.maps.push(map); setTimeout(() => map.invalidateSize(), 100);
  } catch { element.innerHTML = `<div class="empty-state">${t("noMap")}</div>`; }
}
function go(page) {
  if (!renderers[page]) return;
  state.page = page; render();
}
function showModal(title, formHTML) {
  $("#modal-root").innerHTML = `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal" role="dialog" aria-modal="true"><div class="modal-header"><h2>${escapeHTML(title)}</h2><button class="modal-close" data-action="dismiss-modal" aria-label="Close">×</button></div>${formHTML}</section></div>`;
  $(".modal-backdrop .modal").addEventListener("click", (event) => event.stopPropagation());
  $(".modal input")?.focus();
}
function closeModal() { $("#modal-root").innerHTML = ""; }
function sosShare() {
  const names = state.data.contacts.map((contact) => contact.name).join(", ");
  const perform = (coordinates = "") => {
    const message = `I may need help. Please contact me. ${coordinates}`.trim();
    if (navigator.share) navigator.share({ title: "QUAKELY Emergency SOS", text: message }).catch(() => {});
    else {
      const phone = state.data.contacts[0]?.phone;
      const target = phone ? `sms:${encodeURIComponent(phone)}?body=${encodeURIComponent(message)}` : `sms:?body=${encodeURIComponent(message)}`;
      window.location.href = target;
    }
  };
  if (!window.confirm(`${t("sosConfirmation")}${names ? `\n\n${t("contactsTitle")}: ${names}` : ""}`)) return;
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(
    (position) => perform(`https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`),
    () => { showToast(t("setLocation")); perform(""); },
    { timeout: 8000, maximumAge: 60000 }
  );
  else perform("");
}
function saveContact(event) {
  event.preventDefault();
  const form = event.target, values = new FormData(form);
  const phone = String(values.get("phone") || "").trim();
  if (!/^[+()\d\s.-]{5,30}$/.test(phone)) { showToast("Enter a valid phone number.", true); return; }
  state.data.contacts.push({ id: crypto.randomUUID(), name: String(values.get("name")).trim(), phone, relationship: String(values.get("relationship") || "").trim() });
  persist(); closeModal(); render(); showToast(t("saved"));
}
function savePlace(event) {
  event.preventDefault();
  const values = new FormData(event.target);
  state.data.places.push({ id: crypto.randomUUID(), name: String(values.get("name")).trim(), address: String(values.get("address") || "").trim() });
  persist(); closeModal(); render(); showToast(t("saved"));
}
function submitPlan(event) {
  event.preventDefault();
  const values = new FormData(event.target);
  state.data.plan = { meeting: String(values.get("meeting") || "").trim(), outOfArea: String(values.get("outOfArea") || "").trim(), members: String(values.get("members") || "").split(/\r?\n/).map((member) => member.trim()).filter(Boolean) };
  persist(); showToast(t("saved"));
}
function eventListener(event) {
  const target = event.target.closest("[data-page], [data-action], [data-range], [data-safety-tab]");
  if (!target) return;
  if (target.dataset.page) { go(target.dataset.page); return; }
  if (target.dataset.safetyTab) { state.safetyTab = target.dataset.safetyTab; render(); return; }
  if (target.dataset.range) { state.range = target.dataset.range; loadEarthquakes(); render(); return; }
  const action = target.dataset.action, id = target.dataset.id;
  switch (action) {
    case "refresh": loadEarthquakes(); showToast(t("loading")); break;
    case "toggle-kit": break;
    case "remove-kit": state.data.kit = state.data.kit.filter((item) => item.id !== id); persist(); render(); break;
    case "clear-kit": state.data.kit = state.data.kit.filter((item) => !item.checked); persist(); render(); break;
    case "add-contact": showModal(t("addContact"), `<form id="contact-form"><label class="field">${t("name")}<input name="name" required maxlength="80"></label><label class="field">${t("phone")}<input name="phone" type="tel" required maxlength="30" placeholder="+1 555 0100"></label><label class="field">${t("relationship")}<input name="relationship" maxlength="40"></label><button class="button button-primary">${t("save")}</button></form>`); break;
    case "remove-contact": state.data.contacts = state.data.contacts.filter((contact) => contact.id !== id); persist(); render(); showToast(t("saved")); break;
    case "add-place": showModal(t("addPlace"), `<form id="place-form"><label class="field">${t("locationName")}<input name="name" required maxlength="80"></label><label class="field">${t("address")}<textarea name="address" rows="3" maxlength="180"></textarea></label><button class="button button-primary">${t("save")}</button></form>`); break;
    case "remove-place": state.data.places = state.data.places.filter((place) => place.id !== id); persist(); render(); showToast(t("saved")); break;
    case "open-place": window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target.dataset.address)}`, "_blank", "noopener"); break;
    case "nearby": window.open("https://www.google.com/maps/search/?api=1&query=community+centre+park+open+space+near+me", "_blank", "noopener"); break;
    case "sos": sosShare(); break;
    case "signout": signOut(); break;
    case "print": window.print(); break;
    case "answer": {
      if (state.quizAnswer !== null) break;
      state.quizAnswer = Number(target.dataset.answer);
      const questions = state.language === "ta" ? quizQuestionsTa : quizQuestions;
      if (state.quizAnswer === questions[state.quizIndex].answer) state.quizScore++;
      render(); break;
    }
    case "quiz-next": state.quizIndex++; state.quizAnswer = null; render(); break;
    case "quiz-restart": state.quizIndex = 0; state.quizAnswer = null; state.quizScore = 0; render(); break;
    case "article": {
      const articles = state.language === "ta" ? learningTa : learning;
      const bodies = state.language === "ta" ? articleBodiesTa : articleBodies;
      showModal(articles.find((article) => article[4] === target.dataset.article)?.[2] || t("learn"), `<p style="font-size:12px;line-height:1.75;color:#657269">${escapeHTML(bodies[target.dataset.article] || "")}</p><button class="button button-primary" data-action="dismiss-modal">${t("done")}</button>`);
      break;
    }
    case "remove-notification": state.data.notifications = state.data.notifications.filter((note) => note.id !== id); persist(); render(); break;
    case "mark-read": state.data.notifications.forEach((note) => { note.read = true; }); persist(); render(); showToast(t("saved")); break;
    case "dismiss-modal": if (target.classList.contains("modal-backdrop") || target.classList.contains("modal-close") || target.closest(".modal")) closeModal(); break;
  }
}
document.addEventListener("click", eventListener);
document.addEventListener("submit", (event) => {
  if (event.target.id === "auth-form") handleAuth(event);
  if (event.target.id === "contact-form") saveContact(event);
  if (event.target.id === "place-form") savePlace(event);
  if (event.target.id === "plan-form") submitPlan(event);
  if (event.target.id === "profile-form") {
    event.preventDefault(); const values = new FormData(event.target);
    state.data.profile.name = String(values.get("name")).trim(); state.data.profile.phone = String(values.get("phone") || "").trim();
    persist(); $("#side-name").textContent = state.data.profile.name; $("#side-avatar").textContent = state.data.profile.name[0].toUpperCase(); $("#top-avatar").textContent = $("#side-avatar").textContent;
    setLanguage(String(values.get("language"))); showToast(t("saved"));
  }
  if (event.target.id === "kit-form") {
    event.preventDefault(); const name = String(new FormData(event.target).get("name")).trim();
    if (name) { state.data.kit.push({ id: crypto.randomUUID(), name, checked: false }); persist(); render(); showToast(t("saved")); }
  }
});
document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.matches('[data-action="toggle-kit"]')) {
    const item = state.data.kit.find((entry) => entry.id === target.dataset.id);
    if (item) { item.checked = target.checked; persist(); render(); }
  }
});
$$(".auth-tab").forEach((tab) => tab.addEventListener("click", () => {
  $$(".auth-tab").forEach((item) => item.classList.toggle("active", item === tab));
  const register = tab.dataset.mode === "register";
  $("#name-field").classList.toggle("hidden", !register); $("#auth-password").autocomplete = register ? "new-password" : "current-password";
  $("#auth-submit").innerHTML = `${register ? "Create account" : "Sign in"} <span>→</span>`; $("#auth-error").textContent = "";
}));
$("#language-select").addEventListener("change", (event) => setLanguage(event.target.value));
$("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch((error) => console.warn("Offline support could not start:", error)));
setLanguage(state.language);
initAuth();
