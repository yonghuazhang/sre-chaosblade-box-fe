/**
 * AI Helper 组件的类型定义
 */


export interface ServiceInfo {
  name: string;
  namespace: string;
  cluster: string;
  codeRepo: string | null;
  wikiUrl: string | null;
}

export interface FaultType {
  id: string;
  name: string;
  description: string;
  selected: boolean;
  // 从代码分析返回的额外字段
  action_code?: string;
  parameters?: Record<string, any>;
  tags?: string[];
  isManual?: boolean;
}

export interface DrillTask {
  id: string;
  taskNumber: number;
  taskId: string;
  createdAt: string;
  status: 'completed' | 'running' | 'failed';
  faultCount: number;
  creationLabel?: string;
  faults: Array<{
    name: string;
    description: string;
    status?: 'success' | 'failed';
  }>;
}

export interface FaultTemplate {
  id: number;
  templateName: string;
  description: string;
  faultType: string;
  templateDefinition: string;
  gmtCreate: number;
  gmtModified: number;
  isDelete: number;
  namespace: string;
}

export type Step = "select" | "analyze" | "confirm";
