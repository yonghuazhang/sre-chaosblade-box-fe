import React, { useState } from "react";
import {
  Button,
  Input,
  Select,
  Switch,
  Checkbox,
  Tag,
  Dialog,
  Balloon,
  Icon,
  Loading,
  Pagination,
  Card,
  Badge,
} from '@alicloud/console-components';
import {
  Search,
  ExternalLink,
  Code,
  Sparkles,
  Plus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronsUpDown,
  Check,
  FileText,
  RefreshCw,
  ListChecks,
  Clock,
  History,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import styles from './index.css';
import type { ServiceInfo, FaultType, DrillTask } from "./interface";

const { TextArea } = Input;

const AIHelperContent: React.FC<any> = () => {
  const [step, setStep] = useState<"select" | "analyze" | "confirm">("select");
  const [serviceInput, setServiceInput] = useState("");
  const [open, setOpen] = useState(false);
  const [serviceInfo, setServiceInfo] = useState<ServiceInfo | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [faultTypes, setFaultTypes] = useState<FaultType[]>([]);
  const [customFaultInput, setCustomFaultInput] = useState("");
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [expandAllFaults, setExpandAllFaults] = useState(false);
  const [drillHistory, setDrillHistory] = useState<DrillTask[]>([]);
  const [selectedTask, setSelectedTask] = useState<DrillTask | null>(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [creationLabel, setCreationLabel] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [expandHistory, setExpandHistory] = useState(false);
  const [wikiRepoInput, setWikiRepoInput] = useState("");
  const [isCreatingWiki, setIsCreatingWiki] = useState(false);

  // Mock service list
  const services = [
    { label: "user-service", value: "user-service" },
    { label: "payment-service", value: "payment-service" },
    { label: "order-service", value: "order-service" },
    { label: "inventory-service", value: "inventory-service" },
    { label: "notification-service", value: "notification-service" },
  ];

  // Fault injection templates
  const faultTemplates = [
    {
      id: "exception",
      name: "Exception Injection",
      template:
        "Inject a throw {exception_classname} fault to {className} of the {service_name} in containers, effect {percentage} pods",
    },
    {
      id: "latency",
      name: "Latency Injection",
      template:
        "Inject {delay_ms}ms latency to {method_name} of the {service_name}, effect {percentage}% requests",
    },
    {
      id: "kill-pod",
      name: "Pod Termination",
      template:
        "Kill {percentage}% pods of {service_name} in {namespace} namespace on {cluster_name} cluster",
    },
    {
      id: "network-partition",
      name: "Network Partition",
      template:
        "Create network partition between {service_name} and {target_service} for {duration} seconds",
    },
    {
      id: "resource-limit",
      name: "Resource Limit",
      template:
        "Limit {resource_type} to {limit_value} for {service_name} pods, duration {duration} minutes",
    },
    {
      id: "error-rate",
      name: "Error Rate Injection",
      template:
        "Inject {error_code} error with {percentage}% rate to {endpoint} of {service_name}",
    },
    {
      id: "dns-failure",
      name: "DNS Failure",
      template:
        "Block DNS resolution for {domain} in {service_name} pods for {duration} seconds",
    },
    {
      id: "packet-loss",
      name: "Packet Loss",
      template:
        "Inject {percentage}% packet loss on network traffic to {service_name} for {duration} minutes",
    },
    {
      id: "container-kill",
      name: "Container Kill",
      template:
        "Kill containers of {service_name} every {interval} seconds in {namespace} namespace",
    },
    {
      id: "io-error",
      name: "I/O Error Injection",
      template:
        "Inject I/O errors with {percentage}% probability on {file_path} for {service_name}",
    },
  ];

  // Load service details
  const handleLoadServiceInfo = () => {
    if (!serviceInput) return;

    // Mock data - simulate some services may not have code repo or wiki
    const hasCompleteInfo = Math.random() > 0.5;

    setServiceInfo({
      name: serviceInput,
      namespace: "production",
      cluster: "k8s-prod-cluster-01",
      codeRepo: hasCompleteInfo
        ? `https://github.com/company/${serviceInput}`
        : null,
      wikiUrl: hasCompleteInfo
        ? `https://wiki.company.com/services/${serviceInput}`
        : null,
    });

    // Load drill history for this service
    loadDrillHistory(serviceInput);
  };

  // Load drill history for a specific service
  const loadDrillHistory = (serviceName: string) => {
    // Mock drill history data - user-service has no history
    if (serviceName === "user-service") {
      setDrillHistory([]);
      return;
    }

    const mockHistory: DrillTask[] = [
      {
        id: "drill-001",
        taskNumber: 1,
        taskId: "DRILL-2024-12-001",
        createdAt: "2024-12-20T10:30:00Z",
        status: "completed",
        faultCount: 3,
        faults: [
          {
            type: "Pod Failure",
            description: "Simulate Pod crash to test service auto-recovery",
            status: "success",
          },
          {
            type: "Network Delay",
            description: "Inject 200ms network delay",
            status: "success",
          },
          {
            type: "CPU Stress",
            description: "Simulate 90% CPU load",
            status: "success",
          },
        ],
      },
      {
        id: "drill-002",
        taskNumber: 2,
        taskId: "DRILL-2024-12-002",
        createdAt: "2024-12-22T14:15:00Z",
        status: "running",
        faultCount: 2,
        faults: [
          {
            type: "Memory Stress",
            description: "Trigger OOM scenarios",
            status: "success",
          },
          {
            type: "Disk I/O Stress",
            description: "Simulate disk I/O pressure",
            status: "failed",
          },
        ],
      },
      {
        id: "drill-003",
        taskNumber: 3,
        taskId: "DRILL-2024-12-003",
        createdAt: "2024-12-24T09:00:00Z",
        status: "failed",
        faultCount: 1,
        faults: [
          {
            type: "Exception Injection",
            description: "Inject NullPointerException to test error handling",
            status: "failed",
          },
        ],
      },
    ];

    setDrillHistory(mockHistory);
  };

  // Refresh service info
  const handleRefreshServiceInfo = () => {
    handleLoadServiceInfo();
  };

  // Create wiki documentation
  const handleCreateWiki = async () => {
    if (!wikiRepoInput.trim() || !serviceInfo) return;

    setIsCreatingWiki(true);

    // Simulate API call to DeepInsights to create wiki
    setTimeout(() => {
      // Mock successful wiki creation
      const generatedWikiUrl = `https://wiki.company.com/services/${serviceInfo.name}`;

      setServiceInfo({
        ...serviceInfo,
        wikiUrl: generatedWikiUrl,
      });

      // Clear the input
      setWikiRepoInput("");
      setIsCreatingWiki(false);
    }, 1500);
  };

  // Execute code analysis
  const handleAnalyzeCode = () => {
    setIsAnalyzing(true);

    // Simulate analysis process
    setTimeout(() => {
      const mockFaults: FaultType[] = [
        {
          id: "1",
          type: "Pod Failure",
          description:
            "Simulate Pod crash to test service auto-recovery and health check mechanisms",
          selected: false,
        },
        {
          id: "2",
          type: "Network Delay",
          description:
            "Inject network delay (100-500ms) to verify timeout handling and retry mechanisms",
          selected: false,
        },
        {
          id: "3",
          type: "CPU Stress",
          description:
            "Simulate high CPU load (80-95%) to test resource limits and performance degradation strategies",
          selected: false,
        },
        {
          id: "4",
          type: "Memory Stress",
          description:
            "Simulate memory pressure, trigger OOM scenarios, verify memory management and error recovery",
          selected: false,
        },
        {
          id: "5",
          type: "Disk I/O Stress",
          description:
            "Simulate disk I/O pressure to test persistence operations and fallback solutions",
          selected: false,
        },
      ];

      // Add AI recommended faults to fault list
      setFaultTypes((prev) => [...prev, ...mockFaults]);
      setIsAnalyzing(false);
    }, 2000);
  };

  // Toggle fault type selection
  const handleToggleFault = (id: string) => {
    setFaultTypes((prev) =>
      prev.map((fault) =>
        fault.id === id ? { ...fault, selected: !fault.selected } : fault
      )
    );
  };

  // Add custom fault type
  const handleAddCustomFault = () => {
    if (!customFaultInput.trim()) return;

    const newFault: FaultType = {
      id: `custom-${Date.now()}`,
      type: "Custom Fault",
      description: customFaultInput,
      selected: true,
    };

    setFaultTypes((prev) => [...prev, newFault]);
    setCustomFaultInput("");
  };

  // Generate drill task
  const handleGenerateDrill = () => {
    setStep("confirm");
  };

  // Confirm and create drill
  const handleConfirmDrill = () => {
    const newDrill: DrillTask = {
      id: `drill-${Date.now()}`,
      taskNumber: drillHistory.length + 1,
      taskId: `DRILL-${new Date()
        .toISOString()
        .split("T")[0]
        .replace(/-/g, "")}-${String(drillHistory.length + 1).padStart(
        3,
        "0"
      )}`,
      createdAt: new Date().toISOString(),
      status: "running",
      faultCount: selectedFaults.length,
      creationLabel: creationLabel || undefined,
      faults: selectedFaults.map((fault) => ({
        type: fault.type,
        description: fault.description,
      })),
    };

    // Add new drill to history
    setDrillHistory((prev) => [...prev, newDrill]);

    // Reset only fault-related states, keep service info and history
    setStep("select");
    setFaultTypes([]);
    setCustomFaultInput("");
    setShowManualAdd(false);
    setExpandAllFaults(false);
    setCreationLabel("");
  };

  const resetState = () => {
    setStep("select");
    setServiceInput("");
    setServiceInfo(null);
    setFaultTypes([]);
    setCustomFaultInput("");
    setShowManualAdd(false);
    setExpandAllFaults(false);
    setCreationLabel("");
    setDrillHistory([]);
  };

  const selectedFaults = faultTypes.filter((f) => f.selected);

  // Display logic for fault list - show first 10 or all based on expand state
  const displayedFaults =
    expandAllFaults || faultTypes.length <= 10
      ? faultTypes
      : faultTypes.slice(0, 10);
  const hasMoreFaults = faultTypes.length > 10;

  // Display logic for history - show first 2 or all based on expand state
  const displayedHistory =
    expandHistory || drillHistory.length <= 2
      ? drillHistory
      : drillHistory.slice(0, 2);
  const hasMoreHistory = drillHistory.length > 2;

  // Pagination logic
  const totalPages = Math.ceil(faultTypes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFaults = faultTypes.slice(startIndex, endIndex);

  return (
    <div className={styles.aiHelperContainer}>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>
          AI Helper - Intelligent Fault Injection Assistant
        </h2>
        <p className={styles.pageDescription}>
          Smart chaos engineering experiment recommendations based on service
          code analysis
        </p>
      </div>

      {/* Step 1: Service Selection */}
      <Card
        free
        className={styles.cardSection}
        contentHeight="auto"
      >
        <div className={styles.cardContent}>
          <div className={styles.stepHeader}>
            <div className={styles.stepBadge}>
              1
            </div>
            <div className={styles.stepInfo}>
              <div className={styles.stepTitle}>Select Service</div>
              <div className={styles.stepSubtitle}>
                Choose from the list or manually enter service name
              </div>
            </div>
          </div>
          <div className={styles.divider} />
          <div className={styles.formField}>
            <div className={styles.fieldLabel}>Service Name</div>
            <div className={styles.inputGroup}>
              <Select
                className={styles.flexInput}
                showSearch
                placeholder="Select or enter service name..."
                value={serviceInput}
                onChange={(value) => setServiceInput(value)}
                dataSource={services}
                hasClear
              />
              <Button 
                type="primary" 
                onClick={handleLoadServiceInfo} 
                disabled={!serviceInput}
              >
                <span className={styles.iconText}>
                  <Search style={{ width: '16px', height: '16px' }} />
                  Query
                </span>
              </Button>
            </div>
          </div>

          {/* Service Details */}
          {serviceInfo && (
            <div className={styles.serviceDetails}>
              <div className={styles.serviceDetailsHeader}>
                <div className={styles.serviceDetailsTitle}>
                  <CheckCircle2 style={{ width: '20px', height: '20px', color: '#52c41a' }} />
                  <h3 className={styles.serviceDetailsHeading}>Service Details</h3>
                </div>
                <Button 
                  text 
                  onClick={handleRefreshServiceInfo} 
                  className={styles.h32}
                >
                  <span className={styles.iconText}>
                    <RefreshCw style={{ width: '16px', height: '16px' }} />
                  </span>
                </Button>
              </div>
              <div className={`${styles.divider} ${styles.mb12} ${styles.mt12}`} />
              <div className={styles.serviceDetailsGrid}>
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Service Name</div>
                  <div className={styles.detailValue}>{serviceInfo.name}</div>
                </div>
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Namespace</div>
                  <div><Tag type="normal" size="small">{serviceInfo.namespace}</Tag></div>
                </div>
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Cluster Info</div>
                  <div className={styles.detailValue}>{serviceInfo.cluster}</div>
                </div>
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Code Repository</div>
                  {serviceInfo.codeRepo ? (
                    <a
                      href={serviceInfo.codeRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.detailLink}
                    >
                      <Code style={{ width: '12px', height: '12px' }} />
                      GitHub
                      <ExternalLink style={{ width: '12px', height: '12px' }} />
                    </a>
                  ) : (
                    <div className={styles.detailError}>
                      <AlertCircle style={{ width: '16px', height: '16px' }} />
                      <span>Repository not found</span>
                    </div>
                  )}
                </div>
                <div className={`${styles.detailItem} ${styles.gridSpan2}`}>
                  <div className={styles.detailLabel}>Wiki Documentation</div>
                  {serviceInfo.wikiUrl ? (
                    <a
                      href={serviceInfo.wikiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.detailLink}
                    >
                      {serviceInfo.wikiUrl}
                      <ExternalLink style={{ width: '12px', height: '12px' }} />
                    </a>
                  ) : (
                    <div className={styles.wikiMissing}>
                      <div className={styles.wikiMissingMessage}>
                        <AlertCircle style={{ width: '16px', height: '16px' }} />
                        <span>Wiki documentation not found</span>
                      </div>
                      <div className={styles.wikiCreateBox}>
                        <p className={styles.wikiCreateText}>
                          Create wiki documentation automatically by providing the repository URL
                        </p>
                        <div className={styles.inputGroup}>
                          <Input
                            placeholder="Enter repository URL (e.g., https://github.com/company/repo)"
                            value={wikiRepoInput}
                            onChange={setWikiRepoInput}
                            className={styles.flexInput}
                            size="small"
                          />
                          <Button
                            type="primary"
                            onClick={handleCreateWiki}
                            disabled={!wikiRepoInput.trim() || isCreatingWiki}
                            size="small"
                            loading={isCreatingWiki}
                          >
                            {isCreatingWiki ? 'Creating...' : (
                              <span className={styles.iconText}>
                                <Plus style={{ width: '12px', height: '12px' }} />
                                Create Wiki
                              </span>
                            )}
                          </Button>
                        </div>
                        <p className={styles.wikiCreateFooter}>
                          This will call DeepInsights API to generate wiki documentation based on the repository
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Warning Message */}
              {(!serviceInfo.codeRepo || !serviceInfo.wikiUrl) && (
                <div className={styles.warningBox}>
                  <div className={styles.warningContent}>
                    <AlertCircle style={{ width: '20px', height: '20px', color: '#fa8c16', flexShrink: 0, marginTop: '2px' }} />
                    <div className={styles.warningText}>
                      <p className={styles.warningMessage}>
                        This service is missing necessary configuration. Please add the repository and Wiki information in
                        <a
                          href="https://deepinsights.company.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.warningLink}
                        >
                          DeepInsights
                        </a>
                        first, then click the refresh button in the upper right corner to update.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <Button
                type="primary"
                onClick={handleAnalyzeCode}
                className={styles.fullWidthButton}
                disabled={isAnalyzing || !serviceInfo.codeRepo}
                loading={isAnalyzing}
              >
                {isAnalyzing ? 'Analyzing code...' : (
                  <span className={styles.iconText}>
                    <Sparkles style={{ width: '16px', height: '16px' }} />
                    Run Code Analysis
                  </span>
                )}
              </Button>
              {!serviceInfo.codeRepo && (
                <p className={styles.buttonHelpText}>
                  Code repository configuration required for analysis
                </p>
              )}
            </div>
          )}

          {/* Creation History */}
          {serviceInfo && drillHistory.length > 0 && (
            <div className={styles.historySection}>
              <div className={styles.historyHeader}>
                <History style={{ width: '16px', height: '16px', color: '#666' }} />
                <div>
                  <h3 className={styles.historyTitle}>Creation History</h3>
                  <p className={styles.historySubtitle}>
                    {drillHistory.length} task{drillHistory.length > 1 ? 's' : ''} found for this service
                  </p>
                </div>
              </div>
              <div className={`${styles.divider} ${styles.mb8} ${styles.mt8}`} />
              <div className={styles.historyList}>
                {displayedHistory.map((task) => (
                  <div
                    key={task.id}
                    className={styles.historyItem}
                    onClick={() => {
                      setSelectedTask(task);
                      setShowTaskDetail(true);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#40a9ff';
                      e.currentTarget.style.backgroundColor = '#e6f7ff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#d9d9d9';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <div className={styles.historyItemContent}>
                      <div className={styles.historyItemLeft}>
                        <div className={styles.historyItemBadge}>
                          #{task.taskNumber}
                        </div>
                        <div className={styles.historyItemInfo}>
                          <div className={styles.historyItemTitle}>
                            <span className={styles.historyItemTaskId}>{task.taskId}</span>
                            {task.creationLabel && (
                              <Tag size="small" type="normal">{task.creationLabel}</Tag>
                            )}
                            <Tag
                              size="small"
                              color={
                                task.status === 'completed' ? 'green' :
                                task.status === 'running' ? 'blue' : 'red'
                              }
                            >
                              {task.status}
                            </Tag>
                          </div>
                          <div className={styles.historyItemMeta}>
                            <span className={styles.historyItemTime}>
                              <Clock style={{ width: '10px', height: '10px' }} />
                              {new Date(task.createdAt).toLocaleString()}
                            </span>
                            <span>{task.faultCount} fault{task.faultCount > 1 ? 's' : ''}</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.historyItemIcon}>
                        <ExternalLink style={{ width: '12px', height: '12px', color: '#999', flexShrink: 0 }} />
                      </div>
                    </div>
                  </div>
                ))}  
                {hasMoreHistory && (
                  <div className={styles.expandButton}>
                    <Button
                      text
                      onClick={() => setExpandHistory(!expandHistory)}
                      className={`${styles.w100} ${styles.h28}`}
                    >
                      <span className={styles.iconText}>
                        <ChevronsUpDown style={{ width: '12px', height: '12px' }} />
                        <span className={styles.textTiny}>
                          {expandHistory
                            ? `Show Less (${drillHistory.length - 2} hidden)`
                            : `Expand All (Show ${drillHistory.length - 2} more)`}
                        </span>
                      </span>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Step 2: Planned Fault List */}
      {serviceInfo && step !== "confirm" && (
        <Card
          free
          className={styles.cardSection}
          contentHeight="auto"
        >
          <div className={styles.cardContent}>
            <div className={styles.stepHeaderWithActions}>
              <div className={`${styles.flexCenter} ${styles.gap8}`}>
                <div className={styles.stepBadge}>
                  2
                </div>
                <div className={styles.stepInfo}>
                  <div className={styles.stepTitle}>Planned Fault List</div>
                  <div className={styles.stepSubtitle}>
                    {faultTypes.length > 0
                      ? `${faultTypes.length} fault type${faultTypes.length > 1 ? 's' : ''} added`
                      : 'No faults added yet'}
                  </div>
                </div>
              </div>
              <div className={styles.headerActions}>
                <Balloon
                  trigger={
                    <div className={styles.actionItem}>
                      <span className={styles.actionLabel}>Creation Label</span>
                      <Input
                        placeholder="e.g., Q4-Performance-Test"
                        value={creationLabel}
                        onChange={setCreationLabel}
                        className={styles.creationLabelInput}
                        size="small"
                      />
                    </div>
                  }
                  closable={false}
                  align="b"
                >
                  Helps identify and filter drill tasks for better organization
                </Balloon>

                <Balloon
                  trigger={
                    <div className={styles.actionItem}>
                      <span className={styles.actionLabelClickable}>Manual Add</span>
                      <Switch
                        checked={showManualAdd}
                        onChange={setShowManualAdd}
                        size="small"
                      />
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
                      <span className={styles.faultSelectedCount}>{selectedFaults.length}</span>{' '}
                      fault{selectedFaults.length > 1 ? 's' : ''} selected
                    </p>
                  </div>
                )}

                <div className={styles.faultList}>
                  {displayedFaults.map((fault, index) => (
                    <div
                      key={fault.id}
                      className={`${styles.faultItem} ${fault.selected ? styles.faultItemSelected : ''}`}
                      onClick={() => handleToggleFault(fault.id)}
                      onMouseEnter={(e) => {
                        if (!fault.selected) {
                          e.currentTarget.style.borderColor = '#40a9ff';
                          e.currentTarget.style.backgroundColor = '#fafafa';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!fault.selected) {
                          e.currentTarget.style.borderColor = '#d9d9d9';
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      <div className={styles.faultItemContent}>
                        <Checkbox
                          checked={fault.selected}
                          onChange={() => handleToggleFault(fault.id)}
                          style={{ marginTop: '2px' }}
                        />

                        <div className={styles.faultItemNumber}>
                          {index + 1}
                        </div>

                        <div className={styles.faultItemInfo}>
                          <div className={styles.faultItemHeader}>
                            <span className={styles.faultItemType}>
                              {fault.type}
                            </span>
                            {fault.id.startsWith("custom") ? (
                              <Tag size="small" type="normal">Custom</Tag>
                            ) : (
                              <Tag size="small" color="purple">
                                <span className={styles.iconText}>
                                  <Sparkles style={{ width: '8px', height: '8px' }} />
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
                          <CheckCircle2 style={{ width: '14px', height: '14px', color: '#1890ff' }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {hasMoreFaults && (
                  <div className={styles.expandButton}>
                    <Button
                      text
                      onClick={() => setExpandAllFaults(!expandAllFaults)}
                      className={`${styles.w100} ${styles.h28}`}
                    >
                      <span className={styles.iconText}>
                        <ChevronsUpDown style={{ width: '12px', height: '12px' }} />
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
                    ? 'Use the form below to add custom faults'
                    : 'Run code analysis or enable manual add to add faults'}
                </p>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Custom Fault Type Card */}
      {serviceInfo && showManualAdd && step !== "confirm" && (
        <Card
          free
          className={styles.cardSection}
          contentHeight="auto"
        >
          <div className={styles.cardContent}>
            <div className={styles.stepHeader}>
              <div className={styles.stepBadge}>
                <Plus style={{ width: '20px', height: '20px' }} />
              </div>
              <div className={styles.stepInfo}>
                <div className={styles.stepTitle}>Add Custom Fault Type</div>
                <div className={styles.stepSubtitle}>
                  Select recommended template or manually enter specific fault scenario description
                </div>
              </div>
            </div>
            <div className={styles.divider} />
            <div className={styles.formField}>
              <div className={styles.templateHeader}>
                <span className={styles.fontBold}>Recommended Templates</span>
                <Balloon
                  trigger={
                    <div className={styles.actionItem}>
                      <span className={styles.actionLabelClickable}>Expand All</span>
                      <Switch
                        checked={expandAllFaults}
                        onChange={setExpandAllFaults}
                        size="small"
                      />
                    </div>
                  }
                  closable={false}
                  align="b"
                >
                  Show all available templates
                </Balloon>
              </div>
              <div className={styles.templateGrid}>
                {faultTemplates
                  .slice(0, expandAllFaults ? faultTemplates.length : 6)
                  .map((template) => (
                    <div key={template.id}>
                      <Button
                        text
                        onClick={() => setCustomFaultInput(template.template)}
                        className={styles.templateButton}
                      >
                        <div className={styles.templateButtonHeader}>
                          <FileText style={{ width: '16px', height: '16px' }} />
                          <span className={styles.templateButtonTitle}>{template.name}</span>
                        </div>
                        <p className={styles.templateButtonDescription}>
                          {template.template}
                        </p>
                      </Button>
                    </div>
                  ))}
              </div>
              {!expandAllFaults && faultTemplates.length > 6 && (
                <p className={styles.templateFooter}>
                  {faultTemplates.length - 6} more template{faultTemplates.length - 6 > 1 ? 's' : ''} available - enable "Expand All" to view
                </p>
              )}
            </div>

            <div className={styles.divider} />

            <div>
              <div className={`${styles.fieldLabel} ${styles.mb8}`}>Fault Description</div>
              <TextArea
                placeholder="E.g., Simulate database connection timeout for 30 seconds, affecting 50% of requests..."
                value={customFaultInput}
                onChange={setCustomFaultInput}
                rows={4}
              />
              <p className={`${styles.textSmall} ${styles.colorGray} ${styles.mt8}`}>
                Tip: Placeholders in templates (like {'{'}service_name{'}'}, {'{'}percentage{'}'}) can be edited directly
              </p>
            </div>
            <Button
              onClick={handleAddCustomFault}
              className={`${styles.w100} ${styles.mt8}`}
              disabled={!customFaultInput.trim()}
            >
              <span className={styles.iconText}>
                <Plus style={{ width: '16px', height: '16px' }} />
                Add to Fault List
              </span>
            </Button>
          </div>
        </Card>
      )}

      {/* Generate Drill Button */}
      {serviceInfo && step !== "confirm" && selectedFaults.length > 0 && (
        <div className={styles.flexEnd}>
          <Button 
            type="primary" 
            size="large" 
            onClick={handleGenerateDrill}
          >
            Generate Drill Task
            <span className={styles.buttonBadge}>
              {selectedFaults.length}
            </span>
          </Button>
        </div>
      )}

      {/* Step 3: Confirmation Page */}
      {step === "confirm" && (
        <Card
          free
          contentHeight="auto"
        >
          <div className={styles.cardContent}>
            <div className={styles.stepHeader}>
              <div className={`${styles.stepBadge} ${styles.stepBadgeSuccess}`}>
                <CheckCircle2 style={{ width: '20px', height: '20px' }} />
              </div>
              <div className={styles.stepInfo}>
                <div className={styles.stepTitle}>Confirm Drill Task</div>
                <div className={styles.stepSubtitle}>
                  Please confirm the following drill configuration
                </div>
              </div>
            </div>
            <div className={styles.divider} />
            <div className={styles.formField}>
              <h3 className={styles.sectionTitle}>Target Service</h3>
              <div className={styles.serviceDetails}>
                <div className={`${styles.serviceDetailRow} ${styles.mb8}`}>
                  <span className={styles.colorGray}>Service Name:</span>
                  <span>{serviceInfo?.name}</span>
                </div>
                <div className={`${styles.serviceDetailRow} ${styles.mb8}`}>
                  <span className={styles.colorGray}>Namespace:</span>
                  <Tag size="small" type="normal">{serviceInfo?.namespace}</Tag>
                </div>
                <div className={styles.serviceDetailRow}>
                  <span className={styles.colorGray}>Cluster:</span>
                  <span className={styles.textMedium}>{serviceInfo?.cluster}</span>
                </div>
              </div>
            </div>

            <div className={`${styles.divider} ${styles.mb24} ${styles.mt24}`} />

            <div className={styles.formField}>
              <h3 className={styles.sectionTitleSmall}>
                Fault Injection Tasks
                <span className={`${styles.textSmall} ${styles.colorGray} ${styles.ml8}`}>
                  (Total: {selectedFaults.length})
                </span>
              </h3>
              <div className={styles.faultListColumn}>
                {selectedFaults.map((fault, index) => (
                  <div
                    key={fault.id}
                    className={styles.faultConfirmItem}
                  >
                    <div className={styles.faultConfirmContent}>
                      <div className={styles.faultConfirmNumber}>
                        {index + 1}
                      </div>
                      <div className={styles.faultConfirmInfo}>
                        <div className={styles.faultConfirmHeader}>
                          <span className={styles.faultConfirmType}>{fault.type}</span>
                          {fault.id.startsWith("custom") && (
                            <Tag size="small" type="normal">Custom</Tag>
                          )}
                        </div>
                        <p className={styles.faultConfirmDescription}>
                          {fault.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.actionButtons}>
              <Button onClick={() => setStep("select")} className={styles.flex1}>
                Return to Modify
              </Button>
              <Button 
                type="primary" 
                onClick={handleConfirmDrill} 
                className={styles.flex1}
              >
                <span className={styles.iconText}>
                  <CheckCircle2 style={{ width: '16px', height: '16px' }} />
                  Confirm and Create Drill
                </span>
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Task Detail Dialog */}
      <Dialog
        visible={showTaskDetail}
        onClose={() => setShowTaskDetail(false)}
        onCancel={() => setShowTaskDetail(false)}
        title="Create Task Details"
        footer={
          <Button type="primary" onClick={() => setShowTaskDetail(false)}>
            Close
          </Button>
        }
        className={styles.dialogWide}
      >
        {selectedTask && (
          <div className={styles.dialogContent}>
            <div className={styles.dialogDetailBox}>
              <div>
                <div className={`${styles.textSmall} ${styles.colorGray}`}>Task Number</div>
                <p className={styles.dialogDetailValue}>#{selectedTask.taskNumber}</p>
              </div>
              <div>
                <div className={`${styles.textSmall} ${styles.colorGray}`}>Task ID</div>
                <p className={styles.dialogDetailValue}>{selectedTask.taskId}</p>
              </div>
              <div>
                <div className={`${styles.textSmall} ${styles.colorGray}`}>Status</div>
                <p className={styles.dialogDetailStatus}>
                  <Tag
                    color={
                      selectedTask.status === 'completed' ? 'green' :
                      selectedTask.status === 'running' ? 'blue' : 'red'
                    }
                  >
                    {selectedTask.status}
                  </Tag>
                </p>
              </div>
              <div>
                <div className={`${styles.textSmall} ${styles.colorGray}`}>Created At</div>
                <p className={styles.dialogDetailText}>
                  {new Date(selectedTask.createdAt).toLocaleString()}
                </p>
              </div>
              {selectedTask.creationLabel && (
                <div className={styles.dialogDetailGridSpan2}>
                  <div className={`${styles.textSmall} ${styles.colorGray}`}>Creation Label</div>
                  <p className={styles.dialogDetailStatus}>
                    <Tag type="normal">{selectedTask.creationLabel}</Tag>
                  </p>
                </div>
              )}
              <div className={selectedTask.creationLabel ? styles.dialogDetailGridAuto : styles.dialogDetailGridSpan2}>
                <div className={`${styles.textSmall} ${styles.colorGray}`}>Fault Count</div>
                <div className={styles.dialogFaultCount}>
                  <p className={styles.m0}>
                    {selectedTask.faultCount} fault{selectedTask.faultCount > 1 ? 's' : ''}
                  </p>
                  {selectedTask.faults.length > 0 && (
                    <span className={`${styles.dialogFaultStatus} ${styles.textSmall} ${styles.colorGray}`}>
                      (
                      <span className={styles.colorSuccess}>
                        {selectedTask.faults.filter((f) => f.status === 'success').length}
                      </span>
                      {'/'}
                      <span className={styles.colorError}>
                        {selectedTask.faults.filter((f) => f.status === 'failed').length}
                      </span>
                      )
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className={`${styles.divider} ${styles.mb24} ${styles.mt24}`} />

            <div>
              <h3 className={styles.sectionTitle}>Create Drill Tasks</h3>
              <div className={styles.dialogFaultList}>
                {selectedTask.faults.map((fault, index) => (
                  <div
                    key={`${fault.type}-${index}`}
                    className={styles.dialogFaultItem}
                  >
                    <div className={styles.dialogFaultItemContent}>
                      <div className={styles.dialogFaultNumber}>
                        {index + 1}
                      </div>
                      <div className={styles.flex1}>
                        <div className={styles.dialogFaultItemHeader}>
                          <span className={styles.fontBold}>{fault.type}</span>
                          {fault.type.includes('Custom') && (
                            <Tag size="small" type="normal">Custom</Tag>
                          )}
                          {fault.status && (
                            fault.status === 'success' ? (
                              <CheckCircle2 style={{ width: '16px', height: '16px', color: '#52c41a' }} />
                            ) : (
                              <XCircle style={{ width: '16px', height: '16px', color: '#ff4d4f' }} />
                            )
                          )}
                        </div>
                        <p className={styles.dialogFaultDescription}>
                          {fault.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default AIHelperContent;
