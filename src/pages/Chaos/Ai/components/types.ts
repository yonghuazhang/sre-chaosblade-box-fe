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
  type: string;
  description: string;
  selected: boolean;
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
    type: string;
    description: string;
    status?: 'success' | 'failed';
  }>;
}

export interface FaultTemplate {
  id: string;
  name: string;
  template: string;
}

export type Step = "select" | "analyze" | "confirm";
