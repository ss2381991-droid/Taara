// ---------- Languages: curated labels, transliterated names, AI translation of the rest ----------
const LANGS_ALL=[['en','English'],['hi','हिन्दी'],['mr','मराठी'],['gu','ગુજરાતી'],['bn','বাংলা'],['ta','தமிழ்'],['te','తెలుగు'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['pa','ਪੰਜਾਬੀ'],['or','ଓଡ଼ିଆ']];
// Only English and Hindi are shown for now. The other languages stay in the code: to bring them back, use LANGS_ALL here.
const LANGS=LANGS_ALL.filter(([c])=>c==='en'||c==='hi');
const LNAME={en:'English',hi:'Hindi',mr:'Marathi',gu:'Gujarati',bn:'Bengali',ta:'Tamil',te:'Telugu',kn:'Kannada',ml:'Malayalam',pa:'Punjabi',or:'Odia'};
function baseOf(c){return c==='hi'||c==='mr'?'hi':'en'}
const CUR_EN='Rashifal|My Kundli|Past and future|Check any date|Ask the AI|Daily|Weekly|Monthly|Yearly|Previous|Next|Today|Overall|Work and study|Money|Love and family|Wellbeing|Birth details|Name (optional)|Date of birth|Time of birth|I don\'t know the birth time|Birth place|Draw my chart|State or region|City or town|Ask|Stop|Year ahead|Timing|Life reading|Lagna & Moon|Planets|Dasha phala|Nakshatra & names|Doshas|Remedies|Strength|Matching|Event check|Dashas|Charts|KP system|Ashtakvarga|Panchang and more|Transit now|Varshphal|Kundli|Rising sign (Lagna)|Moon sign (Rashi)|Birth star (Nakshatra)|Ask the AI about this|Planet|Sign|Degree|House|Retrograde|Choose a state|Choose a city or town|Tip for the day|Best days|Days to go gently|Lagna'.split('|');
const CUR={
mr:'राशीभविष्य|माझी कुंडली|भूत आणि भविष्य|कोणतीही तारीख तपासा|AI ला विचारा|दैनिक|साप्ताहिक|मासिक|वार्षिक|मागील|पुढील|आज|एकूण|काम आणि अभ्यास|पैसा|प्रेम आणि कुटुंब|आरोग्य|जन्म तपशील|नाव (ऐच्छिक)|जन्मतारीख|जन्मवेळ|मला जन्मवेळ माहीत नाही|जन्मस्थान|माझी कुंडली बनवा|राज्य किंवा प्रदेश|शहर किंवा गाव|विचारा|थांबा|येणारे वर्ष|वेळ|जीवन वाचन|लग्न आणि चंद्र|ग्रह|दशा फल|नक्षत्र आणि नावे|दोष|उपाय|बल|गुणमिलन|घटना तपासणी|दशा|कुंडल्या|केपी पद्धत|अष्टकवर्ग|पंचांग आणि इतर|सध्याचे गोचर|वर्षफल|कुंडली|लग्न|चंद्र रास|जन्म नक्षत्र|याबद्दल AI ला विचारा|ग्रह|रास|अंश|भाव|वक्री|राज्य निवडा|शहर किंवा गाव निवडा|आजचा सल्ला|शुभ दिवस|सावधगिरीचे दिवस|लग्न',
gu:'રાશિફળ|મારી કુંડળી|ભૂત અને ભવિષ્ય|કોઈપણ તારીખ તપાસો|AI ને પૂછો|દૈનિક|સાપ્તાહિક|માસિક|વાર્ષિક|પાછળ|આગળ|આજે|એકંદર|કામ અને અભ્યાસ|ધન|પ્રેમ અને પરિવાર|સ્વાસ્થ્ય|જન્મની વિગતો|નામ (વૈકલ્પિક)|જન્મ તારીખ|જન્મ સમય|મને જન્મ સમય ખબર નથી|જન્મ સ્થળ|મારી કુંડળી બનાવો|રાજ્ય અથવા પ્રદેશ|શહેર અથવા ગામ|પૂછો|રોકો|આવનારું વર્ષ|સમય|જીવન વાંચન|લગ્ન અને ચંદ્ર|ગ્રહો|દશા ફળ|નક્ષત્ર અને નામ|દોષ|ઉપાય|બળ|કુંડળી મિલન|ઘટના તપાસ|દશાઓ|કુંડળીઓ|કેપી પદ્ધતિ|અષ્ટકવર્ગ|પંચાંગ અને વધુ|હાલનું ગોચર|વર્ષફળ|કુંડળી|લગ્ન|ચંદ્ર રાશિ|જન્મ નક્ષત્ર|આ વિશે AI ને પૂછો|ગ્રહ|રાશિ|અંશ|ભાવ|વક્રી|રાજ્ય પસંદ કરો|શહેર કે ગામ પસંદ કરો|આજની સલાહ|શુભ દિવસો|સાવધાનીના દિવસો|લગ્ન',
bn:'রাশিফল|আমার কুণ্ডলী|অতীত ও ভবিষ্যৎ|যেকোনো তারিখ দেখুন|AI-কে জিজ্ঞাসা করুন|দৈনিক|সাপ্তাহিক|মাসিক|বার্ষিক|আগের|পরের|আজ|সামগ্রিক|কাজ ও পড়াশোনা|অর্থ|প্রেম ও পরিবার|সুস্থতা|জন্মের বিবরণ|নাম (ঐচ্ছিক)|জন্মতারিখ|জন্মসময়|আমি জন্মসময় জানি না|জন্মস্থান|আমার কুণ্ডলী আঁকুন|রাজ্য বা অঞ্চল|শহর বা গ্রাম|জিজ্ঞাসা করুন|থামুন|আগামী বছর|সময়|জীবন পাঠ|লগ্ন ও চন্দ্র|গ্রহ|দশা ফল|নক্ষত্র ও নাম|দোষ|প্রতিকার|বল|কুণ্ডলী মিলন|ঘটনা যাচাই|দশা|কুণ্ডলীসমূহ|কেপি পদ্ধতি|অষ্টকবর্গ|পঞ্চাঙ্গ ও আরও|বর্তমান গোচর|বর্ষফল|কুণ্ডলী|লগ্ন|চন্দ্ররাশি|জন্মনক্ষত্র|এ বিষয়ে AI-কে জিজ্ঞাসা করুন|গ্রহ|রাশি|অংশ|ভাব|বক্রী|রাজ্য বেছে নিন|শহর বা গ্রাম বেছে নিন|আজকের পরামর্শ|শুভ দিন|সতর্কতার দিন|লগ্ন',
ta:'ராசிபலன்|என் ஜாதகம்|கடந்த காலமும் எதிர்காலமும்|எந்த தேதியையும் பார்க்க|AI-யிடம் கேளுங்கள்|தினசரி|வாராந்திர|மாதாந்திர|வருடாந்திர|முந்தைய|அடுத்த|இன்று|ஒட்டுமொத்தம்|வேலை மற்றும் படிப்பு|பணம்|காதல் மற்றும் குடும்பம்|நலம்|பிறப்பு விவரங்கள்|பெயர் (விருப்பம்)|பிறந்த தேதி|பிறந்த நேரம்|பிறந்த நேரம் தெரியாது|பிறந்த இடம்|என் ஜாதகத்தை வரை|மாநிலம் அல்லது பகுதி|நகரம் அல்லது ஊர்|கேள்|நிறுத்து|வரும் ஆண்டு|நேரம்|வாழ்க்கை பலன்|லக்னமும் சந்திரனும்|கிரகங்கள்|தசா பலன்|நட்சத்திரமும் பெயர்களும்|தோஷங்கள்|பரிகாரங்கள்|பலம்|பொருத்தம்|நிகழ்வு சோதனை|தசைகள்|ஜாதகங்கள்|கேபி முறை|அஷ்டவர்க்கம்|பஞ்சாங்கம் மற்றும் பல|இப்போதைய கோசாரம்|வருஷ பலன்|ஜாதகம்|லக்னம்|சந்திர ராசி|ஜன்ம நட்சத்திரம்|இதைப் பற்றி AI-யிடம் கேளுங்கள்|கிரகம்|ராசி|பாகை|பாவம்|வக்ரம்|மாநிலத்தைத் தேர்ந்தெடுக்கவும்|நகரம் அல்லது ஊரைத் தேர்ந்தெடுக்கவும்|இன்றைய குறிப்பு|நல்ல நாட்கள்|கவனமான நாட்கள்|லக்னம்',
te:'రాశిఫలం|నా జాతకం|గతం మరియు భవిష్యత్తు|ఏదైనా తేదీని చూడండి|AI ని అడగండి|రోజువారీ|వారపు|నెలవారీ|వార్షిక|మునుపటి|తదుపరి|ఈ రోజు|మొత్తం మీద|పని మరియు చదువు|డబ్బు|ప్రేమ మరియు కుటుంబం|ఆరోగ్యం|జనన వివరాలు|పేరు (ఐచ్ఛికం)|పుట్టిన తేదీ|పుట్టిన సమయం|నాకు పుట్టిన సమయం తెలియదు|పుట్టిన ప్రదేశం|నా జాతకం గీయండి|రాష్ట్రం లేదా ప్రాంతం|నగరం లేదా పట్టణం|అడగండి|ఆపండి|రాబోయే సంవత్సరం|సమయం|జీవిత పఠనం|లగ్నం & చంద్రుడు|గ్రహాలు|దశా ఫలం|నక్షత్రం & పేర్లు|దోషాలు|పరిహారాలు|బలం|పొంతన|సంఘటన పరిశీలన|దశలు|జాతకాలు|కేపీ పద్ధతి|అష్టకవర్గ|పంచాంగం మరియు మరిన్ని|ప్రస్తుత గోచారం|వర్షఫలం|జాతకం|లగ్నం|చంద్ర రాశి|జన్మ నక్షత్రం|దీని గురించి AI ని అడగండి|గ్రహం|రాశి|అంశ|భావం|వక్రం|రాష్ట్రాన్ని ఎంచుకోండి|నగరం లేదా పట్టణాన్ని ఎంచుకోండి|ఈ రోజు సలహా|మంచి రోజులు|జాగ్రత్త రోజులు|లగ్నం',
kn:'ರಾಶಿಫಲ|ನನ್ನ ಜಾತಕ|ಭೂತ ಮತ್ತು ಭವಿಷ್ಯ|ಯಾವುದೇ ದಿನಾಂಕ ನೋಡಿ|AI ಯನ್ನು ಕೇಳಿ|ದೈನಂದಿನ|ಸಾಪ್ತಾಹಿಕ|ಮಾಸಿಕ|ವಾರ್ಷಿಕ|ಹಿಂದಿನ|ಮುಂದಿನ|ಇಂದು|ಒಟ್ಟಾರೆ|ಕೆಲಸ ಮತ್ತು ಓದು|ಹಣ|ಪ್ರೀತಿ ಮತ್ತು ಕುಟುಂಬ|ಆರೋಗ್ಯ|ಜನ್ಮ ವಿವರಗಳು|ಹೆಸರು (ಐಚ್ಛಿಕ)|ಜನ್ಮ ದಿನಾಂಕ|ಜನ್ಮ ಸಮಯ|ನನಗೆ ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ|ಜನ್ಮ ಸ್ಥಳ|ನನ್ನ ಜಾತಕ ಬರೆಯಿರಿ|ರಾಜ್ಯ ಅಥವಾ ಪ್ರದೇಶ|ನಗರ ಅಥವಾ ಪಟ್ಟಣ|ಕೇಳಿ|ನಿಲ್ಲಿಸಿ|ಮುಂಬರುವ ವರ್ಷ|ಸಮಯ|ಜೀವನ ಓದು|ಲಗ್ನ ಮತ್ತು ಚಂದ್ರ|ಗ್ರಹಗಳು|ದಶಾ ಫಲ|ನಕ್ಷತ್ರ ಮತ್ತು ಹೆಸರುಗಳು|ದೋಷಗಳು|ಪರಿಹಾರಗಳು|ಬಲ|ಹೊಂದಾಣಿಕೆ|ಘಟನೆ ಪರಿಶೀಲನೆ|ದಶೆಗಳು|ಜಾತಕಗಳು|ಕೆಪಿ ಪದ್ಧತಿ|ಅಷ್ಟಕವರ್ಗ|ಪಂಚಾಂಗ ಮತ್ತು ಇನ್ನಷ್ಟು|ಈಗಿನ ಗೋಚಾರ|ವರ್ಷಫಲ|ಜಾತಕ|ಲಗ್ನ|ಚಂದ್ರ ರಾಶಿ|ಜನ್ಮ ನಕ್ಷತ್ರ|ಈ ಬಗ್ಗೆ AI ಯನ್ನು ಕೇಳಿ|ಗ್ರಹ|ರಾಶಿ|ಅಂಶ|ಭಾವ|ವಕ್ರಿ|ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ|ನಗರ ಅಥವಾ ಪಟ್ಟಣ ಆಯ್ಕೆಮಾಡಿ|ಇಂದಿನ ಸಲಹೆ|ಶುಭ ದಿನಗಳು|ಎಚ್ಚರಿಕೆಯ ದಿನಗಳು|ಲಗ್ನ',
ml:'രാശിഫലം|എന്റെ ജാതകം|ഭൂതവും ഭാവിയും|ഏത് തീയതിയും പരിശോധിക്കുക|AI യോട് ചോദിക്കുക|ദിവസേന|ആഴ്ചതോറും|പ്രതിമാസം|വാർഷികം|മുമ്പത്തെ|അടുത്തത്|ഇന്ന്|മൊത്തത്തിൽ|ജോലിയും പഠനവും|പണം|പ്രണയവും കുടുംബവും|ആരോഗ്യം|ജനന വിവരങ്ങൾ|പേര് (ഐച്ഛികം)|ജനന തീയതി|ജനന സമയം|എനിക്ക് ജനന സമയം അറിയില്ല|ജനന സ്ഥലം|എന്റെ ജാതകം വരയ്ക്കുക|സംസ്ഥാനം അല്ലെങ്കിൽ പ്രദേശം|നഗരം അല്ലെങ്കിൽ പട്ടണം|ചോദിക്കുക|നിർത്തുക|വരും വർഷം|സമയം|ജീവിത വായന|ലഗ്നവും ചന്ദ്രനും|ഗ്രഹങ്ങൾ|ദശാഫലം|നക്ഷത്രവും പേരുകളും|ദോഷങ്ങൾ|പരിഹാരങ്ങൾ|ബലം|പൊരുത്തം|സംഭവ പരിശോധന|ദശകൾ|ജാതകങ്ങൾ|കെപി സമ്പ്രദായം|അഷ്ടകവർഗം|പഞ്ചാംഗവും കൂടുതലും|ഇപ്പോഴത്തെ ഗോചാരം|വർഷഫലം|ജാതകം|ലഗ്നം|ചന്ദ്രരാശി|ജന്മനക്ഷത്രം|ഇതിനെക്കുറിച്ച് AI യോട് ചോദിക്കുക|ഗ്രഹം|രാശി|അംശം|ഭാവം|വക്രം|സംസ്ഥാനം തിരഞ്ഞെടുക്കുക|നഗരമോ പട്ടണമോ തിരഞ്ഞെടുക്കുക|ഇന്നത്തെ നിർദ്ദേശം|ശുഭദിനങ്ങൾ|ജാഗ്രതാ ദിനങ്ങൾ|ലഗ്നം',
pa:'ਰਾਸ਼ੀਫਲ|ਮੇਰੀ ਕੁੰਡਲੀ|ਬੀਤਿਆ ਅਤੇ ਆਉਣ ਵਾਲਾ ਸਮਾਂ|ਕੋਈ ਵੀ ਤਾਰੀਖ਼ ਵੇਖੋ|AI ਨੂੰ ਪੁੱਛੋ|ਰੋਜ਼ਾਨਾ|ਹਫ਼ਤਾਵਾਰੀ|ਮਹੀਨਾਵਾਰ|ਸਾਲਾਨਾ|ਪਿਛਲਾ|ਅਗਲਾ|ਅੱਜ|ਕੁੱਲ ਮਿਲਾ ਕੇ|ਕੰਮ ਅਤੇ ਪੜ੍ਹਾਈ|ਪੈਸਾ|ਪਿਆਰ ਅਤੇ ਪਰਿਵਾਰ|ਸਿਹਤ|ਜਨਮ ਵੇਰਵੇ|ਨਾਮ (ਚੋਣਵਾਂ)|ਜਨਮ ਤਾਰੀਖ਼|ਜਨਮ ਸਮਾਂ|ਮੈਨੂੰ ਜਨਮ ਸਮਾਂ ਨਹੀਂ ਪਤਾ|ਜਨਮ ਸਥਾਨ|ਮੇਰੀ ਕੁੰਡਲੀ ਬਣਾਓ|ਰਾਜ ਜਾਂ ਖੇਤਰ|ਸ਼ਹਿਰ ਜਾਂ ਕਸਬਾ|ਪੁੱਛੋ|ਰੋਕੋ|ਆਉਣ ਵਾਲਾ ਸਾਲ|ਸਮਾਂ|ਜੀਵਨ ਪੜ੍ਹਤ|ਲਗਨ ਅਤੇ ਚੰਦਰਮਾ|ਗ੍ਰਹਿ|ਦਸ਼ਾ ਫਲ|ਨਕਸ਼ੱਤਰ ਅਤੇ ਨਾਮ|ਦੋਸ਼|ਉਪਾਅ|ਬਲ|ਮਿਲਾਨ|ਘਟਨਾ ਜਾਂਚ|ਦਸ਼ਾਵਾਂ|ਕੁੰਡਲੀਆਂ|ਕੇਪੀ ਪ੍ਰਣਾਲੀ|ਅਸ਼ਟਕਵਰਗ|ਪੰਚਾਂਗ ਅਤੇ ਹੋਰ|ਮੌਜੂਦਾ ਗੋਚਰ|ਵਰ੍ਹਾ ਫਲ|ਕੁੰਡਲੀ|ਲਗਨ|ਚੰਦਰ ਰਾਸ਼ੀ|ਜਨਮ ਨਕਸ਼ੱਤਰ|ਇਸ ਬਾਰੇ AI ਨੂੰ ਪੁੱਛੋ|ਗ੍ਰਹਿ|ਰਾਸ਼ੀ|ਅੰਸ਼|ਭਾਵ|ਵਕਰੀ|ਰਾਜ ਚੁਣੋ|ਸ਼ਹਿਰ ਜਾਂ ਕਸਬਾ ਚੁਣੋ|ਅੱਜ ਦੀ ਸਲਾਹ|ਸ਼ੁਭ ਦਿਨ|ਸਾਵਧਾਨੀ ਵਾਲੇ ਦਿਨ|ਲਗਨ',
or:'ରାଶିଫଳ|ମୋ କୁଣ୍ଡଳୀ|ଅତୀତ ଓ ଭବିଷ୍ୟତ|ଯେକୌଣସି ତାରିଖ ଦେଖନ୍ତୁ|AI କୁ ପଚାରନ୍ତୁ|ଦୈନିକ|ସାପ୍ତାହିକ|ମାସିକ|ବାର୍ଷିକ|ପୂର୍ବ|ପରବର୍ତ୍ତୀ|ଆଜି|ସାମଗ୍ରିକ|କାମ ଓ ପଢ଼ା|ଧନ|ପ୍ରେମ ଓ ପରିବାର|ସ୍ୱାସ୍ଥ୍ୟ|ଜନ୍ମ ବିବରଣୀ|ନାମ (ଇଚ୍ଛାଧୀନ)|ଜନ୍ମ ତାରିଖ|ଜନ୍ମ ସମୟ|ମୁଁ ଜନ୍ମ ସମୟ ଜାଣେ ନାହିଁ|ଜନ୍ମ ସ୍ଥାନ|ମୋ କୁଣ୍ଡଳୀ ଆଙ୍କନ୍ତୁ|ରାଜ୍ୟ କିମ୍ବା ଅଞ୍ଚଳ|ସହର କିମ୍ବା ଗାଁ|ପଚାରନ୍ତୁ|ବନ୍ଦ କରନ୍ତୁ|ଆଗାମୀ ବର୍ଷ|ସମୟ|ଜୀବନ ପାଠ|ଲଗ୍ନ ଓ ଚନ୍ଦ୍ର|ଗ୍ରହ|ଦଶା ଫଳ|ନକ୍ଷତ୍ର ଓ ନାମ|ଦୋଷ|ଉପାୟ|ବଳ|ମିଳନ|ଘଟଣା ଯାଞ୍ଚ|ଦଶା|କୁଣ୍ଡଳୀଗୁଡ଼ିକ|କେପି ପଦ୍ଧତି|ଅଷ୍ଟକବର୍ଗ|ପଞ୍ଚାଙ୍ଗ ଓ ଅଧିକ|ବର୍ତ୍ତମାନ ଗୋଚର|ବର୍ଷଫଳ|କୁଣ୍ଡଳୀ|ଲଗ୍ନ|ଚନ୍ଦ୍ର ରାଶି|ଜନ୍ମ ନକ୍ଷତ୍ର|ଏ ବିଷୟରେ AI କୁ ପଚାରନ୍ତୁ|ଗ୍ରହ|ରାଶି|ଅଂଶ|ଭାବ|ବକ୍ରୀ|ରାଜ୍ୟ ବାଛନ୍ତୁ|ସହର କିମ୍ବା ଗାଁ ବାଛନ୍ତୁ|ଆଜିର ପରାମର୍ଶ|ଶୁଭ ଦିନ|ସାବଧାନ ଦିନ|ଲଗ୍ନ'};
// Devanagari -> other Indic scripts (Sanskrit-derived names such as planets, signs, nakshatras)
const TL_TA={'अ':'அ','आ':'ஆ','इ':'இ','ई':'ஈ','उ':'உ','ऊ':'ஊ','ऋ':'ரு','ए':'ஏ','ऐ':'ஐ','ओ':'ஓ','औ':'ஔ','ा':'ா','ि':'ி','ी':'ீ','ु':'ு','ू':'ூ','ृ':'ு','े':'ே','ै':'ை','ो':'ோ','ौ':'ௌ','ं':'ம்','ः':'ஃ','्':'்','क':'க','ख':'க','ग':'க','घ':'க','ङ':'ங','च':'ச','छ':'ச','ज':'ஜ','झ':'ஜ','ञ':'ஞ','ट':'ட','ठ':'ட','ड':'ட','ढ':'ட','ण':'ண','त':'த','थ':'த','द':'த','ध':'த','न':'ந','प':'ப','फ':'ப','ब':'ப','भ':'ப','म':'ம','य':'ய','र':'ர','ल':'ல','व':'வ','श':'ஶ','ष':'ஷ','स':'ஸ','ह':'ஹ','ळ':'ள','ऱ':'ற','ँ':'ம்','़':''};
const TA_OVR={planets:{Sun:'சூரியன்',Moon:'சந்திரன்',Mars:'செவ்வாய்',Mercury:'புதன்',Jupiter:'குரு',Venus:'சுக்கிரன்',Saturn:'சனி',Rahu:'ராகு',Ketu:'கேது'},
 signs:['மேஷம்','ரிஷபம்','மிதுனம்','கடகம்','சிம்மம்','கன்னி','துலாம்','விருச்சிகம்','தனுசு','மகரம்','கும்பம்','மீனம்'],
 nak:['அஸ்வினி','பரணி','கார்த்திகை','ரோகிணி','மிருகசீரிடம்','திருவாதிரை','புனர்பூசம்','பூசம்','ஆயில்யம்','மகம்','பூரம்','உத்திரம்','அஸ்தம்','சித்திரை','சுவாதி','விசாகம்','அனுஷம்','கேட்டை','மூலம்','பூராடம்','உத்திராடம்','திருவோணம்','அவிட்டம்','சதயம்','பூரட்டாதி','உத்திரட்டாதி','ரேவதி']};
const TA_NAS={'क':'ங்','ख':'ங்','ग':'ங்','घ':'ங்','च':'ஞ்','छ':'ஞ்','ज':'ஞ்','झ':'ஞ்','ट':'ண்','ठ':'ண்','ड':'ண்','ढ':'ண்','त':'ந்','थ':'ந்','द':'ந்','ध':'ந்','प':'ம்','फ':'ம்','ब':'ம்','भ':'ம்'};
const SHIFT={bn:0x80,pa:0x100,gu:0x180,or:0x200,te:0x300,kn:0x380,ml:0x400};
const FIX={bn:{'ব':'ব','঵':'ব','঳':'ল'},pa:{'਷':'ਸ਼','਋':'ਰਿ','੃':'ਿ'}};
function translit(s,code){
 if(code==='mr'||code==='hi'||code==='en')return s;
 if(code==='ta'){const a=[...s];return a.map((c,i)=>c==='ं'&&TA_NAS[a[i+1]]?TA_NAS[a[i+1]]:c==='ृ'?'்ரு':c in TL_TA?TL_TA[c]:c).join('')}
 const sh=SHIFT[code];if(!sh)return s;const fx=FIX[code]||{};
 return [...s].map(c=>{const n=c.codePointAt(0);if(n<0x900||n>0x97F)return c;const t=String.fromCodePoint(n+sh);return fx[t]!==undefined?fx[t]:t}).join('')}
// ---------- Dictionary and translation layer ----------
let rawComplete=null,trCode=null,trMap=null,trCache={},trPending=new Set(),trBusy=false,trTimer=null,trState='';
const trActive=()=>UL!=='en'&&UL!=='hi';
function trPairs(){ // [en, hi] pairs of names and labels already in the app
 const out=[];const add=(e,h)=>{if(typeof e==='string'&&typeof h==='string'&&e&&h)out.push([e,h])};
 const walk=(a,b)=>{if(Array.isArray(a)&&Array.isArray(b))a.forEach((x,i)=>add(x,b[i]));else if(a&&b&&typeof a==='object')for(const k in a)add(a[k],b[k])};
 for(const k of ['planets','signs','nak','alt'])walk(STR.en[k],STR.hi[k]);
 for(const k of ['tithi','yoga','vara','karana','paksha','gana','nadi','varna','ksn','yogini'])if(NM[k])walk(NM[k][0],NM[k][1]);
 return out}
function buildMap(code){
 const m=new Map(),pairs=trPairs();
 for(const [e,h] of pairs){const t=translit(h,code);if(t&&t!==h){m.set(e,t);m.set(h,t)}}
 if(code==='ta'){for(const k in TA_OVR.planets){m.set(STR.en.planets[k],TA_OVR.planets[k]);m.set(STR.hi.planets[k],TA_OVR.planets[k])}
  TA_OVR.signs.forEach((t,i)=>{m.set(STR.en.signs[i],t);m.set(STR.hi.signs[i],t)});TA_OVR.nak.forEach((t,i)=>{m.set(STR.en.nak[i],t);m.set(STR.hi.nak[i],t)})}
 // curated labels: english key and its hindi twin from the app's own strings
 const labs=[];for(const k in STR.en)if(typeof STR.en[k]==='string')labs.push([STR.en[k],STR.hi[k]]);for(const k in L2){const v=L2[k];if(Array.isArray(v)&&typeof v[0]==='string')labs.push([v[0],v[1]])}
 const hiOf=new Map(labs);const cur=CUR[code];
 if(cur){const arr=cur.split('|');CUR_EN.forEach((e,i)=>{if(!arr[i])return;m.set(e,arr[i]);const h=hiOf.get(e);if(h&&h!==e)m.set(h,arr[i])})}
 return m}
function trReset(){
 trCode=UL;trMap=trActive()?buildMap(UL):new Map();trCache=trActive()?(store.get('taara:tr:'+UL)||{}):{};trPending.clear();trState='';trShow()}
function trShow(){const e=document.getElementById('trstat');if(!e)return;
 if(!trActive()){e.hidden=true;return}
 const hi=LANG==='hi';let t='';
 if(trState==='busy')t=hi?`अनुवाद हो रहा है (${trPending.size||''})…`:`Translating (${trPending.size||''})…`;
 else if(trState==='nokey')t=hi?'लेबल और नाम इस भाषा में हैं। लंबे पाठ का अनुवाद AI से होता है; उसके लिए AI अनुभाग में अपनी Anthropic कुंजी जोड़ें। तब तक वह पाठ हिन्दी या अंग्रेज़ी में दिखेगा।':'Labels and names are in this language. Longer text is translated by the AI: add your Anthropic key in the AI section. Until then that text stays in English.';
 else if(trState==='fail')t=hi?'कुछ पाठ का अनुवाद नहीं हो सका; दोबारा खोलने पर फिर कोशिश होगी।':'Some text could not be translated. It will be tried again next time.';
 else if(trState==='done')t=hi?'लंबे पाठ का अनुवाद AI से हुआ है, महत्त्वपूर्ण बातें मूल भाषा में भी जाँच लें।':'Longer text was translated by the AI. Check important points in the original language too.';
 e.hidden=!t;e.textContent=t}
const orig=new WeakMap();
const SKIP='script,style,textarea,input,#out,#q,#lang,#city,#cityfilter,#akey,.notr,option[value=custom]';
const looksTr=s=>s.length>3&&/[A-Za-zऀ-ॿ]{2,}/.test(s)&&!/^[\d\s.,:;%+\-–/()°′″'@&*#=\[\]_]+$/.test(s);
function lookup(src){return trMap.get(src)||trCache[src]||null}
function locNode(n){
 const cur=n.data,o=orig.get(n);if(o&&cur===o.out)return;
 const p=n.parentElement;if(!p||p.closest(SKIP)||p.closest('[hidden]'))return;
 const src=cur.trim();if(!src)return;
 const t=lookup(src);
 if(t){const out=cur.replace(src,t);orig.set(n,{src:cur,out});n.data=out;return}
 if(looksTr(src))trPending.add(src)}
function locAttrs(root){
 (root.querySelectorAll?root.querySelectorAll('[placeholder],[aria-label],[title]'):[]).forEach(e=>{
  if(e.closest(SKIP)||e.closest('[hidden]'))return;
  for(const a of ['placeholder','aria-label','title']){const v=e.getAttribute(a);if(!v)continue;const t=lookup(v.trim());if(t&&t!==v)e.setAttribute(a,t);else if(!t&&looksTr(v.trim()))trPending.add(v.trim())}})}
function locTree(root){
 if(!trActive()||!root)return;
 if(root.nodeType===3){locNode(root)}
 else if(root.nodeType===1){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())locNode(n);locAttrs(root)}
 trKick()}
function trKick(){
 if(!trActive()||trBusy||!trPending.size)return;
 if(trTimer)clearTimeout(trTimer);trTimer=setTimeout(trRun,500)}
async function trRun(){
 if(!trActive()||trBusy)return;
 const todo=[...trPending].filter(s=>!lookup(s));if(!todo.length){trPending.clear();trShow();return}
 if(!rawComplete||!hasKeyNow()){trState='nokey';trShow();return}
 trBusy=true;trState='busy';trShow();trPending.clear();
 const code=UL,chunks=[];let cur=[],len=0;
 for(const s of todo){if(cur.length>=40||len+s.length>4500){chunks.push(cur);cur=[];len=0}cur.push(s);len+=s.length}if(cur.length)chunks.push(cur);
 let failed=false;
 const sys=`You translate the screen text of a Vedic astrology app into ${LNAME[code]}. The input is a JSON array of strings written in English or Hindi. Return ONLY a JSON array with the same number of items, each item translated into natural, simple ${LNAME[code]} written in its own script. Keep numbers, dates, degrees, symbols and short abbreviations in brackets unchanged. Use the standard local names for planets, zodiac signs, nakshatras and Jyotish terms. No commentary.`;
 for(const ch of chunks){
  if(UL!==code)break;
  try{
   const txt=await rawComplete(sys,JSON.stringify(ch));
   const a=txt.indexOf('['),b=txt.lastIndexOf(']');const arr=JSON.parse(txt.slice(a,b+1));
   if(!Array.isArray(arr)||arr.length!==ch.length)throw new Error('shape');
   ch.forEach((s,i)=>{if(typeof arr[i]==='string'&&arr[i].trim())trCache[s]=arr[i]});
   const ks=Object.keys(trCache);if(ks.length>3000)ks.slice(0,ks.length-3000).forEach(k=>delete trCache[k]);
   store.set('taara:tr:'+code,trCache);
   locTree(document.body)}
  catch(e){failed=true;if(String(e&&e.message)==='nokey'){trState='nokey';break}}}
 trBusy=false;if(UL===code){if(trState!=='nokey')trState=failed?'fail':'done';trShow();locTree(document.body)}}
function trRetry(){if(trState!=='nokey')return;trState='';locTree(document.body);trShow()}
function hasKeyNow(){try{return typeof getKey==='function'?!!getKey():true}catch(e){return true}}
// keep the translation current as the page changes
let trObs=null;
function trStart(){
 if(trObs)return;
 trObs=new MutationObserver(ms=>{if(!trActive())return;
  for(const m of ms){
   if(m.type==='childList')m.addedNodes.forEach(n=>locTree(n));
   else if(m.type==='characterData')locNode(m.target);
   else if(m.type==='attributes'&&m.attributeName==='hidden'&&!m.target.hidden)locTree(m.target)}});
 trObs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']})}
function fillLang(){
 const s=document.getElementById('lang');
 if(s&&!s.options.length){for(const [c,n] of LANGS){const o=new Option(n,c);o.lang=c;s.add(o)}}
 if(s)s.value=UL;
 if(trCode!==UL)trReset();
 if(typeof paintMilan==='function')paintMilan();
 if(typeof paintPalm==='function')paintPalm();
 trStart();
 if(!document.getElementById('trstat')){const p=document.createElement('p');p.id='trstat';p.className='note';p.hidden=true;const h=document.querySelector('header');if(h)h.append(p)}
 trShow();
 if(trActive()){locTree(document.body)}}
