import { MarketplaceItem, CommunityThread, VideoTutorial } from "./types";

// 1. Regional Multi-language Translations Dictionary
export const TRANSLATIONS: Record<string, Record<string, string>> = {
  English: {
    heroTitle: "Empowering Farmers with AI-Powered Intelligence",
    heroSub: "Remove exploitative middlemen, instantly diagnose crop diseases, analyze real-time micro-weather, and trade directly with premium buyers.",
    getStarted: "Launch Farmer Portal",
    watchDemo: "See How It Works",
    diseaseTab: "Crop Doctor AI",
    weatherTab: "Agro-Weather Wisdom",
    schemesTab: "Govt Subsidies & PM-Kisan",
    marketTab: "P2P Marketplace",
    communityTab: "Kisan Sangathan (Community)",
    videosTab: "Farming Gurukul (Videos)",
    voiceAssistant: "Speak to Krishi AI (Voice-to-Voice Advisor)",
    calculator: "Fertilizer & Soil Calculator",
    dashboard: "Integrated Finance Dashboard",
    problemsTitle: "Why Existing Agriculture Apps Fail Our Farmers",
    solutionTitle: "How FarmCare Connect Revolutonises Farming",
    comparePlantix: "Plantix focuses strictly on crop diagnosis but completely abandons the farmer at the critical selling stage, leaving them to middlemen.",
    compareCropIn: "CropIn is engineered for enterprise farm owners with high licensing fees, and features extremely complex UI that village farmers struggle to use.",
    compareAgriApp: "Most apps have zero localized voice AI support and do not address the deep mental anxiety and motivational needs of struggling farmers.",
    ourSuccess: "Our Social Proof & Real-World Impact across 1,120 villages",
    joinWaitlist: "Join Direct Market Access Waitlist",
    emailPlaceholder: "Enter rural cooperative email or mobile number",
    successAlert: "Registration Complete! Welcome to the modern smart farming revolution.",
    confidLevel: "Diagnosis Confidence",
    severityLevel: "Threat Severity Level",
    organicRemedy: "Proven Organic Pathogen Remedies",
    chemicalRemedy: "Controlled Bio-Chemical Interventions",
    preventionSteps: "Agronomy Prevention Action Plan"
  },
  Tamil: {
    heroTitle: "செயற்கை நுண்ணறிவுடன் விவசாயிகளுக்கு அதிகாரம்",
    heroSub: "இடைத்தரகர்களை ஒழிக்கவும், பயிர் நோய்களை உடனே கண்டறியவும், நேரடி வேளாண் அறிவைப் பெறவும் மற்றும் புகழ்பெற்ற வாங்குபவர்களுடன் நேரடியாக வர்த்தகம் செய்யவும்.",
    getStarted: "விவசாய நுழைவாயில்",
    watchDemo: "செயல்விளக்கம் காண்க",
    diseaseTab: "பயிர் மருத்துவர் AI",
    weatherTab: "வானிலை நுண்ணறிவு",
    schemesTab: "அரசு மானியங்கள் & PM-Kisan",
    marketTab: "நேரடி சந்தை",
    communityTab: "விவசாயி குழுமம் (கூட்டமைப்பு)",
    videosTab: "வேளாண் குருகுலம் (வீடியோக்கள்)",
    voiceAssistant: "கிருஷ் AI உடன் பேசுங்கள் (குரல் வழி வேளாண் ஆலோசகர்)",
    calculator: "உர அளவை கணக்கீட்டாளர்",
    dashboard: "வேளாண் நிதி மேலாண்மை",
    problemsTitle: "ஏன் தற்போதைய விவசாய செயலிகள் தோல்வியடைகின்றன?",
    solutionTitle: "ஃபார்ம்கேர் கனெக்ட் எவ்வாறு புரட்சியை ஏற்படுத்துகிறது?",
    comparePlantix: "பிளாண்டிக்ஸ் நோய் கண்டறிதலுடன் நின்றுவிடுகிறது, ஆனால் உற்பத்தியை விற்கும் சந்தை வாய்ப்புகளை விவசாயிகளுக்கு வழங்குவதில்லை.",
    compareCropIn: "கிராப்-இன் நிறுவனங்களுக்கானது, கட்டணங்கள் அதிகம் மற்றும் கிராமத்து விவசாயிகளுக்கு புரிந்துகொள்ள கடினமான தொழில்நுட்ப மொழியைக் கொண்டது.",
    compareAgriApp: "பெரும்பாலான செயலிகளில் குரல்வழி உதவி இல்லை மற்றும் விவசாயிகளின் மன அழுத்தத்தைப் போக்கும் ஆலோசனைகளை வழங்குவதில்லை.",
    ourSuccess: "1,120 க்கும் மேற்பட்ட கிராமங்களில் எங்களது நிஜ உலக சமூக தாக்கம்",
    joinWaitlist: "இலவச சந்தை அணுகல் முன்னுரிமை பட்டியலில் சேருங்கள்",
    emailPlaceholder: "தொலைபேசி எண் அல்லது மின்னஞ்சலை உள்ளிடவும்",
    successAlert: "பதிவு வெற்றிகரமாக முடிந்தது! நவீன வேளாண் புரட்சிக்கு உங்களை வரவேற்கிறோம்.",
    confidLevel: "கண்டறிதல் உறுதித்தன்மை",
    severityLevel: "பாதிப்பின் தீவிரம்",
    organicRemedy: "இயற்கை வழி நிவாரண முறைகள்",
    chemicalRemedy: "கட்டுப்படுத்தப்பட்ட இரசாயன தீர்வுகள்",
    preventionSteps: "வருங்கால தடுப்பு நடவடிக்கைகள்"
  },
  Telugu: {
    heroTitle: "AI సాంకేతికతతో రైతుల సాధికారత",
    heroSub: "దళారీలను తొలగించండి, వెంటనే పంట తెగుళ్లను గుర్తించండి, సూక్ష్మ-వాతావరణాన్ని విశ్లేషించండి మరియు నేరుగా కొనుగోలుదారులతో వ్యాపారం చేయండి.",
    getStarted: "రైతు పోర్టల్ ప్రారంభించు",
    watchDemo: "డెమో చూడండి",
    diseaseTab: "పంట డాక్టర్ AI",
    weatherTab: "వ్యవసాయ వాతావరణం",
    schemesTab: "ప్రభుత్వ పథకాలు & PM-Kisan",
    marketTab: "పిటిపి మార్కెట్",
    communityTab: "రైతు సంఘం (ఫోరమ్)",
    videosTab: "వ్యవసాయ గురుకులం (వీడియోలు)",
    voiceAssistant: "కృషి AI తో మాట్లాడండి (వాయిస్ చాట్‌బాట్)",
    calculator: "ఎరువుల కాలిక్యులేటర్",
    dashboard: "ఆర్థిక విశ్లేషణ డాష్‌బోర్డ్",
    problemsTitle: "ప్రస్తుత వ్యవసాయ యాప్‌ల లోపాలు ఏమిటి?",
    solutionTitle: "మా ఫార్మ్‌కేర్ కనెక్ట్ ఎందుకు ఉత్తమమైనది?",
    comparePlantix: "ప్లాంటిక్స్ కేవలం తెగుళ్లను మాత్రమే గుర్తిస్తుంది, కానీ పంటలను అమ్ముకునే మార్కెట్ సదుపాయం కల్పించదు.",
    compareCropIn: "క్రాప్ఇన్ కేవలం పెద్ద సంస్థలకు మాత్రమే అనుకూలమైనది, సామాన్య రైతులకు దీని ఫీచర్లు చాల క్లిష్టంగా ఉంటాయి.",
    compareAgriApp: "చాలా వరకు యాప్స్ లో స్థానిక భాషా వాయిస్ అసిస్టెంట్ లేదు మరియు చిక్కుల్లో ఉన్న రైతులకు ప్రోత్సాహం లభించదు.",
    ourSuccess: "మా నిజమైన సామాజిక మార్పు - 1,120 కి పైగా గ్రామాలలో",
    joinWaitlist: "మార్కెట్ వేచి ఉండే జాబితాలో చేరండి",
    emailPlaceholder: "మొబైల్ నంబర్ లేదా ఈమెయిల్ నమోదు చేయండి",
    successAlert: "రిజిస్ట్రేషన్ విజయవంతమైంది! స్మార్ట్ వ్యవసాయ విప్లవానికి స్వాగతం.",
    confidLevel: "నిర్ధారణ ఖచ్చితత్వం",
    severityLevel: "ప్రమాద తీవ్రత స్థాయి",
    organicRemedy: "సేంద్రియ నివారణ పద్ధతులు",
    chemicalRemedy: "రసాయన నియంత్రణ చర్యలు",
    preventionSteps: "నివారణ కార్యాచరణ ప్రణాళిక"
  },
  Hindi: {
    heroTitle: "एआई तकनीक से भारत के किसानों का सशक्तिकरण",
    heroSub: "बिचौलियों का अंत करें, फसलों की बीमारियों का तुरंत निदान करें, सटीक मौसम रिपोर्ट प्राप्त करें और सीधे खरीदारों को फसल बेचें।",
    getStarted: "किसान सेवा पोर्टल",
    watchDemo: "प्रदर्शन देखें",
    diseaseTab: "फसल डॉक्टर एआई",
    weatherTab: "मौसम समाधान",
    schemesTab: "सरकारी योजनाएं और पीएम-किसान",
    marketTab: "सीधा किसान बाजार",
    communityTab: "किसान संगठन (समुदाय)",
    videosTab: "कृषि गुरुकुल (वीडियो)",
    voiceAssistant: "कृषि AI से बात करें (वॉयस असिस्टेंट)",
    calculator: "उर्वरक मिट्टी कैलकुलेटर",
    dashboard: "कृषि आय-व्यय बहीखाता",
    problemsTitle: "वर्तमान कृषि ऐप्स की कमियां क्या हैं?",
    solutionTitle: "फार्मकेयर कनेक्ट किसानों के लिए क्यों वरदान है?",
    comparePlantix: "प्लांटिक्स सिर्फ रोगों की पहचान करता है पर फसल बेचने के समय किसान को बिचौलियों के भरोसे छोड़ देता है।",
    compareCropIn: "क्रॉपइन बहुत महंगा और जटिल है, जिसे गांवों के साधारण किसान चलाने में असमर्थ महसूस करते हैं।",
    compareAgriApp: "अन्य ऐप्स में न तो कोई आसान बोलचाल वाली वॉयस तकनीक है न ही संकटग्रस्त किसानों के लिए कोई संबल है।",
    ourSuccess: "देशभर के 1,120 गांवों और हजारों खुशहाल किसानों का भरोसा",
    joinWaitlist: "मुफ़्त सीधे बाज़ार ऐक्सेस सूची में शामिल हों",
    emailPlaceholder: "अपना मोबाइल नंबर या ईमेल दर्ज करें",
    successAlert: "सफलतापूर्वक पंजीकरण हो गया! डिजिटल कृषि क्रांति में आपका स्वागत है।",
    confidLevel: "निदान सटीकता दर",
    severityLevel: "खतरे की भयावहता",
    organicRemedy: "प्राकृतिक जैविक उपचार",
    chemicalRemedy: "चिकित्सीय कीटनाशक दिशानिर्देश",
    preventionSteps: "भविष्य के सुरक्षात्मक उपाय"
  },
  Kannada: {
    heroTitle: "AI ತಂತ್ರಜ್ಞಾನ ದೊಂದಿಗೆ ರೈತರ ಸಬಲೀಕರಣ",
    heroSub: "ಮಧ್ಯವರ್ತಿಗಳ ಹಾವಳಿ ತಪ್ಪಿಸಿ, ಬೆಳೆ ರೋಗಗಳನ್ನು ತಕ್ಷಣ ಪತ್ತೆಹಚ್ಚಿ, ಕೃಷಿ ಹವಾಮಾನ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ ಮತ್ತು ನೇರವಾಗಿ ಖರೀದಿದಾರರಿಗೆ ಮಾರಾಟ ಮಾಡಿ.",
    getStarted: "ರೈತ ಪೋರ್ಟಲ್ ಪ್ರಾರಂಭಿಸಿ",
    watchDemo: "ಡೆಮೊ ವೀಕ್ಷಿಸಿ",
    diseaseTab: "ಬೆಳೆ ವೈದ್ಯ AI",
    weatherTab: "ಹವಾಮಾನ ಮಾಹಿತಿ",
    schemesTab: "ಯೋಜನೆಗಳು & PM-Kisan",
    marketTab: "ನೇರ ಮಾರುಕಟ್ಟೆ",
    communityTab: "ರೈತ ಸಂಘಟನೆ (ಫೋರಮ್)",
    videosTab: "ಕೃಷಿ ಗುರುಕುಲ (ವಿಡಿಯೋಗಳು)",
    voiceAssistant: "ಕೃಷಿ AI ಜೊತೆ ಮಾತನಾಡಿ (ವಾಯ್ಸ್ ಚಾಟ್)",
    calculator: "ಗೊಬ್ಬರ ಮತ್ತು ಮಣ್ಣಿನ ಲೆಕ್ಕಾಚಾರ",
    dashboard: "ಕೃಷಿ ಹಣಕಾಸು ನಿರ್ವಹಣೆ",
    problemsTitle: "ಇತರ ಕೃಷಿ ಅಪ್ಲಿಕೇಶನ್‌ಗಳ ವೈಫಲ್ಯಕ್ಕೆ ಕಾರಣಗಳೇನು?",
    solutionTitle: "ಫಾರ್ಮ್‌ಕೇರ್ ಕನೆಕ್ಟ್ ರೈತರ ಕಲ್ಯಾಣಕ್ಕೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
    comparePlantix: "ಪ್ಲಾಂಟಿಕ್ಸ್ ಕೇವಲ ರೋಗ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ, ಆದರೆ ಮಾರುಕಟ್ಟೆ ಸಂಪರ್ಕ ಕಲ್ಪಿಸುವುದಿಲ್ಲ.",
    compareCropIn: "ಕ್ರಾಪ್‌ಇನ್ ವೆಚ್ಚ ದುಬಾರಿ ಮತ್ತು ಸಾಮಾನ್ಯ ರೈತರಿಗೆ ಇದು ಬಳಸಲು ಅತ್ಯಂತ ತೊಂದರೆದಾಯಕವಾಗಿದೆ.",
    compareAgriApp: "ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಇಲ್ಲ ಮತ್ತು ನಷ್ಟ ಇತ್ಯಾದಿಗಳಿಂದ ಸಂಕಷ್ಟಕ್ಕೊಳಗಾದ ರೈತರಿಗೆ ಯಾವುದೇ ಮಾನಸಿಕ ಧೈರ್ಯ ತುಂಬುವುದಿಲ್ಲ.",
    ourSuccess: "1,120 ಕ್ಕೂ ಹೆಚ್ಚು ಗ್ರಾಮಗಳಲ್ಲಿ ನಾವು ಸೃಷ್ಟಿಸಿದ ಕ್ರಾಂತಿಕಾರಿ ಬದಲಾವಣೆ",
    joinWaitlist: "ಉಚಿತ ನೇರ ಮಾರುಕಟ್ಟೆ ಪಟ್ಟಿಗೆ ಸೇರಿ",
    emailPlaceholder: "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
    successAlert: "ನೋಂದಣಿ ಪೂರ್ಣಗೊಂಡಿದೆ! ಆಧುನಿಕ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಲೋಕಕ್ಕೆ ಸ್ವಾಗತ.",
    confidLevel: "ಪತ್ತೆಹಚ್ಚಿದ ಖಚಿತತೆ",
    severityLevel: "ರೋಗದ ತೀವ್ರತೆಯ ಮಟ್ಟ",
    organicRemedy: "ಸಾವಯವ ಪರಿಹಾರಗಳು",
    chemicalRemedy: "ನಿಯಂತ್ರಿತ ರಾಸಾಯನಿಕ ವಿಧಿವಿಧಾನಗಳು",
    preventionSteps: "ಮುಂಜಾಗ್ರತಾ ಕ್ರಮಗಳು"
  },
  Malayalam: {
    heroTitle: "എഐ സാങ്കേതികതയിലൂടെ കർഷകർക്ക് പുതിയ കരുത്ത്",
    heroSub: "ഇടനിലക്കാരെ ഒഴിവാക്കൂ, വിളനാശ രോഗങ്ങൾ ഉടനടി കണ്ടെത്തൂ, കൃത്യമായ പ്രാദേശിക കാലാവസ്ഥ അറിയിപ്പുകൾ നേടൂ, വൻകിട വാങ്ങലുകാർക്ക് നേരിട്ട് വിൽക്കൂ.",
    getStarted: "കർഷക പോർട്ടൽ തുറക്കൂ",
    watchDemo: "ഡെമോ കാണുക",
    diseaseTab: "ക്രോപ്പ് ഡോക്ടർ AI",
    weatherTab: "കാലാവസ്ഥാ വിവരങ്ങൾ",
    schemesTab: "കേന്ദ്ര പദ്ധതികൾ & PM-Kisan",
    marketTab: "നേരിട്ടുള്ള വിപണി",
    communityTab: "കർഷക കൂട്ടായ്മ (ഫോറം)",
    videosTab: "കാർഷിക ഗുരുകുലം (വീഡിയോകൾ)",
    voiceAssistant: "കൃഷി AI-യോട് സംസാരിക്കൂ (വോയ്‌സ് ചാറ്റ്)",
    calculator: "വളപ്രയോഗ കണക്കുകൂട്ടലുകൾ",
    dashboard: "കാർഷിക ബജറ്റ് ആസൂത്രണം",
    problemsTitle: "ഇതര കൃഷി ആപ്പുകളുടെ പോരായ്മകൾ എന്തൊക്കെയാണ്?",
    solutionTitle: "ഫാംകെയർ കണക്ട് എപ്രകാരം കർഷകനെ രക്ഷിക്കുന്നു?",
    comparePlantix: "പ്ലാന്റിക്സ് രോഗനിർണയം നടത്തുന്നുണ്ടെങ്കിലും വിപണന സാധ്യതകൾക്ക് യാതൊരു പിന്തുണയും കർഷകർക്ക് നൽകുന്നില്ല.",
    compareCropIn: "കമ്പനികളെ ലക്ഷ്യമിട്ടുള്ളതാണ് ക്രാപ്പ്-ഇൻ, കൂടിയ ലൈസൻസ് തുകയും സാധാരണക്കാർക്ക് ഉപയോഗിക്കാൻ പ്രയാസമുള്ളതുമാണ്.",
    compareAgriApp: "വോയ്സ് നിർദ്ദേശങ്ങൾ ഇല്ല, കൂടാതെ കടക്കെണിയിലായ കർഷകർക്ക് മാനസിക പ്രചോദനം നൽകുവാൻ ഇവയൊന്നും പര്യാപ്തമല്ല.",
    ourSuccess: "1,120-ലധികം ശാക്തീകരിക്കപ്പെട്ട ഗ്രാമങ്ങളിൽ ഞങ്ങളുടെ സാമൂഹ്യ മുന്നേറ്റം",
    joinWaitlist: "സൗജന്യ വിപണി മുൻഗണനാ ലിസ്റ്റിൽ ചേരുക",
    emailPlaceholder: "മൊബൈൽ നമ്പറോ ഇമെയിലോ നൽകുക",
    successAlert: "രജിസ്ട്രേഷൻ വിജയകരമായി പൂർത്തിയായി! പുത്തൻ സ്മാർട്ട് കൃഷി രീതിയിലേക്ക് സ്വാഗതം.",
    confidLevel: "നിർണ്ണയ കൃത്യത",
    severityLevel: "രോഗ ബാധയുടെ തീവ്രത",
    organicRemedy: "ജൈവ രീതിയിലുള്ള പ്രതിവിധികൾ",
    chemicalRemedy: "നിയന്ത്രിത രാസപ്രയോഗ നിർദ്ദേശങ്ങൾ",
    preventionSteps: "പ്രതിരോധ മാർഗ്ഗങ്ങൾ"
  }
};


// 2. High-Fidelity Pre-loaded Crop Disease Pathology Samples for testing
export const CROP_SAMPLES = [
  {
    id: "sample1",
    cropName: "Potato (Solanum tuberosum)",
    disease: "Late Blight (Phytophthora infestans)",
    imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
    dummyBase64: "late_blight_potato_foliage_base64_replicated"
  },
  {
    id: "sample2",
    cropName: "Tomato (Solanum lycopersicum)",
    disease: "Leaf Curl Virus (Whitefly transmitted)",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80",
    dummyBase64: "tomato_yellow_leaf_curl_virus_base64_replicated"
  },
  {
    id: "sample3",
    cropName: "Rice Paddy (Oryza sativa)",
    disease: "Blast Fungus (Magnaporthe oryzae)",
    imageUrl: "https://images.unsplash.com/photo-1536882240095-0379873feb4e?auto=format&fit=crop&w=600&q=80",
    dummyBase64: "rice_blast_magnaporthe_oryzae_base64_replicated"
  },
  {
    id: "sample4",
    cropName: "Cotton (Gossypium)",
    disease: "Boll Rot & Leaf Spot (Alternaria)",
    imageUrl: "https://images.unsplash.com/photo-1594489428233-a3d242136e05?auto=format&fit=crop&w=600&q=80",
    dummyBase64: "cotton_leaf_spot_alternaria_base64_replicated"
  }
];


// 3. Simulated Near Real-Time P2P Marketplace
export const INITIAL_MARKETPLACE: MarketplaceItem[] = [
  {
    id: "item1",
    cropName: "Premium Sona Masuri Rice Paddy",
    quantity: "4.5 Tons",
    farmerName: "Chandra Shekhar Rao",
    location: "Kurnool, Andhra Pradesh",
    listedPrice: 28, // Per Kg
    marketAveragePrice: 24,
    buyersMatchedCount: 8,
    demandLevel: "High",
    images: "https://images.unsplash.com/photo-1536882240095-0379873feb4e?auto=format&fit=crop&w=150&q=80",
    category: "Grains"
  },
  {
    id: "item2",
    cropName: "Red Dry Guntur Chilli (Teja Special)",
    quantity: "1.2 Tons",
    farmerName: "Mallesham Goud",
    location: "Warangal, Telangana",
    listedPrice: 195,
    marketAveragePrice: 172,
    buyersMatchedCount: 14,
    demandLevel: "High",
    images: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=150&q=80",
    category: "Spices"
  },
  {
    id: "item3",
    cropName: "Organic Alphonsa Mangoes",
    quantity: "800 Kgs",
    farmerName: "Venkatesh Gowda",
    location: "Kolar, Karnataka",
    listedPrice: 85,
    marketAveragePrice: 72,
    buyersMatchedCount: 5,
    demandLevel: "Medium",
    images: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=150&q=80",
    category: "Fruits"
  },
  {
    id: "item4",
    cropName: "Ooty Mountain White Potato",
    quantity: "2.5 Tons",
    farmerName: "Anbalagan Swamy",
    location: "Ooty, Tamil Nadu",
    listedPrice: 32,
    marketAveragePrice: 29,
    buyersMatchedCount: 11,
    demandLevel: "Stable",
    images: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=150&q=80",
    category: "Vegetables"
  }
];


// 4. Initial Expert Agronomist Community Threads
export const INITIAL_THREADS: CommunityThread[] = [
  {
    id: "thread1",
    author: "Ramanan Nair (Wayanad, Kerala)",
    title: "How to prepare super powerful organic Panchagavya compost at home?",
    content: "Our organic pepper values have doubled in direct exports since replacing high chemical inputs with native cattle slurry compost. Can experts verify the exact ratios of honey/ghee dilution?",
    votes: 48,
    category: "Organic Farming",
    timestamp: "2 hours ago",
    replies: [
      {
        author: "Dr. K. Swaminathan (Agronomist, TNAU)",
        role: "Expert Scientist",
        content: "Outstanding question! The classic ratio is 5 kg fresh cow dung, 3 liters cow urine, 2 liters cow milk, 2 liters curd, 250g ghee, 500g honey or jaggery, and 3 liters sugarcane juice. Mix thoroughly twice daily. Ready in 18 days. Dilute 3% (300ml in 10L water) and spray.",
        timestamp: "1 hour ago"
      },
      {
        author: "Subramaniam S.",
        role: "Progressive Farmer",
        content: "I can verify this! We saw a massive rise in leaf width and resistance to root beetles within 2 sprays on our cardamom plots.",
        timestamp: "30 mins ago"
      }
    ]
  },
  {
    id: "thread2",
    author: "Satpreet Singh (Sangrur, Punjab)",
    title: "Urgent: Yellow Rust threat spotted in surrounding wheat acreage",
    content: "Winds from the foothills has brought humid conditions. Should I dry spray propiconazole preventatively now or rely on native neem spray extracts? Weather tab shows 40% rain coming.",
    votes: 31,
    category: "Pest Alert",
    timestamp: "5 hours ago",
    replies: [
      {
        author: "Dr. Amrit Singh (PAU Ext Director)",
        role: "Expert Scientist",
        content: "Do NOT use liquid neem directly if the blast rust has crossed 4% threshold in small stripes. Propiconazole 25 EC (Tilt) at 200ml per acre dissolved in 200L of water is crucial. Spray during clear morning sunshine to ensure bonding before the weather system starts tomorrow.",
        timestamp: "3 hours ago"
      }
    ]
  }
];


// 5. Educational Academic Gurukul Lectures
export const EDUCATIONAL_VIDEOS: VideoTutorial[] = [
  {
    id: "v1",
    title: "No-Till Organic Farming Mastery: High Yield, Zero Debt",
    duration: "14:22",
    views: "24.5K",
    author: "Subhash Palekar Natural Farming Rural Inst.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder embedded beautifully
    description: "Learn how to use deep mulching, bio-fertilizers, and water conservation to secure a rich harvest with absolutely zero chemical investment outlay.",
    category: "Organic Formula",
    likes: 1240
  },
  {
    id: "v2",
    title: "IoT Drip Irrigation Installation for Small Farms Under ₹1,500",
    duration: "18:40",
    views: "18.1K",
    author: "Agro-Bots IIT Madras Innovation Hub",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Step-by-step assembly of automated solar-powered humidity monitoring drip lines using cheap local electronics to save 75% water.",
    category: "Smart Tech",
    likes: 955
  },
  {
    id: "v3",
    title: "Subsidies & Direct Bank Transfers: PM-Kisan Portal Complete Guide",
    duration: "10:15",
    views: "42.0K",
    author: "Ministry of Agriculture Extension",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Detailed step-by-step assistance to verify your Aadhaar linkage, check beneficiary lists, and process pending installments without paying administrative bribes.",
    category: "Govt Schemes",
    likes: 3110
  },
  {
    id: "v4",
    title: "How to Apply for the 4% Interst Kisan Credit Card (KCC) Crop Loan",
    duration: "12:10",
    views: "52.4K",
    author: "NABARD Rural Credit & Finance Office",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Unraveling interest subventions, collateral-free credit scopes up to 1.6 Lakhs, and step-by-step forms with no broker involvement.",
    category: "Crop Loans",
    likes: 5410
  },
  {
    id: "v5",
    title: "Bypassing Broker Commissions: Contracting Directly to Food Chains",
    duration: "09:44",
    views: "33.7K",
    author: "Kisan Sathi Collective Support Network",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Negotiating contracts directly, understanding fair price indices, and enforcing direct buyer payouts to keep 100% crop revenues.",
    category: "No-Middlemen",
    likes: 2900
  },
  {
    id: "v6",
    title: "Fungicide Safety Cautions: Soil and Consumer Toxicity Guide",
    duration: "08:15",
    views: "19.3K",
    author: "National Agronomy Entomological Department",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Understanding safe dilution levels, post-spray waiting periods (Pre-Harvest Interval), and how to avoid heavy chemical remainders on leaves.",
    category: "Field Cautions",
    likes: 1120
  }
];


// 6. Agro-climatic Regions for Weather Prediction
export const REGIONS_DB = [
  { name: "Deccan Plateau (Dry & Windy)", defaultTemp: 32, defaultHum: 45, defaultCond: "Sunny & Semi-Arid" },
  { name: "Indo-Gangetic Alluvial belt (Warm & Humid)", defaultTemp: 29, defaultHum: 75, defaultCond: "Isolated Thunderstorms" },
  { name: "Western Ghats Mountain zone (Cool & Monsoonal)", defaultTemp: 22, defaultHum: 92, defaultCond: "Torrential Rains" },
  { name: "Coastal Plains (Warm Saline Coastal)", defaultTemp: 30, defaultHum: 85, defaultCond: "Scattered Precipitation" }
];
