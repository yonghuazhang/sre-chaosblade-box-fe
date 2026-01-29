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
  status: "completed" | "running" | "failed";
  faultCount: number;
  creationLabel?: string;
  faults: Array<{
    type: string;
    description: string;
    status?: "success" | "failed";
  }>;
}

export interface ExecutionResult {
  experimentId?: string;
  message: string;
  name: string;
  status: string;
}

export interface DrillHistoryItem {
  app_name: string;
  createdAt: number;
  executionResults: ExecutionResult[];
  namespace: string;
  status: string;
  successCount: number;
  taskId: string;
  taskName: string;
  totalCount: number;
}

