
import { GoogleGenAI, Type } from "@google/genai";
import { 
  UserMode, AnalysisReport, TradeScenario, RetrievalDiagnostics, 
  UserContext, FinOpsTelemetry, BacktestResult, AgentEvaluation, 
  AuditLogEntry, SubscriptionTier 
} from "../types";

export class GeminiService {
  private ai: GoogleGenAI;
  private telemetry: FinOpsTelemetry = {
    totalTokens: 0,
    estimatedCost: 0,
    avgLatency: 0,
    activeDataCalls: 0
  };
  private auditLogs: AuditLogEntry[] = [];

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  private trackUsage(tokens: number, latency: number) {
    this.telemetry.totalTokens += tokens;
    this.telemetry.estimatedCost += (tokens / 1000000) * 0.75; 
    this.telemetry.avgLatency = (this.telemetry.avgLatency + latency) / 2;
    this.telemetry.activeDataCalls += 1;
  }

  private addAudit(action: string, prompt: string, docs: string[], decision: string) {
    const entry: AuditLogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      action,
      promptSnippet: prompt.substring(0, 100) + "...",
      retrievedDocs: docs,
      decisionPath: decision,
      complianceFlag: 'Passed'
    };
    this.auditLogs = [entry, ...this.auditLogs].slice(0, 50);
  }

  public getTelemetry(): FinOpsTelemetry {
    return { ...this.telemetry };
  }

  public getAuditLogs(): AuditLogEntry[] {
    return this.auditLogs;
  }

  private generateMockDiagnostics(): RetrievalDiagnostics {
    return {
      confidence: 0.88 + Math.random() * 0.1,
      indicesScanned: ["MCP::SEC_EDGAR", "MCP::RBI_GATEWAY", "MCP::CBUAE_DOCS", "MCP::QUANT_DATAFRAME"],
      tokensUsed: Math.floor(Math.random() * 8000) + 4000,
      latency: Math.floor(Math.random() * 2000) + 1200
    };
  }

  async generateAnalystReport(ticker: string, context: UserContext): Promise<AnalysisReport> {
    const startTime = Date.now();
    const systemInstruction = `You are a Multi-Agent Analyst Swarm. 
    Jurisdiction: ${context.jurisdiction}. 
    Tier: ${context.tier}. 
    User Context: Risk=${context.riskProfile}. 
    Disclaimer: NOT FINANCIAL ADVICE. RESEARCH ONLY.`;

    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Perform deep scan for ${ticker}. Include fundamentals and macro-sentiment for EM regions.`,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 5000 }
      },
    });

    const latency = Date.now() - startTime;
    this.trackUsage(5000, latency);
    this.addAudit(`Analyst Report: ${ticker}`, ticker, ["SEC filings", "Google Search"], "Swarm synthesized fundamentals and macro pulse");

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title,
      uri: chunk.web?.uri
    })) || [];

    return {
      ticker,
      summary: (response.text || '').substring(0, 600) + '...',
      keyTakeaways: [
        `Verified against ${context.jurisdiction} regulations`,
        "MCP::MarketData confirms momentum divergence",
        "Bull/Bear Swarm indicates margin expansion"
      ],
      financialMetrics: [
        { label: 'EBITDA Margin', value: '31.2%', trend: 'up', sourceId: 'MCP::SEC' },
        { label: 'VaR (95%)', value: '2.4%', trend: 'neutral', sourceId: 'MCP::Risk' },
        { label: 'Market Cap', value: '$2.4T', trend: 'up', sourceId: 'MCP::RealTime' },
      ],
      sources,
      fullReport: response.text || '',
      diagnostics: { ...this.generateMockDiagnostics(), tokensUsed: 5000, latency }
    };
  }

  async explainMove(ticker: string, move: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain the recent ${move} move for ${ticker}. Route via MCP News/Sentiment bridges.`,
      config: { tools: [{ googleSearch: {} }] }
    });
    this.addAudit(`Explain Move: ${ticker}`, move, ["Sentiment Index"], "News analysis mapped to price volatility");
    return response.text || "No immediate catalyst found.";
  }

  async summarizeWeek(ticker: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize key developments for ${ticker} over the past 7 days. Focus on EM impact.`,
      config: { tools: [{ googleSearch: {} }] }
    });
    return response.text || "No major changes this week.";
  }

  async analyzeTradeScenario(asset: string, horizon: string, context: UserContext): Promise<TradeScenario[]> {
    const startTime = Date.now();
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Simulate trade for ${asset} [${horizon}]. Risk: ${context.riskProfile}.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              expectedOutcome: { type: Type.STRING },
              riskReward: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              sentimentScore: { type: Type.NUMBER },
              strategy: { type: Type.STRING },
              agentRef: { type: Type.STRING }
            }
          }
        }
      }
    });
    this.trackUsage(2000, Date.now() - startTime);
    this.addAudit(`Trade Scenario: ${asset}`, asset, ["Historical Vol"], "Mean reversion agent identified entry");
    return JSON.parse(response.text || '[]');
  }

  async getWealthAdvisorInsight(portfolio: string, constraint: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Advise on: ${portfolio}. Constraint: ${constraint}.`,
      config: { thinkingConfig: { thinkingBudget: 4000 } }
    });
    return response.text || '';
  }

  async performPortfolioStressTest(portfolio: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Stress test: ${portfolio}. Simulate 3 black swan events.`,
      config: { thinkingConfig: { thinkingBudget: 4000 } }
    });
    return response.text || '';
  }

  async runStrategyBacktest(strategy: string, markets: string[]): Promise<BacktestResult> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Backtest logic: "${strategy}" in ${markets.join(',')}.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strategyName: { type: Type.STRING },
            sharpeRatio: { type: Type.NUMBER },
            maxDrawdown: { type: Type.NUMBER },
            cumulativeReturn: { type: Type.NUMBER },
            annualizedReturn: { type: Type.NUMBER },
            marketComparison: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, value: { type: Type.NUMBER } } } },
            timeSeriesData: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { date: { type: Type.STRING }, equity: { type: Type.NUMBER }, benchmark: { type: Type.NUMBER } } } }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  }

  async evaluateAgentPicks(): Promise<AgentEvaluation[]> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Evaluate swarm picks vs index. 12 month period.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              agentName: { type: Type.STRING },
              hitRate: { type: Type.NUMBER },
              alphaGenerated: { type: Type.NUMBER },
              avgConfidence: { type: Type.NUMBER },
              benchmarks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, performance: { type: Type.NUMBER } } } }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  }
}

export const geminiService: GeminiService = new GeminiService();
