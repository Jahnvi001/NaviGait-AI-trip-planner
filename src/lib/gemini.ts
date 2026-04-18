import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || "" });

function buildPrompt(tripDetails: {
  origin?: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  travelers: number;
  preferences: string[];
  dietary?: string[];
  accessibility?: string[];
}) {
  const days =
    Math.ceil(
      (new Date(tripDetails.endDate).getTime() -
        new Date(tripDetails.startDate).getTime()) /
        (1000 * 60 * 60 * 24)
    ) + 1;

  return `Create a ${days}-day trip plan for ${tripDetails.destination}. Budget: ${tripDetails.budget}. Travelers: ${tripDetails.travelers}. Origin: ${tripDetails.origin || "Nearest major city"}. Interests: ${tripDetails.preferences.join(", ") || "general"}. ${tripDetails.dietary?.length ? "Diet: " + tripDetails.dietary.join(", ") + "." : ""} ${tripDetails.accessibility?.length ? "Accessibility: " + tripDetails.accessibility.join(", ") + "." : ""}

Return ONLY valid JSON object with this structure, no markdown, no backticks:
{
  "itinerary": [{"dayNumber":1,"date":"${tripDetails.startDate}","activities":[{"time":"9:00 AM","title":"Name","description":"Brief info","location":"Place","type":"sightseeing","estimatedCost":"₹200","photoSpot":false,"accessibilityInfo":"","lat":0.0,"lng":0.0}]}],
  "flights": [{"airline":"Airline Name","flightNo":"XX123","from":"${tripDetails.origin || "Nearest City"}","to":"${tripDetails.destination}","departure":"${tripDetails.startDate} 08:00","arrival":"${tripDetails.startDate} 12:00","duration":"4h","price":"₹5000","class":"Economy","type":"outbound"},{"airline":"Airline Name","flightNo":"XX456","from":"${tripDetails.destination}","to":"${tripDetails.origin || "Nearest City"}","departure":"${tripDetails.endDate} 18:00","arrival":"${tripDetails.endDate} 22:00","duration":"4h","price":"₹5000","class":"Economy","type":"return"}],
  "hotels": [{"name":"Hotel Name","rating":4.5,"pricePerNight":"₹3000","totalPrice":"₹${days * 3000}","location":"Area, City","amenities":["WiFi","Pool","Breakfast"],"type":"${tripDetails.budget}"}]
}

Rules: 4-5 activities per day. Include hidden gems. Generate 3-4 flight options (mix of outbound/return). Generate 3 hotel options matching ${tripDetails.budget} budget. Types: sightseeing|food|culture|adventure|relaxation|shopping|transport. IMPORTANT: Include accurate lat and lng coordinates for every activity location. IMPORTANT: All prices must be in Indian Rupees (₹). Use ₹ symbol, not $.`;
}

async function tryGemini(prompt: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const result = await model.generateContent(prompt);
  const response = result.response.text();
  const cleaned = response
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();
  return JSON.parse(cleaned);
}

async function tryGroq(prompt: string) {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content:
          "You are a travel planning AI. Return ONLY valid JSON, no markdown, no backticks, no extra text.",
      },
      { role: "user", content: prompt },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
    max_tokens: 8000,
  });

  const response = completion.choices[0]?.message?.content || "";
  const cleaned = response
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();
  return JSON.parse(cleaned);
}

export async function generateItinerary(tripDetails: {
  origin?: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  travelers: number;
  preferences: string[];
  dietary?: string[];
  accessibility?: string[];
}) {
  const prompt = buildPrompt(tripDetails);

  // Try Gemini first
  try {
    console.log("Trying Gemini 2.5 Flash...");
    return await tryGemini(prompt);
  } catch (err: any) {
    console.log("Gemini failed:", err.message?.slice(0, 100));
  }

  // Fallback to Groq
  try {
    console.log("Trying Groq (Llama 3.3 70B)...");
    return await tryGroq(prompt);
  } catch (err: any) {
    console.log("Groq failed:", err.message?.slice(0, 100));
  }

  // Last resort: Gemini 2.0 Flash
  try {
    console.log("Trying Gemini 2.0 Flash...");
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    const cleaned = response
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (err: any) {
    console.log("All models failed:", err.message?.slice(0, 100));
    throw new Error("All AI models are currently unavailable. Please try again in a few minutes.");
  }
}