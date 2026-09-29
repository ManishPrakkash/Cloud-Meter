import { GoogleGenAI } from '@google/genai';
import type { TopologyResult } from '../types.js';

export interface AIWorkloadEstimate {
  estimatedMAU: number;
  trafficPattern: 'steady' | 'spikey';
}

export async function getAIWorkloadEstimate(
  topology: TopologyResult,
  description: string
): Promise<AIWorkloadEstimate | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemPrompt = `You are a DevOps capacity planner. The user will describe their application. Based on their description and their backend topology (Framework: ${topology.framework}, ORM: ${topology.orm}, Database: ${topology.database}), estimate the Monthly Active Users (MAU) as an integer, and determine if the traffic pattern is 'steady' or 'spikey'. You must return ONLY valid JSON matching this schema: { "estimatedMAU": number, "trafficPattern": "steady" | "spikey" }. Do not wrap in markdown blocks, just raw JSON.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: description,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      }
    });

    const text = response.text;
    if (!text) return null;

    const parsed = JSON.parse(text) as AIWorkloadEstimate;
    
    // Validate output
    if (
      typeof parsed.estimatedMAU === 'number' && 
      (parsed.trafficPattern === 'steady' || parsed.trafficPattern === 'spikey')
    ) {
      return parsed;
    }

    return null;
  } catch (error) {
    // If anything fails (timeout, JSON parse error, quota issue), return null to fallback safely
    return null;
  }
}
