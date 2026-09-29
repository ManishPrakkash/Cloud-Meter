import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getAIWorkloadEstimate } from '../../src/ai/advisor.js';
import type { TopologyResult } from '../../src/types.js';

// Mock the GoogleGenAI sdk
vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: vi.fn().mockImplementation(() => {
      return {
        models: {
          generateContent: vi.fn().mockImplementation(async (params) => {
            // Check if contents include the word "timeout" to simulate failure
            if (params.contents.includes('timeout')) {
              throw new Error('API Timeout');
            }
            
            // Check if contents include "hallucination" to simulate bad JSON
            if (params.contents.includes('hallucination')) {
              return { text: 'I am not JSON' };
            }

            return {
              text: JSON.stringify({
                estimatedMAU: 15000,
                trafficPattern: 'spikey'
              })
            };
          })
        }
      };
    })
  };
});

describe('AI Advisor Service', () => {
  const mockTopology: TopologyResult = {
    framework: 'nextjs',
    orm: 'prisma',
    database: 'postgres',
    confidenceScore: 100,
    hasServerRuntime: true,
  };

  beforeEach(() => {
    process.env.GEMINI_API_KEY = 'fake-key';
  });

  it('should return null if GEMINI_API_KEY is not set', async () => {
    delete process.env.GEMINI_API_KEY;
    const result = await getAIWorkloadEstimate(mockTopology, 'Test app');
    expect(result).toBeNull();
  });

  it('should parse and return valid AI payload', async () => {
    const result = await getAIWorkloadEstimate(mockTopology, 'My e-commerce app');
    expect(result).not.toBeNull();
    expect(result?.estimatedMAU).toBe(15000);
    expect(result?.trafficPattern).toBe('spikey');
  });

  it('should return null gracefully on API error', async () => {
    const result = await getAIWorkloadEstimate(mockTopology, 'simulate a timeout');
    expect(result).toBeNull();
  });

  it('should return null gracefully on JSON parsing hallucination', async () => {
    const result = await getAIWorkloadEstimate(mockTopology, 'simulate a hallucination');
    expect(result).toBeNull();
  });
});
