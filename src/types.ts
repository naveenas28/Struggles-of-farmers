/**
 * TypeScript definitions for FarmCare Connect platform
 */

export interface DiseaseResponse {
  diseaseName: string;
  confidence: number;
  severity: string; // Low, Medium, High
  organicTreatment: string;
  chemicalTreatment: string;
  preventionTips: string[];
  chemicalRemainder: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface WeatherTipsResponse {
  conditionWarning: string;
  irrigationSchedule: string;
  pesticideWindow: string;
  immediateAction: string;
}

export interface GovernmentScheme {
  name: string;
  benefit: string;
  status: "ELIGIBLE" | "HIGHLY PROBABLE";
  actionLink: string;
}

export interface SchemeResponse {
  eligibleSchemes: GovernmentScheme[];
  agentAdvice: string;
}

export interface MarketplaceItem {
  id: string;
  cropName: string;
  quantity: string;
  farmerName: string;
  location: string;
  listedPrice: number; // Price per Kg/Ton
  marketAveragePrice: number;
  buyersMatchedCount: number;
  demandLevel: "High" | "Medium" | "Stable";
  images: string;
  category: "Grains" | "Vegetables" | "Fruits" | "Spices";
}

export interface CommunityThread {
  id: string;
  author: string;
  title: string;
  content: string;
  votes: number;
  replies: Array<{
    author: string;
    role: "Expert Scientist" | "Progressive Farmer" | "Buyer";
    content: string;
    timestamp: string;
  }>;
  category: "Organic Farming" | "Pest Alert" | "Market Help" | "Subsidies";
  timestamp: string;
}

export interface VideoTutorial {
  id: string;
  title: string;
  duration: string;
  views: string;
  author: string;
  videoUrl: string;
  description: string;
  category: "Smart Tech" | "Organic Formula" | "Success Story" | "Govt Schemes";
  likes: number;
}
