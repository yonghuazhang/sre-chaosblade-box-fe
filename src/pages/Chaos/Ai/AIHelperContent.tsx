import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Label,
  Textarea,
  Checkbox,
  Badge,
  Switch,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Separator,
} from "components/ui";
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
import type { ServiceInfo, FaultType, DrillTask } from "./interface";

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
    "user-service",
    "payment-service",
    "order-service",
    "inventory-service",
    "notification-service",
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
    <div className="space-y-6">
      <div>
        <h2>AI Helper - Intelligent Fault Injection Assistant</h2>
        <p className="text-gray-600 mt-2">
          Smart chaos engineering experiment recommendations based on service
          code analysis
        </p>
      </div>

      {/* Step 1: Service Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600">
              1
            </div>
            <div>
              <CardTitle>Select Service</CardTitle>
              <CardDescription>
                Choose from the list or manually enter service name
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Label className="mb-2 block">Service Name</Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                  >
                    {serviceInput || "Select or enter service name..."}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[400px] p-0" align="start">
                  <Command>
                    <CommandInput
                      placeholder="Search or enter service name..."
                      value={serviceInput}
                      onValueChange={setServiceInput}
                    />
                    <CommandList>
                      <CommandEmpty>
                        Press Enter to use &quot;{serviceInput}
                        &quot;
                      </CommandEmpty>
                      <CommandGroup heading="Recommended Services">
                        {services
                          .filter((service) =>
                            service
                              .toLowerCase()
                              .includes(serviceInput.toLowerCase())
                          )
                          .map((service) => (
                            <CommandItem
                              key={service}
                              value={service}
                              onSelect={(value) => {
                                setServiceInput(value);
                                setOpen(false);
                              }}
                            >
                              <Check
                                className={`mr-2 h-4 w-4 ${
                                  serviceInput === service
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                              />
                              {service}
                            </CommandItem>
                          ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex items-end">
              <Button onClick={handleLoadServiceInfo} disabled={!serviceInput}>
                <Search className="h-4 w-4 mr-2" />
                Query
              </Button>
            </div>
          </div>

          {/* Service Details */}
          {serviceInfo && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <h3 className="text-sm">Service Details</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRefreshServiceInfo}
                  className="h-8"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600 text-xs">Service Name</Label>
                  <p className="text-sm">{serviceInfo.name}</p>
                </div>
                <div>
                  <Label className="text-gray-600 text-xs">Namespace</Label>
                  <p>
                    <Badge variant="outline">{serviceInfo.namespace}</Badge>
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600 text-xs">Cluster Info</Label>
                  <p className="text-sm">{serviceInfo.cluster}</p>
                </div>
                <div>
                  <Label className="text-gray-600 text-xs">
                    Code Repository
                  </Label>
                  {serviceInfo.codeRepo ? (
                    <a
                      href={serviceInfo.codeRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:underline text-sm"
                    >
                      <Code className="h-3 w-3" />
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-1 text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4" />
                      <span>Repository not found</span>
                    </div>
                  )}
                </div>
                <div className="col-span-2">
                  <Label className="text-gray-600 text-xs">
                    Wiki Documentation
                  </Label>
                  {serviceInfo.wikiUrl ? (
                    <a
                      href={serviceInfo.wikiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:underline text-sm"
                    >
                      {serviceInfo.wikiUrl}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <div className="space-y-2 mt-1">
                      <div className="flex items-center gap-1 text-red-600 text-sm mb-2">
                        <AlertCircle className="h-4 w-4" />
                        <span>Wiki documentation not found</span>
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-md space-y-2">
                        <p className="text-xs text-blue-800">
                          Create wiki documentation automatically by providing
                          the repository URL
                        </p>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Enter repository URL (e.g., https://github.com/company/repo)"
                            value={wikiRepoInput}
                            onChange={(e) => setWikiRepoInput(e.target.value)}
                            className="flex-1 h-8 text-sm"
                          />
                          <Button
                            onClick={handleCreateWiki}
                            disabled={!wikiRepoInput.trim() || isCreatingWiki}
                            size="sm"
                            className="h-8 whitespace-nowrap"
                          >
                            {isCreatingWiki ? (
                              <>
                                <Loader2 className="h-3 w-3 mr-1.5 animate-spin" />
                                Creating...
                              </>
                            ) : (
                              <>
                                <Plus className="h-3 w-3 mr-1.5" />
                                Create Wiki
                              </>
                            )}
                          </Button>
                        </div>
                        <p className="text-[10px] text-blue-600">
                          This will call DeepInsights API to generate wiki
                          documentation based on the repository
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Warning Message */}
              {(!serviceInfo.codeRepo || !serviceInfo.wikiUrl) && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-red-800">
                        This service is missing necessary configuration. Please
                        add the repository and Wiki information in
                        <a
                          href="https://deepinsights.company.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium underline mx-1"
                        >
                          DeepInsights
                        </a>
                        first, then click the refresh button in the upper right
                        corner to update.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={handleAnalyzeCode}
                className="w-full"
                disabled={isAnalyzing || !serviceInfo.codeRepo}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing code...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Run Code Analysis
                  </>
                )}
              </Button>
              {!serviceInfo.codeRepo && (
                <p className="text-xs text-center text-gray-500">
                  Code repository configuration required for analysis
                </p>
              )}
            </div>
          )}

          {/* Creation History - Show after service details */}
          {serviceInfo && drillHistory.length > 0 && (
            <div className="mt-6 p-3 bg-gray-50 rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-gray-600" />
                <div>
                  <h3 className="text-sm">Creation History</h3>
                  <p className="text-xs text-gray-600">
                    {drillHistory.length} task
                    {drillHistory.length > 1 ? "s" : ""} found for this service
                  </p>
                </div>
              </div>
              <Separator />
              <div className="space-y-1">
                {displayedHistory.map((task) => (
                  <div
                    key={task.id}
                    className="p-1.5 border rounded cursor-pointer transition-all hover:border-blue-400 hover:bg-blue-50"
                    onClick={() => {
                      setSelectedTask(task);
                      setShowTaskDetail(true);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center justify-center w-5 h-5 rounded bg-gray-100 text-gray-700 text-[10px] font-medium flex-shrink-0">
                          #{task.taskNumber}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1 flex-wrap">
                            <span className="text-xs font-medium">
                              {task.taskId}
                            </span>
                            {task.creationLabel && (
                              <Badge
                                variant="outline"
                                className="text-[10px] h-4 px-1"
                              >
                                {task.creationLabel}
                              </Badge>
                            )}
                            <Badge
                              variant={
                                task.status === "completed"
                                  ? "default"
                                  : task.status === "running"
                                  ? "secondary"
                                  : "destructive"
                              }
                              className={
                                task.status === "completed"
                                  ? "bg-green-100 text-green-700 border-green-200 text-[10px] h-4 px-1"
                                  : task.status === "running"
                                  ? "bg-blue-100 text-blue-700 border-blue-200 text-[10px] h-4 px-1"
                                  : "text-[10px] h-4 px-1"
                              }
                            >
                              {task.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 text-[10px] text-gray-500">
                            <span className="flex items-center gap-0.5">
                              <Clock className="h-2.5 w-2.5" />
                              {new Date(task.createdAt).toLocaleString()}
                            </span>
                            <span>
                              {task.faultCount} fault
                              {task.faultCount > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="h-3 w-3 text-gray-400 flex-shrink-0" />
                    </div>
                  </div>
                ))}
                {hasMoreHistory && (
                  <div className="pt-1.5 border-t">
                    <Button
                      onClick={() => setExpandHistory(!expandHistory)}
                      variant="outline"
                      size="sm"
                      className="w-full h-7"
                    >
                      {expandHistory ? (
                        <>
                          <ChevronsUpDown className="h-3 w-3 mr-1.5" />
                          <span className="text-[11px]">
                            Show Less ({drillHistory.length - 2} hidden)
                          </span>
                        </>
                      ) : (
                        <>
                          <ChevronsUpDown className="h-3 w-3 mr-1.5" />
                          <span className="text-[11px]">
                            Expand All (Show {drillHistory.length - 2} more)
                          </span>
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Step 2: Planned Fault List - Always show after service query */}
      {serviceInfo && step !== "confirm" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600">
                  2
                </div>
                <div>
                  <CardTitle>Planned Fault List</CardTitle>
                  <CardDescription>
                    {faultTypes.length > 0
                      ? `${faultTypes.length} fault type${
                          faultTypes.length > 1 ? "s" : ""
                        } added`
                      : "No faults added yet"}
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {/* Creation Label Input */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-2">
                      <Label
                        htmlFor="creation-label"
                        className="text-sm whitespace-nowrap"
                      >
                        Creation Label
                      </Label>
                      <Input
                        id="creation-label"
                        placeholder="e.g., Q4-Performance-Test"
                        value={creationLabel}
                        onChange={(e) => setCreationLabel(e.target.value)}
                        className="w-64 h-9"
                      />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>
                      Helps identify and filter drill tasks for better
                      organization
                    </p>
                  </TooltipContent>
                </Tooltip>

                {/* Manual Add Toggle */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-2">
                      <Label
                        htmlFor="manual-add-toggle"
                        className="text-sm cursor-pointer whitespace-nowrap"
                      >
                        Manual Add
                      </Label>
                      <Switch
                        id="manual-add-toggle"
                        checked={showManualAdd}
                        onCheckedChange={setShowManualAdd}
                      />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>
                      Skip code analysis and manually define fault scenarios
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {faultTypes.length > 0 ? (
              <div className="space-y-1.5">
                {/* Selected count info */}
                {selectedFaults.length > 0 && (
                  <div className="px-2.5 py-1.5 bg-blue-50 border border-blue-200 rounded-md">
                    <p className="text-[11px] text-blue-700">
                      <span className="font-semibold">
                        {selectedFaults.length}
                      </span>{" "}
                      fault{selectedFaults.length > 1 ? "s" : ""} selected
                    </p>
                  </div>
                )}

                {/* Fault list */}
                <div className="space-y-1">
                  {displayedFaults.map((fault, index) => (
                    <div
                      key={fault.id}
                      className={`relative p-1.5 border rounded-md cursor-pointer transition-all ${
                        fault.selected
                          ? "border-blue-500 bg-gradient-to-r from-blue-50 to-transparent shadow-sm"
                          : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                      }`}
                      onClick={() => handleToggleFault(fault.id)}
                    >
                      <div className="flex items-start gap-2">
                        {/* Checkbox */}
                        <Checkbox
                          checked={fault.selected}
                          onCheckedChange={() => handleToggleFault(fault.id)}
                          className="mt-0.5 h-3.5 w-3.5"
                        />

                        {/* Number indicator */}
                        <div className="flex items-center justify-center w-4 h-4 rounded bg-gray-100 text-gray-600 text-[9px] font-semibold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1 mb-0.5">
                            <span className="text-[11px] font-semibold text-gray-900">
                              {fault.type}
                            </span>
                            {fault.id.startsWith("custom") ? (
                              <Badge
                                variant="secondary"
                                className="h-4 text-[9px] px-1"
                              >
                                Custom
                              </Badge>
                            ) : (
                              <Badge
                                variant="default"
                                className="bg-gradient-to-r from-purple-100 to-purple-50 text-purple-700 border-purple-200 h-4 text-[9px] px-1"
                              >
                                <Sparkles className="h-2 w-2 mr-0.5" />
                                AI
                              </Badge>
                            )}
                          </div>
                          <p className="text-[10px] text-gray-600 leading-snug line-clamp-2">
                            {fault.description}
                          </p>
                        </div>
                      </div>

                      {/* Selection indicator */}
                      {fault.selected && (
                        <div className="absolute top-1.5 right-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Expand All Button */}
                {hasMoreFaults && (
                  <div className="pt-1.5 border-t">
                    <Button
                      onClick={() => setExpandAllFaults(!expandAllFaults)}
                      variant="outline"
                      size="sm"
                      className="w-full h-7"
                    >
                      {expandAllFaults ? (
                        <>
                          <ChevronsUpDown className="h-3 w-3 mr-1.5" />
                          <span className="text-[11px]">
                            Show Less ({faultTypes.length - 10} hidden)
                          </span>
                        </>
                      ) : (
                        <>
                          <ChevronsUpDown className="h-3 w-3 mr-1.5" />
                          <span className="text-[11px]">
                            Expand All (Show {faultTypes.length - 10} more)
                          </span>
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <ListChecks className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No faults added yet</p>
                <p className="text-sm mt-1">
                  {showManualAdd
                    ? "Use the form below to add custom faults"
                    : "Run code analysis or enable manual add to add faults"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Custom Fault Type Card - Show when manual add is enabled */}
      {serviceInfo && showManualAdd && step !== "confirm" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600">
                <Plus className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Add Custom Fault Type</CardTitle>
                <CardDescription>
                  Select recommended template or manually enter specific fault
                  scenario description
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Recommended Templates */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Recommended Templates</Label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-2">
                      <Label
                        htmlFor="expand-templates-toggle"
                        className="text-sm cursor-pointer"
                      >
                        Expand All
                      </Label>
                      <Switch
                        id="expand-templates-toggle"
                        checked={expandAllFaults}
                        onCheckedChange={setExpandAllFaults}
                      />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>Show all available templates</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {faultTemplates
                  .slice(0, expandAllFaults ? faultTemplates.length : 6)
                  .map((template) => (
                    <Button
                      key={template.id}
                      variant="outline"
                      className="h-auto py-3 px-4 text-left justify-start flex-col items-start"
                      onClick={() => setCustomFaultInput(template.template)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4" />
                        <span className="text-sm">{template.name}</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        {template.template}
                      </p>
                    </Button>
                  ))}
              </div>
              {!expandAllFaults && faultTemplates.length > 6 && (
                <p className="text-xs text-gray-500 text-center">
                  {faultTemplates.length - 6} more template
                  {faultTemplates.length - 6 > 1 ? "s" : ""} available - enable
                  "Expand All" to view
                </p>
              )}
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Fault Description</Label>
              <Textarea
                placeholder="E.g., Simulate database connection timeout for 30 seconds, affecting 50% of requests..."
                value={customFaultInput}
                onChange={(e) => setCustomFaultInput(e.target.value)}
                rows={4}
              />
              <p className="text-xs text-gray-500">
                Tip: Placeholders in templates (like {"{"}
                service_name{"}"}, {"{"}percentage{"}"}) can be edited directly
              </p>
            </div>
            <Button
              onClick={handleAddCustomFault}
              variant="outline"
              className="w-full"
              disabled={!customFaultInput.trim()}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add to Fault List
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Generate Drill Button - Show when there are selected faults */}
      {serviceInfo && step !== "confirm" && selectedFaults.length > 0 && (
        <div className="flex justify-end">
          <Button onClick={handleGenerateDrill} size="lg">
            Generate Drill Task
            <span className="ml-2 px-2 py-0.5 bg-white/20 rounded">
              {selectedFaults.length}
            </span>
          </Button>
        </div>
      )}

      {/* Step 3: Confirmation Page */}
      {step === "confirm" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Confirm Drill Task</CardTitle>
                <CardDescription>
                  Please confirm the following drill configuration
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Service Information */}
            <div>
              <h3 className="mb-3">Target Service</h3>
              <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service Name:</span>
                  <span>{serviceInfo?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Namespace:</span>
                  <Badge variant="outline">{serviceInfo?.namespace}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cluster:</span>
                  <span className="text-sm">{serviceInfo?.cluster}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Fault List */}
            <div>
              <h3 className="mb-2 text-sm">
                Fault Injection Tasks
                <span className="text-xs text-gray-600 ml-2">
                  (Total: {selectedFaults.length})
                </span>
              </h3>
              <div className="space-y-1">
                {selectedFaults.map((fault, index) => (
                  <div
                    key={fault.id}
                    className="p-1.5 border border-gray-200 rounded-md"
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-100 text-blue-600 text-[10px] font-semibold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 mb-0.5">
                          <span className="text-[11px] font-semibold">
                            {fault.type}
                          </span>
                          {fault.id.startsWith("custom") && (
                            <Badge
                              variant="secondary"
                              className="text-[9px] h-4 px-1"
                            >
                              Custom
                            </Badge>
                          )}
                        </div>
                        <p className="text-[10px] text-gray-600 leading-snug">
                          {fault.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Operation Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setStep("select")}
                className="flex-1"
              >
                Return to Modify
              </Button>
              <Button onClick={handleConfirmDrill} className="flex-1">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Confirm and Create Drill
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Task Detail Dialog */}
      <Dialog open={showTaskDetail} onOpenChange={setShowTaskDetail}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Task Details</DialogTitle>
            <DialogDescription>
              View complete information about this create task
            </DialogDescription>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-gray-600">Task Number</Label>
                  <p className="text-lg font-medium">
                    #{selectedTask.taskNumber}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Task ID</Label>
                  <p className="text-lg font-medium">{selectedTask.taskId}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Status</Label>
                  <p>
                    <Badge
                      variant={
                        selectedTask.status === "completed"
                          ? "default"
                          : selectedTask.status === "running"
                          ? "secondary"
                          : "destructive"
                      }
                      className={
                        selectedTask.status === "completed"
                          ? "bg-green-100 text-green-700 border-green-200"
                          : selectedTask.status === "running"
                          ? "bg-blue-100 text-blue-700 border-blue-200"
                          : ""
                      }
                    >
                      {selectedTask.status}
                    </Badge>
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Created At</Label>
                  <p className="text-sm">
                    {new Date(selectedTask.createdAt).toLocaleString()}
                  </p>
                </div>
                {selectedTask.creationLabel && (
                  <div className="col-span-2">
                    <Label className="text-gray-600">Creation Label</Label>
                    <p>
                      <Badge variant="outline">
                        {selectedTask.creationLabel}
                      </Badge>
                    </p>
                  </div>
                )}
                <div className={selectedTask.creationLabel ? "" : "col-span-2"}>
                  <Label className="text-gray-600">Fault Count</Label>
                  <div className="flex items-center gap-2">
                    <p>
                      {selectedTask.faultCount} fault
                      {selectedTask.faultCount > 1 ? "s" : ""}
                    </p>
                    {selectedTask.faults.length > 0 && (
                      <span className="text-sm text-gray-600">
                        (
                        <span className="text-green-600">
                          {
                            selectedTask.faults.filter(
                              (f) => f.status === "success"
                            ).length
                          }
                        </span>
                        {"/"}
                        <span className="text-red-600">
                          {
                            selectedTask.faults.filter(
                              (f) => f.status === "failed"
                            ).length
                          }
                        </span>
                        )
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="mb-3">Create Drill Tasks</h3>
                <div className="space-y-2">
                  {selectedTask.faults.map((fault, index) => (
                    <div
                      key={`${fault.type}-${index}`}
                      className="p-3 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{fault.type}</span>
                            {fault.type.includes("Custom") && (
                              <Badge variant="secondary" className="text-xs">
                                Custom
                              </Badge>
                            )}
                            {fault.status &&
                              (fault.status === "success" ? (
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                              ) : (
                                <XCircle className="h-4 w-4 text-red-600" />
                              ))}
                          </div>
                          <p className="text-sm text-gray-600">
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
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AIHelperContent;
