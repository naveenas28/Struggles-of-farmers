import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limits for receiving base64 image uploads for crop disease analysis
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Lazy initializer for Google GenAI client to preserve safety
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Real AI responses will fall back to simulated intelligent mock data.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// -----------------------------------------------------------------------------
// SERVER-SIDE APIS
// -----------------------------------------------------------------------------

// API 1: AI Crop Disease Detection (with structured JSON output)
app.post("/api/gemini/disease", async (req, res) => {
  try {
    const { image, mimeType, cropType, language } = req.body;
    if (!image) {
      return res.status(400).json({ error: "Missing image data" });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Return simulated authentic crop response if no key is entered
      return res.json({
        diseaseName: `Late Blight of ${cropType || "Crop"} (Simulated)`,
        confidence: 94,
        severity: "High",
        organicTreatment: "Apply copper-based fungicides or baking soda mixture. Prune infected foliage immediately.",
        chemicalTreatment: "Spray Chlorothalonil or Mancozeb systematically at 10-day intervals.",
        preventionTips: [
          "Avoid overhead watering; use drip irrigation instead.",
          "Ensure wider crop spacing to allow proper airflow.",
          "Rotate crops biannually with non-solanaceous species."
        ],
        chemicalRemainder: "PRE-HARVEST INTERVAL (PHI): Wait exactly 14 days after spraying Chlorothalonil before harvesting. Dilute with safe 1.5 - 2ml per Liter concentration to prevent chemical residues on the crop."
      });
    }

    const ai = getAIClient();
    const cleanBase64 = image.replace(/^data:image\/\w+;base64,/, "");

    const prompt = `You are an expert plant pathologist, agronomist and agricultural adviser.
Analyze this image of ${cropType || "this crop"} suffering from a potential disease.
Identify the disease, assign a confidence level (percentage), state the infection severity (Low, Medium, High),
and provide clear remedies: organic treatment, chemical treatments, structural prevention tips, and a vital chemical remainder safety directive.
The chemical remainder advice must specify the Pre-Harvest Interval (PHI) (waiting days after spray before harvesting to let chemicals break down) and clean dilution guidelines.
Please respond in the requested language: ${language || "English"}. Ensure all keys are filled perfectly.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          inlineData: {
            data: cleanBase64,
            mimeType: mimeType || "image/jpeg"
          }
        },
        prompt
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diseaseName: { type: Type.STRING, description: "Name of the plant disease in local wording" },
            confidence: { type: Type.INTEGER, description: "Analysis confidence level from 0 to 100" },
            severity: { type: Type.STRING, description: "High risk, Medium risk, or Low risk severity classification" },
            organicTreatment: { type: Type.STRING, description: "Organic/natural treatment methods" },
            chemicalTreatment: { type: Type.STRING, description: "Safe chemical fungicide/pesticide dosage instructions" },
            preventionTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of preventive measures to stop future outbreaks"
            },
            chemicalRemainder: { type: Type.STRING, description: "Critical chemical safety reminder specifying waiting period (Pre-Harvest Interval) and dilution ratios to prevent harmful chemical remainders on products." }
          },
          required: ["diseaseName", "confidence", "severity", "organicTreatment", "chemicalTreatment", "preventionTips", "chemicalRemainder"]
        }
      }
    });

    const resultText = response.text || "{}";
    const resultObj = JSON.parse(resultText);
    res.json(resultObj);
  } catch (error: any) {
    console.error("Error analyzing crop disease:", error);
    res.status(500).json({ error: "Failed to process disease detection: " + error.message });
  }
});

// API 2: AI Voice Chatbot & Local Help Assistant (Multilingual & Empathetic Companion)
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, language, promptType } = req.body;
    const currentMessages = messages || [];
    
    // Default language guideline
    const langInstructions: Record<string, string> = {
      Tamil: "Respond warmly in pure Tamil script, keeping vocabulary clear and friendly for custom rural farmers.",
      Telugu: "Respond warmly in pure Telugu script, keeping vocabulary simple and clear for custom rural farmers.",
      Hindi: "Respond warmly in Hindi (using Devanagari script), keeping vocabulary encouraging and suitable for village farmers.",
      Kannada: "Respond warmly in Kannada script, keeping vocabulary easy and supportive for local farmers.",
      Malayalam: "Respond warmly in Malayalam script, keeping vocabulary accessible and kind for local farmers.",
      English: "Respond warmly in helpful English, maintaining a positive and highly supporting local agricultural expert tone."
    };

    const targetLang = language || "English";
    const localStyle = langInstructions[targetLang] || langInstructions.English;

    let systemContext = `You are 'FarmCare Voice-AI Assistant', a highly empathetic, encouraging, and top-tier senior agricultural scientist. 
Your ultimate priority is supporting village farmers. Many farmers face extreme financial stress, pest devastation, and climate anxiety.
Always keep your tone warm, reassuring, motivational, and extremely helpful. Never sound clinical or dry.
Provide step-by-step guidance on crops, pests, compost formulas, soil preparation, local market conditions, and government subsidy applications.
${localStyle}`;

    if (promptType === "motivation") {
      systemContext = `You are 'FarmCare Motivational Companion', providing profound emotional support, positive success stories, mental peace, and hope to struggling farmers.
Acknowledge their hard work, highlight that the country stands with them, and suggest practical steps to access microloans, community support, and crop insurance. Keep it highly inspiring!
${localStyle}`;
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Mock chat completion if key is missing
      const lastUserMsg = currentMessages[currentMessages.length - 1]?.content || "Hello";
      let mockReply = "";
      
      if (targetLang === "Tamil") {
        mockReply = "வணக்கம் விவசாயி நண்பரே! கவலைப்படாதீர்கள். உங்கள் மண் வளத்தை மேம்படுத்த மற்றும் பயிர் மகசூலை அதிகரிக்க நாங்கள் உங்களுக்கு எப்போதும் உதவுவோம். உங்களுக்கு என்ன உதவி தேவை?";
      } else if (targetLang === "Hindi") {
        mockReply = "नमस्कार किसान भाई! चिंता न करें, हम आपकी फसलों को सुरक्षित और स्वस्थ रखने के लिए हमेशा आपके साथ हैं। आपको किस समस्या का सामना करना पड़ रहा है?";
      } else {
        mockReply = `Warm greetings, hard-working farmer! Rest assured, we are in this journey together. To optimize your organic yield, focus on vermicompost and strict schedule crop rotation. How can I assist you with your farming journey today?`;
      }
      return res.json({ text: mockReply });
    }

    const ai = getAIClient();
    
    // Transform chat messages to Gemini's format
    const contents = currentMessages.map((m: any) => ({
      role: m.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: m.content }]
    }));

    // If last message is empty, provide default prompt
    if (contents.length === 0) {
      contents.push({ role: "user", parts: [{ text: "Hello, give me quick starter farming motivation." }] });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemContext
      }
    });

    res.json({ text: response.text || "I am listening to your query. How can I help?" });
  } catch (error: any) {
    console.error("Error in AI farming chat:", error);
    res.status(500).json({ error: "Failed to generate AI response: " + error.message });
  }
});

// API 3: Weather Recommendation System
app.post("/api/gemini/weather-tips", async (req, res) => {
  try {
    const { temp, rainPercent, humidity, condition, cropType, language } = req.body;
    const targetLang = language || "English";

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.json({
        conditionWarning: req.body.rainPercent > 70 ? "Heavy Monsoon Alert" : "Favorable Weather",
        irrigationSchedule: req.body.rainPercent > 70 
          ? "Stop irrigation immediately. Clear soil drainage channels to prevent waterlogging."
          : "Maintain light sprinkler irrigation in the early morning hours.",
        pesticideWindow: req.body.rainPercent > 70
          ? "Do not spray pesticides or liquid fertilizers today as they will be washed off."
          : "Ideal window for spraying. Do so before 10 AM to prevent heat evaporation.",
        immediateAction: req.body.rainPercent > 70
          ? "Cover harvestable heaps with plastic tarpaulins."
          : "Keep mulching topsoil to conserve dampness."
      });
    }

    const ai = getAIClient();
    const query = `Based on the following live weather metrics:
Temperature: ${temp}°C, Humidity: ${humidity}%, Chance of Rain: ${rainPercent}%, general condition is '${condition}'.
Target Crop: ${cropType || "general vegetables"}.
Provide clear action steps for a rural farmer. Respond in ${targetLang}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: query,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            conditionWarning: { type: Type.STRING, description: "A catchy warning or alert badge text" },
            irrigationSchedule: { type: Type.STRING, description: "Specific water management guidance" },
            pesticideWindow: { type: Type.STRING, description: "Whether to spray chemical/fertilizers today" },
            immediateAction: { type: Type.STRING, description: "One high-priority action the farmer must execute" }
          },
          required: ["conditionWarning", "irrigationSchedule", "pesticideWindow", "immediateAction"]
        }
      }
    });

    const resultText = response.text || "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error generating weather recommendations:", error);
    res.status(500).json({ error: "Failed to generate weather recommendations: " + error.message });
  }
});

// API 4: Subsidies & PM-Kisan Eligibility Checker
app.post("/api/gemini/schemes", async (req, res) => {
  try {
    const { landSize, farmingState, primaryCrop, category, language } = req.body;
    const targetLang = language || "English";

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.json({
        eligibleSchemes: [
          {
            name: "PM-Kisan Samman Nidhi",
            benefit: "₹6,000 yearly income support in 3 direct installments",
            status: "ELIGIBLE",
            actionLink: "https://pmkisan.gov.in"
          },
          {
            name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
            benefit: "Low-premium crop insurance for natural disasters & pests",
            status: "ELIGIBLE",
            actionLink: "https://pmfby.gov.in"
          }
        ],
        agentAdvice: "Your land holding falls under the small farmer category. You are eligible for 80% solar water pump subsidy."
      });
    }

    const ai = getAIClient();
    const prompt = `Formulate an personalized scheme search for this farmer:
State: ${farmingState || "India-wide"}, Land Size: ${landSize} acres, primary crop: ${primaryCrop}, caste/class: ${category || "General"}.
List the top government agrarian schemes on loan interest waivers, solar subsidy, PM-Kisan, and crop insurance they can benefit from. Return a JSON array of objects. Respond in ${targetLang}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            eligibleSchemes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Official scheme name" },
                  benefit: { type: Type.STRING, description: "Summary of subsidy/payout/loan waiver" },
                  status: { type: Type.STRING, description: "ELIGIBLE or HIGHLY PROBABLE" },
                  actionLink: { type: Type.STRING, description: "Mock/Standard portal URL" }
                },
                required: ["name", "benefit", "status", "actionLink"]
              }
            },
            agentAdvice: { type: Type.STRING, description: "A friendly, explanatory summary note" }
          },
          required: ["eligibleSchemes", "agentAdvice"]
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Error matching schemes:", error);
    res.status(500).json({ error: "Failed to query scheme matches: " + error.message });
  }
});

// -----------------------------------------------------------------------------
// VITE DEV SERVER OR STATIC SERVING RUNTIME BRIDGING
// -----------------------------------------------------------------------------
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, load Vite and integrate its middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    // In production mode, serve the pre-built files from standard dist folder
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // In Express v4, app.get('*', ...) resolves SPA routes correctly
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FarmCare Connect] Server securely booting on http://0.0.0.0:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Failed to boot full-stack Express + Vite server:", err);
});
