/**
 * AI Helper - 智能故障注入助手
 * 主入口文件，组装所有子组件
 *
 * 组件结构：
 * - ServiceSelector: 步骤1 - 服务选择
 * - ServiceDetails: 服务详情展示
 * - DrillHistory: 创建历史记录
 * - FaultList: 步骤2 - 故障列表
 * - CustomFaultDrawer: 自定义故障抽屉
 * - ConfirmationView: 步骤3 - 确认页面
 * - TaskDetailDialog: 任务详情弹窗
 */

import React, { useState, useEffect } from "react";
import { Button, Card } from "@alicloud/console-components";
import styles from "../index.css";
import { useSelector } from "utils/libs/sre-utils-dva/hooks";
import { getActiveNamespace } from "utils/libs/sre-utils";

// 导入子组件
import ServiceSelector from "./ServiceSelector";
import ServiceDetails from "./ServiceDetails";
import DrillHistory from "./DrillHistory";
import FaultList from "./FaultList";
import CustomFaultDrawer from "./CustomFaultDrawer";
import ConfirmationView from "./ConfirmationView";
import TaskDetailDialog from "./TaskDetailDialog";

import {
  useGetApplicationDetail,
  useSubmitCodeAnalysis,
  useQueryCodeAnalysis,
  useListFaultTemplates,
  useCreateBatchExperimentsTask,
  useQueryBatchExperimentsTask,
} from "../service";

// 导入类型定义
import type {
  ServiceInfo,
  FaultType,
  DrillTask,
  FaultTemplate,
  Step,
} from "./types";

const AIHelperContent: React.FC<any> = () => {
  const chaosContext = useSelector(({ loginUser }) => loginUser);
  const namespace = getActiveNamespace();
  // ============= 状态管理 =============
  const [step, setStep] = useState<Step>("select");
  const [faultTypes, setFaultTypes] = useState<FaultType[]>([]);
  const [customFaultInput, setCustomFaultInput] = useState("");
  const [customFaultName, setCustomFaultName] = useState("");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [expandAllFaults, setExpandAllFaults] = useState(false);
  const [selectedTask, setSelectedTask] = useState<DrillTask | null>(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [creationLabel, setCreationLabel] = useState("");

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const {
    run: fetchApplicationDetail,
    data: applicationDetail,
    refresh: refreshApplicationDetail,
    loading: isLoadingApplicationDetail,
  } = useGetApplicationDetail();

  //todo 代码分析部分
  const { runAsync: submitCodeAnalysis } = useSubmitCodeAnalysis();
  const {
    run: queryCodeAnalysis,
    data: codeAnalysisQueryData,
    loading: isQueryingCodeAnalysis,
    cancel: cancelQueryCodeAnalysis,
    // refresh: refreshCodeAnalysisQuery,
    error: codeAnalysisQueryError,
    mutate
  } = useQueryCodeAnalysis(3000); // 每3秒轮询一次

  // 创建钻取任务
  const {
    runAsync: runCreateBatchExperimentsTask,
    data: BatchExperimentsTasks,
  } = useCreateBatchExperimentsTask();
  // 历史任务列表
  const {
    run: queryBatchExperimentsTask,
    data: batchExperimentsTaskData,
    refresh: refreshBatchExperimentsTask,
    loading: isLoadingBatchExperimentsTask,
  } = useQueryBatchExperimentsTask();

  // 1步 服务信息计算属性
  const serviceInfoEffect = React.useMemo(() => {
    if (applicationDetail) {
      return {
        name: applicationDetail?.appName,
        namespace: applicationDetail?.namespace,
        cluster: applicationDetail?.cluster,
        codeRepo: applicationDetail?.codeRepo || null,
        wikiUrl: applicationDetail?.wikiUrl || null,
        ...applicationDetail,
      };
    }
    return null;
  }, [applicationDetail]);

  /**
   * 加载服务信息
   */
  const handleLoadServiceInfo = (serviceInput) => {
    setFaultTypes([]);
    mutate(undefined);
    if (!serviceInput) return;
    fetchApplicationDetail({
      namespace,
      app_name: serviceInput,
      userId: chaosContext.userId,
      lang: "en-US",
    });
  };

  const handleAnalyzeCode =  async (e) => {
    console.log("Submitting code analysis for:", e);
    setFaultTypes([]);
    return  submitCodeAnalysis(e).then((res) => {
      setIsAnalyzing(true);
      //! todo 提交后开始轮询查询结果 error
      queryCodeAnalysis({
        taskId: res.taskId,
        // taskId: "task-715594a6332d5faa6baddda09bc4dec6",
        // taskId:"task-a380aee2ad620b67c77709d70a68adb0",
        repoName: e?.repoName?.includes(e?.owner) ? e?.repoName : `${e?.owner}/${e?.repoName}`,
        userId: chaosContext.userId,
        namespace,
        app_name: e.app_name,
      });
    });
  };

  useEffect(() => {
    // 监听查询结果变化

    if (codeAnalysisQueryError) {
      setIsAnalyzing(false);
    }

    if (codeAnalysisQueryData) {
      if (
        codeAnalysisQueryData?.status === "completed" ||
        codeAnalysisQueryData?.status === "failed"
      ) {
        // 分析完成，停止轮询
        setIsAnalyzing(false);
        cancelQueryCodeAnalysis();
        // 将 analysisResult 转换并融合到故障类型数组
        const analyzedFaults: FaultType[] = (
          codeAnalysisQueryData.analysisResult || []
        ).map((item, index) => ({
          action_code: item?.action_code,
          description: item.description,
          name: item.name,
          parameters: item.parameters,
          tags: item.tags,
          //
          id: `analyzed-${index}-${Date.now()}`,
          selected: false,
          actionCode: item.actionCode,
        }));

        setFaultTypes((prev) => {
          const merged = [...prev, ...analyzedFaults];
          // 按 name 字段去重
          const unique = merged.filter(
            (item, index, self) =>
              index === self.findIndex((t) => t.name === item.name),
          );
          return unique;
        });
      }
    }
  }, [codeAnalysisQueryData, codeAnalysisQueryError]);

  const {
    run: listFaultTemplates,
    data: faultTemplatesData,
    loading: isLoadingFaultTemplates,
  } = useListFaultTemplates();

  useEffect(() => {
    // 加载故障模板
    listFaultTemplates({
      userId: chaosContext.userId,
      namespace,
    });

    if (serviceInfoEffect) {
      queryBatchExperimentsTask({
        namespace,
        app_name: serviceInfoEffect?.app_name || "",
      });
    }
  }, [chaosContext.userId, namespace, serviceInfoEffect]);

  /**
   * 切换故障类型选择状态
   */
  const handleToggleFault = (id: string) => {
    setFaultTypes((prev) =>
      prev.map((fault) =>
        fault.id === id ? { ...fault, selected: !fault.selected } : fault,
      ),
    );
  };

  /**
   * 添加自定义故障类型
   */
  const handleAddCustomFault = () => {
    if (!customFaultInput.trim()) return;
    const newFault: FaultType = {
      id: `custom-${Date.now()}`,
      // action_code: templateContent || "",
      name: customFaultName.trim() || "Custom Fault",
      description: customFaultInput,
      selected: true,
      isManual: true,
    };

    setFaultTypes((prev) => {
      const merged = [...prev, newFault];
      // 按 name 字段去重
      const unique = merged.filter(
        (item, index, self) =>
          index === self.findIndex((t) => t.name === item.name),
      );
      return unique;
    });
    setCustomFaultInput("");
    setCustomFaultName("");
    setDrawerVisible(false);
  };
  /**
   * 确认并创建钻取任务
   */
  const handleConfirmDrill = (input: string) => {
    const selectedFaults = faultTypes.filter((f) => f.selected);
    runCreateBatchExperimentsTask({
      namespace,
      app_name: applicationDetail?.app_name || "",
      k8sNamespace: serviceInfoEffect?.k8sNamespaces?.[0] || "",
      totalCount: selectedFaults.length,
      tags: input,
      appId: applicationDetail?.appId,
      faultRecommendations: selectedFaults
        ?.filter((fault) => !fault.isManual)
        ?.map((fault) => ({
          name: fault.name,
          description: fault.description,
          action_code: fault.action_code,
          parameters: fault.parameters,
        })),
      manualRecommendations: selectedFaults
        .filter((fault) => fault.isManual)
        .map((fault) => ({
          name: fault.name,
          description: fault.description,
          action_code: fault.action_code,
          parameters: fault.parameters,
        })),
    }).finally(() => {
      // 创建完成后刷新历史列表
      refreshBatchExperimentsTask();
    });

    // 重置故障相关状态，保留服务信息和历史
    setStep("select");
    setFaultTypes([]);
    setCustomFaultInput("");
    setDrawerVisible(false);
    setExpandAllFaults(false);
    setCreationLabel("");
  };

  /**
   * 处理任务点击
   */
  const handleTaskClick = (task: DrillTask) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  const selectedFaults = faultTypes.filter((f) => f.selected);

  return (
    <div className={styles.aiHelperContainer}>
      {/* 页面头部 */}
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>
          AI Helper - Intelligent Fault Injection Assistant
        </h2>
        <p className={styles.pageDescription}>
          Smart chaos engineering experiment recommendations based on service
          code analysis
        </p>
      </div>

      {/* 步骤1：服务选择 */}
      <Card free className={styles.cardSection} contentHeight="auto">
        <div className={styles.cardContent}>
          <ServiceSelector onLoadServiceInfo={handleLoadServiceInfo} />

          <div className={styles.serviceDetailsSection}>
            {/* 服务详情 */}
            {serviceInfoEffect && (
              <ServiceDetails
                serviceInfo={serviceInfoEffect}
                // isCreatingWiki={isCreatingWiki}
                isAnalyzing={isAnalyzing}
                isRefreshing={isLoadingApplicationDetail}
                // onCreateWiki={handleCreateWiki}
                onRefreshServiceInfo={refreshApplicationDetail}
                onAnalyzeCode={handleAnalyzeCode}
              />
            )}

            {/* 创建历史 */}
            {serviceInfoEffect && (
              <DrillHistory
                drillHistory={batchExperimentsTaskData?.tasks || []}
                onTaskClick={handleTaskClick}
                onRefresh={refreshBatchExperimentsTask}
                isRefreshing={isLoadingBatchExperimentsTask}
              />
            )}
          </div>
        </div>
      </Card>

      {/* 步骤2：计划故障列表 */}
      {serviceInfoEffect && step !== "confirm" && (
        <FaultList
          codeAnalysisQueryData={codeAnalysisQueryData}
          isAnalyzing={isAnalyzing}
          faultTypes={faultTypes}
          expandAllFaults={expandAllFaults}
          creationLabel={creationLabel}
          showManualAdd={drawerVisible}
          onToggleFault={handleToggleFault}
          onToggleExpandAll={() => {
            setExpandAllFaults((prev) => !prev);
          }}
          onCreationLabelChange={setCreationLabel}
          onToggleManualAdd={setDrawerVisible}
          error={codeAnalysisQueryError}
        />
      )}

      {/* 自定义故障抽屉 */}
      <CustomFaultDrawer
        visible={drawerVisible && step !== "confirm"}
        customFaultInput={customFaultInput}
        customFaultName={customFaultName}
        faultTemplates={faultTemplatesData?.templates || []}
        onClose={() => setDrawerVisible(false)}
        onCustomFaultInputChange={setCustomFaultInput}
        onCustomFaultNameChange={setCustomFaultName}
        onAddCustomFault={handleAddCustomFault}
        onTemplateSelect={setCustomFaultInput}
      />

      {/* 生成钻取按钮 */}
      {serviceInfoEffect && step !== "confirm" && selectedFaults.length > 0 && (
        <div className={styles.flexEnd}>
          <Button
            type="primary"
            size="large"
            onClick={() => {
              setStep("confirm");
            }}
          >
            Generate Drill Task
            <span className={styles.buttonBadge}>{selectedFaults.length}</span>
          </Button>
        </div>
      )}

      {/* 步骤3：确认页面 */}
      {step === "confirm" && serviceInfoEffect && (
        <ConfirmationView
          serviceInfo={serviceInfoEffect}
          selectedFaults={selectedFaults}
          onReturn={() => setStep("select")}
          onConfirm={handleConfirmDrill}
        />
      )}

      {/* 任务详情弹窗 */}
      <TaskDetailDialog
        visible={showTaskDetail}
        task={selectedTask}
        onClose={() => setShowTaskDetail(false)}
      />
    </div>
  );
};

export default AIHelperContent;
