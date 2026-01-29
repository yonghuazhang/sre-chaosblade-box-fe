/**
 * 步骤2：故障列表组件
 * 显示和管理故障类型列表
 */
import React from "react";
import {
  Button,
  Card,
  Checkbox,
  Tag,
  Input,
  Switch,
  Balloon,
} from "@alicloud/console-components";
import {
  ListChecks,
  CheckCircle2,
  ChevronsUpDown,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import styles from "../index.css";
import type { FaultType } from "./types";

interface FaultListProps {
  faultTypes: FaultType[];
  expandAllFaults: boolean;
  creationLabel: string;
  showManualAdd: boolean;
  onToggleFault: (id: string) => void;
  onToggleExpandAll: () => void;
  onCreationLabelChange: (value: string) => void;
  onToggleManualAdd: (checked: boolean) => void;
  error?: Error | null;
  codeAnalysisQueryData?: any;
  isAnalyzing: boolean;
}

const FaultList: React.FC<FaultListProps> = ({
  isAnalyzing,
  faultTypes,
  expandAllFaults,
  creationLabel,
  showManualAdd,
  onToggleFault,
  onToggleExpandAll,
  onCreationLabelChange,
  onToggleManualAdd,
  error,
  codeAnalysisQueryData
}) => {
  const selectedFaults = faultTypes.filter((f) => f.selected);
  const displayedFaults =
    expandAllFaults || faultTypes.length <= 10
      ? faultTypes
      : faultTypes.slice(0, 10);
  const hasMoreFaults = faultTypes.length > 10;

  if (error) {
    return (
      <Card free className={styles.cardSection} contentHeight="auto">
        <div className={styles.cardContent}>
          <div className={styles.stepHeaderWithActions}>
            <div className={`${styles.flexCenter} ${styles.gap8}`}>
              <div className={styles.stepBadge}>2</div>
              <div className={styles.stepInfo}>
                <div className={styles.stepTitle}>Planned Fault List</div>
                <div className={styles.stepSubtitle}>
                  Error loading faults
                </div>
              </div>
            </div>
          </div>
          <div className={styles.divider} />
          <div className={styles.errorState}>
            <AlertCircle className={styles.errorIcon} />
            <p className={styles.errorText}>Failed to load fault types:</p>
            <p className={styles.errorMessage}>{error.message}</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card free className={styles.cardSection} contentHeight="auto">
      <div className={styles.cardContent}>
        <div className={styles.stepHeaderWithActions}>
          <div className={`${styles.flexCenter} ${styles.gap8}`}>
            <div className={styles.stepBadge}>2</div>
            <div className={styles.stepInfo}>
              <div className={styles.stepTitle}>
                Planned Fault List
                {/* 状态Tag */}
                {(() => {
                  const status = codeAnalysisQueryData?.status;
                  if (!status) return null;
                  let color: 'green' | 'red' | 'blue' = 'blue';
                  if (status === 'completed') color = 'green';
                  else if (status.includes('failed')) color = 'red';
                  else color = 'blue';
                  
                  const statusMap: Record<string, string> = {
                    pending: 'Pending',
                    analyzing: 'Analyzing',
                    analysis_failed: 'Analysis Failed',
                    analysis_ok: 'Analysis OK',
                    recommending: 'Recommending',
                    recommendation_failed: 'Recommendation Failed',
                    recommendation_ok: 'Recommendation OK',
                    completed: 'Completed',
                  };
                  return (
                    <Tag
                      size="small"
                      color={color}
                      style={{ marginLeft: 8 }}
                    >
                      {statusMap[status] || status}
                    </Tag>
                  );
                })()}
              </div>
              <div className={styles.stepSubtitle}>
                {faultTypes.length > 0
                  ? `${faultTypes.length} fault type${
                      faultTypes.length > 1 ? "s" : ""
                    } added`
                  : "No faults added yet"}
              </div>
            </div>
          </div>
          <div className={styles.headerActions}>
            {/* <Balloon
              trigger={
                <div className={styles.actionItem}>
                  <span className={styles.actionLabel}>Creation Label</span>
                  <Input
                    placeholder="e.g., Q4-Performance-Test"
                    value={creationLabel}
                    onChange={onCreationLabelChange}
                    className={styles.creationLabelInput}
                    size="small"
                  />
                </div>
              }
              closable={false}
              align="b"
            >
              Helps identify and filter drill tasks for better organization
            </Balloon> */}

            <Balloon
              trigger={
                <div className={styles.actionItem}>
                  <Button
                    type="primary"
                    onClick={() => onToggleManualAdd(!showManualAdd)}
                  >
                    Manual Add
                  </Button>
                </div>
              }
              closable={false}
              align="b"
            >
              Skip code analysis and manually define fault scenarios
            </Balloon>
          </div>
        </div>
        <div className={styles.divider} />
        {faultTypes.length > 0 ? (
          <div className={styles.faultListContainer}>
            {selectedFaults.length > 0 && (
              <div className={styles.faultSelectedInfo}>
                <p className={styles.faultSelectedText}>
                  <span className={styles.faultSelectedCount}>
                    {selectedFaults.length}
                  </span>{" "}
                  fault{selectedFaults.length > 1 ? "s" : ""} selected
                </p>
              </div>
            )}

            <div className={styles.faultList}>
              {displayedFaults.map((fault, index) => (
                <div
                  key={fault.id}
                  className={`${styles.faultItem} ${
                    fault.selected ? styles.faultItemSelected : ""
                  }`}
                  onClick={() => onToggleFault(fault.id)}
                  onMouseEnter={(e) => {
                    if (!fault.selected) {
                      e.currentTarget.style.borderColor = "#40a9ff";
                      e.currentTarget.style.backgroundColor = "#fafafa";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!fault.selected) {
                      e.currentTarget.style.borderColor = "#d9d9d9";
                      e.currentTarget.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  <div className={styles.faultItemContent}>
                    <div onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={fault.selected}
                        onChange={() => onToggleFault(fault.id)}
                        style={{ marginTop: "2px" }}
                      />
                    </div>

                    <div className={styles.faultItemNumber}>{index + 1}</div>

                    <div className={styles.faultItemInfo}>
                      <div className={styles.faultItemHeader}>
                        <span className={styles.faultItemType}>
                          {fault.name}
                        </span>
                        {fault.id.startsWith("custom") ? (
                          <Tag size="small" type="normal">
                            Custom
                          </Tag>
                        ) : (
                          <Tag size="small" color="purple">
                            <span className={styles.iconText}>
                              <Sparkles
                                style={{ width: "8px", height: "8px" }}
                              />
                              AI
                            </span>
                          </Tag>
                        )}
                      </div>
                      <p className={styles.faultItemDescription}>
                        {fault.description}
                      </p>
                    </div>
                  </div>

                  {fault.selected && (
                    <div className={styles.faultItemCheckIcon}>
                      <CheckCircle2
                        style={{
                          width: "14px",
                          height: "14px",
                          color: "#1890ff",
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {hasMoreFaults && (
              <div className={styles.expandButton}>
                <Button
                  text
                  onClick={onToggleExpandAll}
                  className={`${styles.w100} ${styles.h28}`}
                >
                  <span className={styles.iconText}>
                    <ChevronsUpDown style={{ width: "12px", height: "12px" }} />
                    <span className={styles.textTiny}>
                      {expandAllFaults
                        ? `Show Less (${faultTypes.length - 10} hidden)`
                        : `Expand All (Show ${faultTypes.length - 10} more)`}
                    </span>
                  </span>
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <ListChecks className={styles.emptyStateIcon} />
            <p>No faults added yet</p>
            <p className={styles.emptyStateText}>
              {showManualAdd
                ? "Use the form below to add custom faults"
                : "Run code analysis or enable manual add to add faults"}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default FaultList;
