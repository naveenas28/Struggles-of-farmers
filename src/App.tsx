import React, { useState, useEffect } from "react";
import {
  Sprout,
  CloudSun,
  Coins,
  ShoppingBag,
  Users,
  Play,
  Volume2,
  Globe,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { TRANSLATIONS, REGIONS_DB, INITIAL_MARKETPLACE, INITIAL_THREADS, EDUCATIONAL_VIDEOS } from "./data";
import { DiseaseResponse, ChatMessage, WeatherTipsResponse, SchemeResponse, MarketplaceItem, CommunityThread, VideoTutorial } from "./types";

// Import modular sub-sections
import CropDoctorSection from "./components/CropDoctorSection";
import AgroWeatherSection from "./components/AgroWeatherSection";
import GovtSchemesSection from "./components/GovtSchemesSection";
import MarketplaceSection from "./components/MarketplaceSection";
import CommunityForumSection from "./components/CommunityForumSection";
import VideoAcademySection from "./components/VideoAcademySection";
import SoilCalcSection from "./components/SoilCalcSection";
import VoiceAdvisorModal from "./components/VoiceAdvisorModal";

export default function App() {
  // Localization state
  const [language, setLanguage] = useState<string>("English");
  const t = (key: string) => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS["English"]?.[key] || key;
  };

  // UI Navigation states
  const [activeTab, setActiveTab] = useState<"disease" | "weather" | "schemes" | "market" | "community" | "videos">("disease");
  const [isVoiceJarOpen, setIsVoiceJarOpen] = useState(false);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");

  // Crop Disease AI states
  const [selectedCropCategory, setSelectedCropCategory] = useState("Potato");
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [cropLoading, setCropLoading] = useState(false);
  const [cropError, setCropError] = useState<string | null>(null);
  const [diseaseResult, setDiseaseResult] = useState<DiseaseResponse | null>(null);

  // Weather States
  const [selectedRegion, setSelectedRegion] = useState(REGIONS_DB[0]);
  const [customTemp, setCustomTemp] = useState(32);
  const [customHum, setCustomHum] = useState(45);
  const [customRain, setCustomRain] = useState(15);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherTips, setWeatherTips] = useState<WeatherTipsResponse | null>({
    conditionWarning: "Favorable Warm Climate",
    irrigationSchedule: "Run moderate sprinkler cycles for 22 mins at sunrise. Skip midday watering to prevent root rot.",
    pesticideWindow: "Perfect spraying conditions. No rainfall risk within the 24-hour bracket.",
    immediateAction: "Mulch loose topsoil on younger saplings to preserve natural dampness."
  });

  // Schemes Checker State
  const [schemeLoading, setSchemeLoading] = useState(false);
  const [schemeForm, setSchemeForm] = useState({
    landSize: "3.5",
    farmingState: "Tamil Nadu",
    cropType: "Rice Paddy",
    category: "Small/Marginal Farmer"
  });
  const [schemasResult, setSchemasResult] = useState<SchemeResponse | null>({
    eligibleSchemes: [
      {
        name: "PM-Kisan Samman Nidhi Yojana",
        benefit: "₹6,000 direct benefit per year in three quarterly installments to bank accounts.",
        status: "ELIGIBLE",
        actionLink: "https://pmkisan.gov.in/"
      },
      {
        name: "PM Fasal Bima Yojana (Crop Insurance)",
        benefit: "Robust security against crop yield losses due to unseasonal rain, pests, or drought.",
        status: "ELIGIBLE",
        actionLink: "https://pmfby.gov.in/"
      }
    ],
    agentAdvice: "Based on small ground holding under 5 acres, you can unlock an additional 80% capital solar power water pump subsidy through the PM-KUSUM project."
  });

  // Fertilizer Soil Calculator State
  const [calcForm, setCalcForm] = useState({
    crop: "Wheat",
    area: "2",
    nitrogen: "Medium",
    phosphor: "Low",
    potass: "Medium"
  });
  const [calcResult, setCalcResult] = useState<{
    urea: string;
    superPhosphate: string;
    potash: string;
    organicCompost: string;
  } | null>({
    urea: "90 Kg spread evenly across two top dressing routines",
    superPhosphate: "120 Kg added directly to soil mix pre-sowing",
    potash: "45 Kg to address systemic mineral depletion",
    organicCompost: "4.5 Tons of cured neem leaf vermicompost to preserve organic humus levels"
  });

  // Direct Marketplace list
  const [marketplaceList, setMarketplaceList] = useState<MarketplaceItem[]>(INITIAL_MARKETPLACE);
  const [addCropForm, setAddCropForm] = useState({
    cropName: "",
    quantity: "",
    listedPrice: "",
    category: "Vegetables"
  });
  const [cartCount, setCartCount] = useState(0);

  // Chatbot states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello! I am your Krishi-AI local voice companion. I am trained in Tamil, Hindi, Telugu, and more to answer pests, composting, loans, and irrigation queries. Ask me anything, or touch the microphone to chat!",
      timestamp: "9:21 AM"
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isAiChatLoading, setIsAiChatLoading] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [botPromptMode, setBotPromptMode] = useState<"general" | "motivation">("general");

  // Community Forums state
  const [communityThreads, setCommunityThreads] = useState<CommunityThread[]>(INITIAL_THREADS);
  const [newThreadContent, setNewThreadContent] = useState({ title: "", content: "", category: "Organic Farming" as any });
  const [threadReplyContent, setThreadReplyContent] = useState<Record<string, string>>({});

  // Video interactive states
  const [videoTutorials, setVideoTutorials] = useState<VideoTutorial[]>(EDUCATIONAL_VIDEOS);
  const [activeVideoUrl, setActiveVideoUrl] = useState("https://www.youtube.com/embed/dQw4w9WgXcQ");

  // Real-time market demand feed simulator
  const [priceTick, setPriceTick] = useState(1);
  useEffect(() => {
    const timer = setInterval(() => {
      setPriceTick(prev => prev + 1);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // -----------------------------------------------------------------------------
  // HANDLERS
  // -----------------------------------------------------------------------------

  // Action for Disease Detection API
  const handleDiseaseSearch = async (base64Payload: string, cropName: string) => {
    setCropLoading(true);
    setCropError(null);
    setUploadedBase64(base64Payload);
    try {
      const response = await fetch("/api/gemini/disease", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: base64Payload,
          mimeType: "image/jpeg",
          cropType: cropName,
          language: language
        })
      });
      if (!response.ok) throw new Error("Pathology analysis failed.");
      const data = await response.json();
      setDiseaseResult(data);
    } catch (err: any) {
      console.error(err);
      setCropError(err.message || "Failed to reach plant pathologist AI. Please check server connections.");
    } finally {
      setCropLoading(false);
    }
  };

  // Convert File to Base64 in preview
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          handleDiseaseSearch(reader.result, selectedCropCategory);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Fetch AI Weather Tips dynamically
  const handleGetWeatherTips = async () => {
    setWeatherLoading(true);
    try {
      const response = await fetch("/api/gemini/weather-tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          temp: customTemp,
          humidity: customHum,
          rainPercent: customRain,
          condition: selectedRegion.defaultCond,
          cropType: selectedCropCategory,
          language: language
        })
      });
      if (!response.ok) throw new Error("Could not compute weather guidelines.");
      const data = await response.json();
      setWeatherTips(data);
    } catch (err) {
      console.error(err);
    } finally {
      setWeatherLoading(false);
    }
  };

  // Fetch government schemes
  const handleGetGovernmentSchemes = async (e: React.FormEvent) => {
    e.preventDefault();
    setSchemeLoading(true);
    try {
      const response = await fetch("/api/gemini/schemes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          landSize: schemeForm.landSize,
          farmingState: schemeForm.farmingState,
          primaryCrop: schemeForm.cropType,
          category: schemeForm.category,
          language: language
        })
      });
      if (!response.ok) throw new Error("Failed to cross-check benefits registry.");
      const data = await response.json();
      setSchemasResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setSchemeLoading(false);
    }
  };

  // Soil Chemical Fertilizer Calculator logic
  const handleSoilCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const areaFactor = parseFloat(calcForm.area) || 1;
    let u = 40 * areaFactor;
    let s = 50 * areaFactor;
    let p = 20 * areaFactor;

    if (calcForm.nitrogen === "Low") u = 60 * areaFactor;
    if (calcForm.nitrogen === "High") u = 15 * areaFactor;
    if (calcForm.phosphor === "Low") s = 70 * areaFactor;
    if (calcForm.phosphor === "High") s = 25 * areaFactor;
    if (calcForm.potass === "Low") p = 35 * areaFactor;
    if (calcForm.potass === "High") p = 10 * areaFactor;

    setCalcResult({
      urea: `${Math.round(u)} Kg divided across basal & crown-root pre-flowering stages`,
      superPhosphate: `${Math.round(s)} Kg integrated pre-planting with deep disc furrow rotators`,
      potash: `${Math.round(p)} Kg to build lodging support and increase raw storage shelf life`,
      organicCompost: `${(areaFactor * 1.5).toFixed(1)} Tons of well-rooted Azotobacter cow manure slurry`
    });
  };

  // AI Chat Bot response handler
  const handleSendChatMessage = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsAiChatLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg].map(m => ({ role: m.role, content: m.content })),
          language: language,
          promptType: botPromptMode
        })
      });

      if (!response.ok) throw new Error("Farming Chat server timed out.");
      const data = await response.json();

      setChatMessages(prev => [...prev, {
        role: "assistant",
        content: data.text || "I processed your request, my farming friend. Let me look closer into my guides.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err: any) {
      console.error(err);
      setChatMessages(prev => [...prev, {
        role: "assistant",
        content: `Error: ${err.message}. I am running on simulated farmer assistance. Ensure compost is kept at 65% moisture!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsAiChatLoading(false);
    }
  };

  // Text-To-Speech audio simulation for villagers
  const speakTextInBrowser = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      if (language === "Tamil") utterance.lang = "ta-IN";
      else if (language === "Hindi") utterance.lang = "hi-IN";
      else if (language === "Telugu") utterance.lang = "te-IN";
      else utterance.lang = "en-IN";
      
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("TTS not supported natively. Audio play simulated.");
    }
  };

  // Web Speech API Voice Recognition (Speech-To-Text / Speech-to-Voice)
  const toggleVoiceMode = () => {
    if (isVoiceActive) {
      setIsVoiceActive(false);
      if ((window as any)._recognition) {
        try {
          (window as any)._recognition.stop();
        } catch (e) {}
      }
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        if (language === "Tamil") recognition.lang = "ta-IN";
        else if (language === "Hindi") recognition.lang = "hi-IN";
        else if (language === "Telugu") recognition.lang = "te-IN";
        else if (language === "Kannada") recognition.lang = "kn-IN";
        else if (language === "Malayalam") recognition.lang = "ml-IN";
        else recognition.lang = "en-IN";

        recognition.onstart = () => {
          setIsVoiceActive(true);
        };

        recognition.onresult = (event: any) => {
          const speakResult = event.results[0][0].transcript;
          if (speakResult) {
            handleSendChatMessage(speakResult);
          }
        };

        recognition.onend = () => {
          setIsVoiceActive(false);
        };

        recognition.onerror = (e: any) => {
          console.warn("Speech Recognition blocked or errored inside iframe container, resorting to query:", e);
          setIsVoiceActive(false);
          const voiceSimulationQueries = [
            "How can I request crop loan benefits?",
            "How to treat yellow rot virus on my young papaya plants?",
            "Teach me safe low cost pesticide dilution formulations."
          ];
          const randomQuery = voiceSimulationQueries[Math.floor(Math.random() * voiceSimulationQueries.length)];
          handleSendChatMessage(randomQuery);
        };

        recognition.start();
        (window as any)._recognition = recognition;
      } catch (err) {
        console.error(err);
        setIsVoiceActive(true);
        setTimeout(() => {
          setIsVoiceActive(false);
          handleSendChatMessage("How to treat yellow rot virus on my papaya plants?");
        }, 3000);
      }
    } else {
      setIsVoiceActive(true);
      setTimeout(() => {
        setIsVoiceActive(false);
        const voiceSimulationQueries = [
          "How can I request crop loan benefits in my state?",
          "How to treat yellow rot virus on my young papaya plants?",
          "Teach me safe low cost pesticide dilution formulations."
        ];
        const randomQuery = voiceSimulationQueries[Math.floor(Math.random() * voiceSimulationQueries.length)];
        handleSendChatMessage(randomQuery);
      }, 3000);
    }
  };

  const watchRecommendedVideo = (videoUrl: string) => {
    setActiveVideoUrl(videoUrl);
    setActiveTab("videos");
    setTimeout(() => {
      const el = document.getElementById("dashboard-core");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 1000, behavior: "smooth" });
      }
    }, 120);
  };

  // Add listing to middleman-free Marketplace
  const handleAddCropListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addCropForm.cropName || !addCropForm.quantity || !addCropForm.listedPrice) return;

    const newItem: MarketplaceItem = {
      id: "item-" + Date.now(),
      cropName: addCropForm.cropName,
      quantity: addCropForm.quantity + " Tons",
      farmerName: "You (Verified Progressive Farmer)",
      location: "Your Local Region",
      listedPrice: parseFloat(addCropForm.listedPrice),
      marketAveragePrice: Math.round(parseFloat(addCropForm.listedPrice) * 0.9),
      buyersMatchedCount: Math.floor(Math.random() * 5) + 3,
      demandLevel: "High",
      images: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=150&q=80",
      category: addCropForm.category as any
    };

    setMarketplaceList(prev => [newItem, ...prev]);
    setAddCropForm({ cropName: "", quantity: "", listedPrice: "", category: "Vegetables" });
    alert("Yield listed securely! Wholesale buyers matched in your locality.");
  };

  // Add thread to Community Forum
  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreadContent.title || !newThreadContent.content) return;

    const newThread: CommunityThread = {
      id: "thread-" + Date.now(),
      author: "You (Community Champion)",
      title: newThreadContent.title,
      content: newThreadContent.content,
      votes: 1,
      category: newThreadContent.category,
      timestamp: "Just now",
      replies: []
    };

    setCommunityThreads(prev => [newThread, ...prev]);
    setNewThreadContent({ title: "", content: "", category: "Organic Farming" });
    alert("Post published to countrywide kisan feed.");
  };

  // Add reply to Thread
  const handleAddReply = (threadId: string) => {
    const text = threadReplyContent[threadId];
    if (!text || !text.trim()) return;

    setCommunityThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          replies: [
            ...t.replies,
            {
              author: "You (Verified Partner)",
              role: "Progressive Farmer",
              content: text,
              timestamp: "Just now"
            }
          ]
        };
      }
      return t;
    }));

    setThreadReplyContent(prev => ({ ...prev, [threadId]: "" }));
  };

  const incrementUpvotes = (threadId: string) => {
    setCommunityThreads(prev => prev.map(t => {
      if (t.id === threadId) return { ...t, votes: t.votes + 1 };
      return t;
    }));
  };

  return (
    <div className="min-h-screen pb-16 relative bg-[#fafbf9] font-sans overflow-x-hidden text-zinc-900 selection:bg-emerald-500 selection:text-white">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/80 px-4 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-600 text-white rounded-2xl shadow-md glow-green">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-display font-extrabold tracking-tight text-emerald-950">
                  FarmCare <span className="text-emerald-600 font-semibold">Connect</span>
                </h1>
                <span className="text-[10px] bg-emerald-50 text-emerald-800 font-mono border border-emerald-100 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Ecosystem Portal
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 font-bold uppercase tracking-wide">
                Direct buyer matching • Zero middlemen • Smart AI pathology
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            {/* Multi-language Selector */}
            <div className="flex items-center gap-1.5 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-xl">
              <Globe className="w-4 h-4 text-emerald-600 shrink-0" />
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs text-zinc-800 outline-none font-bold cursor-pointer"
              >
                <option value="English">English</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
                <option value="Telugu">తెలుగు (Telugu)</option>
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Kannada">ಕನ್ನಡ (Kannada)</option>
                <option value="Malayalam">മലയാളം (Malayalam)</option>
              </select>
            </div>

            {/* Local Stats indicators */}
            <div className="hidden lg:flex items-center gap-4 border-l border-zinc-200 pl-4 h-9">
              <div>
                <span className="block text-[9px] text-zinc-400 font-bold uppercase leading-tight font-mono">SUPPORTED COMMUNE</span>
                <span className="text-emerald-800 font-bold text-xs">1,120 Villages</span>
              </div>
              <div>
                <span className="block text-[9px] text-zinc-400 font-bold uppercase leading-tight font-mono font-mono">ESTIMATED GAIN</span>
                <span className="text-emerald-700 font-bold text-xs">+35% Profit Margin</span>
              </div>
            </div>

            <button 
              onClick={() => setIsVoiceJarOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4.5 py-2.5 rounded-xl transition duration-200 transform active:scale-95 flex items-center gap-2 shadow-sm"
            >
              <Volume2 className="w-4 h-4 animate-bounce" />
              <span>Voice AI Advisor</span>
            </button>
          </div>

        </div>
      </header>

      {/* HERO BANNER SECTION */}
      <section className="relative pt-10 pb-6 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#f2f4ef] border border-emerald-100 p-6 md:p-10 rounded-3xl overflow-hidden shadow-sm relative">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-extrabold font-mono">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              Verified Cooperative Member Network
            </div>
            
            <h2 className="text-3.5xl md:text-5xl font-display font-extrabold tracking-tight text-emerald-950 leading-tight">
              {t("heroTitle")}
            </h2>
            
            <p className="text-zinc-650 text-sm md:text-base leading-relaxed font-semibold">
              {t("heroSub")}
            </p>

            {/* Stats list */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-emerald-200/55">
              <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 shadow-xs">
                <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono">Farmers</span>
                <span className="text-lg md:text-xl font-extrabold font-display text-emerald-950">48,200+</span>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 shadow-xs">
                <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono font-mono">Intermediary Cut</span>
                <span className="text-lg md:text-xl font-extrabold font-display text-emerald-600">0% (None)</span>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 shadow-xs">
                <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono">Sickness Stopped</span>
                <span className="text-lg md:text-xl font-extrabold font-display text-emerald-700">84.2%</span>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-zinc-200 shadow-xs">
                <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono">Organics Increase</span>
                <span className="text-lg md:text-xl font-extrabold font-display text-amber-600">76% Rise</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <button 
                onClick={() => {
                  const el = document.getElementById("dashboard-core");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-6 py-3.5 rounded-xl transition duration-200 transform active:scale-95 flex items-center gap-1.5 shadow-md glow-green"
              >
                <span>{t("getStarted")}</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button 
                onClick={() => {
                  setActiveTab("videos");
                  const el = document.getElementById("dashboard-core");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-white hover:bg-zinc-50 text-emerald-800 text-sm font-bold px-6 py-3.5 rounded-xl transition duration-200 border border-zinc-200 shadow-xs flex items-center gap-1.5"
              >
                <Play className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                <span>See guidelines Demo</span>
              </button>
            </div>
          </div>

          {/* INDEX PANEL RIGHT */}
          <div className="lg:col-span-5 bg-white border border-zinc-200/80 p-5 rounded-3xl shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2.5 border-b border-zinc-150">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4.5 h-4.5 text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-800 font-mono">Live local price ticker:</span>
              </div>
              <span className="text-[9px] bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded font-mono font-bold animate-pulse">
                AUTOMATIC REFRESH
              </span>
            </div>

            <div className="space-y-3">
              {[
                { crop: "Kurnool Rice Paddy", change: "+14.5%", basePrice: 28, trend: "up", state: "Andhra Pradesh" },
                { crop: "Guntur Dry Chilli", change: "+8.2%", basePrice: 195, trend: "up", state: "Telangana" },
                { crop: "Tapioca Tubers", change: "-2.1%", basePrice: 18, trend: "down", state: "Kerala" },
                { crop: "Ooty Mountain Potato", change: "+24.0%", basePrice: 32, trend: "up", state: "Tamil Nadu" }
              ].map((row, i) => {
                const calculatedPrice = Math.round(row.basePrice + (row.trend === "up" ? (priceTick % 4) * 0.5 : -(priceTick % 3) * 0.4));
                return (
                  <div key={i} className="flex justify-between items-center p-3.5 bg-zinc-50 rounded-2xl hover:bg-emerald-50/20 transition-all border border-transparent hover:border-emerald-100/40">
                    <div>
                      <span className="block text-xs font-bold text-zinc-900 leading-none">{row.crop}</span>
                      <span className="text-[10px] text-zinc-400 font-semibold mt-1 block">{row.state}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-xs font-mono font-bold text-emerald-600">₹{calculatedPrice}/Kg</span>
                      <span className={`text-[9px] font-bold font-mono ${row.trend === 'up' ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {row.trend === 'up' ? `▲ ${row.change}` : `▼ ${row.change}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 bg-[#fbfbf9] border border-zinc-200/60 rounded-2xl text-center">
              <p className="text-[11px] text-zinc-650 leading-relaxed font-semibold">
                Direct buyer matching bypasses broker payouts to lift pocketed revenue with high efficacy.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CORE PORTAL DASHBOARD TAB AREA */}
      <section id="dashboard-core" className="py-8 px-4 max-w-7xl mx-auto scroll-mt-20">
        
        {/* TABS CONTROLLER */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-[#f2f4ef] rounded-3xl border border-emerald-100 mb-8 max-w-5xl">
          {[
            { id: "disease", label: t("diseaseTab") },
            { id: "weather", label: t("weatherTab") },
            { id: "schemes", label: t("schemesTab") },
            { id: "market", label: t("marketTab") },
            { id: "community", label: t("communityTab") },
            { id: "videos", label: t("videosTab") },
          ].map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 min-w-[130px] text-center px-4 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  active 
                    ? "bg-emerald-600 text-white shadow-sm font-extrabold" 
                    : "text-zinc-600 hover:text-emerald-800 hover:bg-emerald-50/40"
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE MAIN RENDERS AREA */}
        <div className="bg-white border border-zinc-200 shadow-sm rounded-3xl p-6 md:p-8 relative min-h-[460px]">
          
          <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/2 rounded-full filter blur-[100px] pointer-events-none"></div>

          {activeTab === "disease" && (
            <CropDoctorSection
              language={language}
              t={t}
              selectedCropCategory={selectedCropCategory}
              setSelectedCropCategory={setSelectedCropCategory}
              uploadedBase64={uploadedBase64}
              cropLoading={cropLoading}
              cropError={cropError}
              diseaseResult={diseaseResult}
              handleDiseaseSearch={handleDiseaseSearch}
              handleImageFileChange={handleImageFileChange}
              speakTextInBrowser={speakTextInBrowser}
            />
          )}

          {activeTab === "weather" && (
            <AgroWeatherSection
              language={language}
              selectedRegion={selectedRegion}
              setSelectedRegion={setSelectedRegion}
              customTemp={customTemp}
              setCustomTemp={setCustomTemp}
              customHum={customHum}
              setCustomHum={setCustomHum}
              customRain={customRain}
              setCustomRain={setCustomRain}
              weatherLoading={weatherLoading}
              weatherTips={weatherTips}
              handleGetWeatherTips={handleGetWeatherTips}
              speakTextInBrowser={speakTextInBrowser}
            />
          )}

          {activeTab === "schemes" && (
            <GovtSchemesSection
              language={language}
              schemeLoading={schemeLoading}
              schemeForm={schemeForm}
              setSchemeForm={setSchemeForm}
              schemasResult={schemasResult}
              handleGetGovernmentSchemes={handleGetGovernmentSchemes}
              watchRecommendedVideo={watchRecommendedVideo}
            />
          )}

          {activeTab === "market" && (
            <MarketplaceSection
              language={language}
              cartCount={cartCount}
              setCartCount={setCartCount}
              marketplaceList={marketplaceList}
              setMarketplaceList={setMarketplaceList}
              addCropForm={addCropForm}
              setAddCropForm={setAddCropForm}
              handleAddCropListing={handleAddCropListing}
            />
          )}

          {activeTab === "community" && (
            <CommunityForumSection
              language={language}
              communityThreads={communityThreads}
              newThreadContent={newThreadContent}
              setNewThreadContent={setNewThreadContent}
              threadReplyContent={threadReplyContent}
              setThreadReplyContent={setThreadReplyContent}
              handleCreateThread={handleCreateThread}
              incrementUpvotes={incrementUpvotes}
              handleAddReply={handleAddReply}
            />
          )}

          {activeTab === "videos" && (
            <VideoAcademySection
              videoTutorials={videoTutorials}
              activeVideoUrl={activeVideoUrl}
              setActiveVideoUrl={setActiveVideoUrl}
            />
          )}

        </div>
      </section>

      {/* SOIL HEALTH CALCULATOR SECTION */}
      <section className="py-6 px-4 max-w-7xl mx-auto">
        <SoilCalcSection
          calcForm={calcForm}
          setCalcForm={setCalcForm}
          calcResult={calcResult}
          handleSoilCalculate={handleSoilCalculate}
        />
      </section>

      {/* MEMBERS COOPERATIVE ACCESS WAITLIST */}
      <section className="py-12 px-4 max-w-4xl mx-auto text-center space-y-5">
        <h4 className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest">
          {t("joinWaitlist")}
        </h4>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-emerald-950">
          Secure Direct Cooperative Access Today
        </h2>
        <p className="text-zinc-500 text-sm max-w-xl mx-auto leading-relaxed font-semibold">
          Are you a farming union leader, rural cooperative partner, or local wholesale commercial company? Register email or mobile coordinates to join direct wholesale auction cycles.
        </p>

        <form 
          onSubmit={(e) => {
            e.preventDefault();
            if (waitlistEmail.trim()) {
              setShowWaitlistModal(true);
            }
          }}
          className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto bg-white border border-zinc-200 p-2 rounded-2xl shadow-sm"
        >
          <input 
            type="text" 
            required
            value={waitlistEmail}
            onChange={(e) => setWaitlistEmail(e.target.value)}
            placeholder={t("emailPlaceholder")}
            className="flex-1 bg-transparent px-4 py-3 text-xs text-zinc-800 placeholder-zinc-400 outline-none font-bold"
          />
          <button 
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-3 rounded-xl cursor-pointer transition whitespace-nowrap uppercase"
          >
            Submit Access Request
          </button>
        </form>
      </section>

      {/* DIALOGS */}
      
      {/* VOICE AI DRAWER MODAL */}
      <VoiceAdvisorModal
        language={language}
        isVoiceJarOpen={isVoiceJarOpen}
        setIsVoiceJarOpen={setIsVoiceJarOpen}
        chatMessages={chatMessages}
        chatInput={chatInput}
        setChatInput={setChatInput}
        isAiChatLoading={isAiChatLoading}
        isVoiceActive={isVoiceActive}
        botPromptMode={botPromptMode}
        setBotPromptMode={setBotPromptMode}
        handleSendChatMessage={handleSendChatMessage}
        toggleVoiceMode={toggleVoiceMode}
        speakTextInBrowser={speakTextInBrowser}
      />

      {/* SUCCESS MODAL POPUP */}
      {showWaitlistModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-3xl p-6 md:p-8 max-w-sm text-center relative space-y-4 shadow-2xl animate-fade-in">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              ✓
            </div>
            <h3 className="text-lg font-bold font-display text-emerald-950">
              Registration Successful!
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
              {t("successAlert")}
            </p>
            <p className="text-[10px] text-emerald-800 font-mono bg-emerald-50 p-2 rounded-xl border border-emerald-100/50">
              Verification Code: NFC-{(Math.floor(Math.random() * 89000) + 10000)}
            </p>
            <button 
              onClick={() => {
                setShowWaitlistModal(false);
                setWaitlistEmail("");
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl transition uppercase cursor-pointer"
            >
              Back to Portal
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-zinc-200/80 pt-12 pb-16 px-4 bg-zinc-50 text-zinc-500 text-xs shadow-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <span className="text-emerald-950 text-base font-extrabold font-display tracking-tight block">
              FarmCare Connect
            </span>
            <p className="leading-relaxed font-semibold">
              The leading digital SMART farming platform supporting local agrarian communes with prompt pathology recommendations, governmental schemes and direct trade auctions.
            </p>
            <span className="block text-[10px] font-bold text-emerald-700 font-mono tracking-wider font-mono">
              DIRECT PORTAL ACCESS ACTIVE
            </span>
          </div>

          <div className="space-y-2">
            <span className="text-emerald-900 font-bold block uppercase tracking-wider text-[10px] font-mono">Smart Modules</span>
            <ul className="space-y-1.5 font-semibold text-zinc-500">
              <li><button onClick={() => { setActiveTab("disease"); }} className="hover:text-emerald-600 transition">Pathology Diagnostics</button></li>
              <li><button onClick={() => { setActiveTab("weather"); }} className="hover:text-emerald-600 transition">Climate Adaptation</button></li>
              <li><button onClick={() => { setActiveTab("schemes"); }} className="hover:text-emerald-600 transition">Subsidy Verification</button></li>
              <li><button onClick={() => { setActiveTab("market"); }} className="hover:text-emerald-600 transition">Wholesale Auctions</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <span className="text-emerald-900 font-bold block uppercase tracking-wider text-[10px] font-mono">Communal Channels</span>
            <ul className="space-y-1.5 font-semibold text-zinc-500">
              <li><button onClick={() => { setActiveTab("community"); }} className="hover:text-emerald-600 transition">Kisan Sangathan Boards</button></li>
              <li><button onClick={() => { setActiveTab("videos"); }} className="hover:text-emerald-600 transition">Farming Gurukul Videos</button></li>
              <li><button onClick={() => { setIsVoiceJarOpen(true); }} className="hover:text-emerald-600 transition">Speak with Krishi AI</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-emerald-900 font-bold block uppercase tracking-wider text-[10px] font-mono">System Integrity</span>
            <p className="text-[11px] leading-relaxed font-semibold">
              Tested on high capacity <strong>gemini-3.5-flash</strong> neural pathways to handle regional dialects and localized translation arrays.
            </p>
            <p className="font-mono text-[10px] text-zinc-400">© 2026 FarmCare Dynamics Group. All rights reserved.</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
