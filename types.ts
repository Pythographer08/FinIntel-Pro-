
export enum UserMode {
  ANALYST = 'ANALYST',
  TRADER = 'TRADER',
  ADVISOR = 'ADVISOR',
  QUANT = 'QUANT'
}

export enum SubscriptionTier {
  FREE = 'FREE',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE'
}

export enum AgentStatus {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING',
  PROCESSING = 'PROCESSING',
  ALERT = 'ALERT',
  EXECUTING = 'EXECUTING'
}

export interface UserContext {
  riskProfile: 'Conservative' | 'Moderate' | 'Aggressive';
  baseCurrency: string;
  preferences: string[];
  history: string[];
  tier: SubscriptionTier;
  jurisdiction: string;
}

export interface FinOpsTelemetry {
  totalTokens: number;
  estimatedCost: number;
  avgLatency: number;
  activeDataCalls: number;
}

// Added missing MCPConnection interface used in FinOpsWidget
export interface MCPConnection {
  id: string;
  name: string;
  status: string;
  type: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  promptSnippet: string;
  retrievedDocs: string[];
  decisionPath: string;
  complianceFlag: 'Passed' | 'Flagged';
}

export interface SavedItem {
  id: string;
  type: 'Report' | 'Strategy' | 'Portfolio';
  title: string;
  date: string;
  content: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  lastAction: string;
  specialization: 'Research' | 'Risk' | 'Execution' | 'Quant';
  region?: string;
  mcpTool?: string;
}

export interface GroundingSource {
  title?: string;
  uri?: string;
}

export interface RetrievalDiagnostics {
  confidence: number;
  indicesScanned: string[];
  tokensUsed: number;
  latency: number;
}

export interface AnalysisReport {
  ticker: string;
  summary: string;
  keyTakeaways: string[];
  financialMetrics: {
    label: string;
    value: string;
    trend: 'up' | 'down' | 'neutral';
    sourceId?: string;
  }[];
  sources: GroundingSource[];
  fullReport: string;
  diagnostics: RetrievalDiagnostics;
}

export interface TradeScenario {
  id: string;
  name: string;
  expectedOutcome: string;
  riskReward: string;
  confidence: number;
  strategy: string;
  sentimentScore: number;
  agentRef?: string;
}

export interface PortfolioAsset {
  [key: string]: any;
  symbol: string;
  name: string;
  allocation: number;
  value: number;
  performance: number;
}

export interface BacktestResult {
  strategyName: string;
  sharpeRatio: number;
  maxDrawdown: number;
  cumulativeReturn: number;
  annualizedReturn: number;
  marketComparison: {
    name: string;
    value: number;
  }[];
  timeSeriesData: {
    date: string;
    equity: number;
    benchmark: number;
  }[];
}

export interface AgentEvaluation {
  agentName: string;
  hitRate: number;
  alphaGenerated: number;
  avgConfidence: number;
  benchmarks: {
    name: string;
    performance: number;
  }[];
}