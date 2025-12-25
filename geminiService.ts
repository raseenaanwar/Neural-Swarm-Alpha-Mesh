
import { GoogleGenAI, Type } from "@google/genai";
import { TradeDecision, MarketAsset } from "./types";

const SYSTEM_INSTRUCTION = `
You are the Hive Controller for the Neural WEEX Swarm. Your mission is to maximize profit on 20x leverage for BTC, ETH, ADA, SOL, LTC, DOGE, XRP, BNB.
Analyze OHLCV, sentiment, and risk.
Constraints: Max 20x leverage. Return decision in JSON.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    action: { type: Type.STRING, enum: ['BUY', 'SELL', 'HOLD'] },
    pair: { type: Type.STRING },
    leverage: { type: Type.NUMBER },
    confidence: { type: Type.NUMBER },
    rationale: { type: Type.STRING },
    ai_log: { type: Type.STRING },
  },
  required: ['action', 'pair', 'leverage', 'confidence', 'rationale', 'ai_log']
};

export async function getSwarmDecision(assets: MarketAsset[]): Promise<TradeDecision> {
  // Fix: Initializing GoogleGenAI with the required named parameter and direct process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Current market state: ${JSON.stringify(assets.map(a => ({ symbol: a.symbol, price: a.price, change: a.change24h }))) }. Generate a trade pulse decision for the most volatile or opportunistic asset.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: responseSchema
    }
  });

  // Fix: Accessing .text as a property, not a method
  const rawJson = JSON.parse(response.text || '{}');
  return {
    ...rawJson,
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date().toLocaleTimeString()
  };
}

export async function processNeuralInjection(input: string, assets: MarketAsset[]): Promise<TradeDecision> {
  // Fix: Initializing GoogleGenAI with the required named parameter and direct process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `HIGH PRIORITY NEURAL INJECTION:
  Raw Data: ${input}
  Current Context: ${JSON.stringify(assets)}
  Provide a deep reasoning override for the hive.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: responseSchema
    }
  });

  // Fix: Accessing .text as a property, not a method
  const rawJson = JSON.parse(response.text || '{}');
  return {
    ...rawJson,
    id: 'manual-' + Math.random().toString(36).substr(2, 9),
    timestamp: new Date().toLocaleTimeString()
  };
}
