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

import React, { useState, useEffect } from 'react';
import { Button, Card } from '@alicloud/console-components';
import styles from '../index.css';

// 导入子组件
import ServiceSelector from './ServiceSelector';
import ServiceDetails from './ServiceDetails';
import DrillHistory from './DrillHistory';
import FaultList from './FaultList';
import CustomFaultDrawer from './CustomFaultDrawer';
import ConfirmationView from './ConfirmationView';
import TaskDetailDialog from './TaskDetailDialog';

// 导入钩子
import { useGetApplications } from '../service'

// 导入类型定义
import type {
  ServiceInfo,
  FaultType,
  DrillTask,
  FaultTemplate,
  Step,
} from './types';

const AIHelperContent: React.FC<any> = () => {
  // ============= 状态管理 =============
  const [step, setStep] = useState<Step>('select');
  const [serviceInput, setServiceInput] = useState('');
  const [serviceInfo, setServiceInfo] = useState<ServiceInfo | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [faultTypes, setFaultTypes] = useState<FaultType[]>([]);
  const [customFaultInput, setCustomFaultInput] = useState('');
  const [customFaultName, setCustomFaultName] = useState('');
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [expandAllFaults, setExpandAllFaults] = useState(false);
  const [drillHistory, setDrillHistory] = useState<DrillTask[]>([]);
  const [selectedTask, setSelectedTask] = useState<DrillTask | null>(null);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [creationLabel, setCreationLabel] = useState('');
  const [expandHistory, setExpandHistory] = useState(false);
  const [wikiRepoInput, setWikiRepoInput] = useState('');
  const [isCreatingWiki, setIsCreatingWiki] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  

  // ============= 常量数据 =============
  // 服务列表
  const services = [
    { label: 'user-service', value: 'user-service' },
    { label: 'payment-service', value: 'payment-service' },
    { label: 'order-service', value: 'order-service' },
    { label: 'inventory-service', value: 'inventory-service' },
    { label: 'notification-service', value: 'notification-service' },
  ];

  // 故障注入模板
  const faultTemplates: FaultTemplate[] = [
    {
      id: 'exception',
      name: 'Exception Injection',
      template:
        'Inject a throw {exception_classname} fault to {className} of the {service_name} in containers, effect {percentage} pods',
    },
    {
      id: 'latency',
      name: 'Latency Injection',
      template:
        'Inject {delay_ms}ms latency to {method_name} of the {service_name}, effect {percentage}% requests',
    },
    {
      id: 'kill-pod',
      name: 'Pod Termination',
      template:
        'Kill {percentage}% pods of {service_name} in {namespace} namespace on {cluster_name} cluster',
    },
    {
      id: 'network-partition',
      name: 'Network Partition',
      template:
        'Create network partition between {service_name} and {target_service} for {duration} seconds',
    },
    {
      id: 'resource-limit',
      name: 'Resource Limit',
      template:
        'Limit {resource_type} to {limit_value} for {service_name} pods, duration {duration} minutes',
    },
    {
      id: 'error-rate',
      name: 'Error Rate Injection',
      template:
        'Inject {error_code} error with {percentage}% rate to {endpoint} of {service_name}',
    },
    {
      id: 'dns-failure',
      name: 'DNS Failure',
      template:
        'Block DNS resolution for {domain} in {service_name} pods for {duration} seconds',
    },
    {
      id: 'packet-loss',
      name: 'Packet Loss',
      template:
        'Inject {percentage}% packet loss on network traffic to {service_name} for {duration} minutes',
    },
    {
      id: 'container-kill',
      name: 'Container Kill',
      template:
        'Kill containers of {service_name} every {interval} seconds in {namespace} namespace',
    },
    {
      id: 'io-error',
      name: 'I/O Error Injection',
      template:
        'Inject I/O errors with {percentage}% probability on {file_path} for {service_name}',
    },
  ];

  // ============= 业务逻辑函数 =============

  /**
   * 加载服务信息
   */
  const handleLoadServiceInfo = () => {
    if (!serviceInput) return;

    // 模拟数据 - 部分服务可能没有代码仓库或wiki
    const hasCompleteInfo = Math.random() > 0.5;

    setServiceInfo({
      name: serviceInput,
      namespace: 'production',
      cluster: 'k8s-prod-cluster-01',
      codeRepo: hasCompleteInfo
        ? `https://github.com/company/${serviceInput}`
        : null,
      wikiUrl: hasCompleteInfo
        ? `https://wiki.company.com/services/${serviceInput}`
        : null,
    });

    // 加载该服务的钻取历史
    loadDrillHistory(serviceInput);
  };

  /**
   * 加载特定服务的钻取历史
   */
  const loadDrillHistory = (serviceName: string) => {
    // 模拟数据 - user-service没有历史记录
    if (serviceName === 'user-service') {
      setDrillHistory([]);
      return;
    }

    const mockHistory: DrillTask[] = [
      {
        id: 'drill-001',
        taskNumber: 1,
        taskId: 'DRILL-2024-12-001',
        createdAt: '2024-12-20T10:30:00Z',
        status: 'completed',
        faultCount: 3,
        faults: [
          {
            type: 'Pod Failure',
            description: 'Simulate Pod crash to test service auto-recovery',
            status: 'success',
          },
          {
            type: 'Network Delay',
            description: 'Inject 200ms network delay',
            status: 'success',
          },
          {
            type: 'CPU Stress',
            description: 'Simulate 90% CPU load',
            status: 'success',
          },
        ],
      },
      {
        id: 'drill-002',
        taskNumber: 2,
        taskId: 'DRILL-2024-12-002',
        createdAt: '2024-12-22T14:15:00Z',
        status: 'running',
        faultCount: 2,
        faults: [
          {
            type: 'Memory Stress',
            description: 'Trigger OOM scenarios',
            status: 'success',
          },
          {
            type: 'Disk I/O Stress',
            description: 'Simulate disk I/O pressure',
            status: 'failed',
          },
        ],
      },
      {
        id: 'drill-003',
        taskNumber: 3,
        taskId: 'DRILL-2024-12-003',
        createdAt: '2024-12-24T09:00:00Z',
        status: 'failed',
        faultCount: 1,
        faults: [
          {
            type: 'Exception Injection',
            description: 'Inject NullPointerException to test error handling',
            status: 'failed',
          },
        ],
      },
    ];

    setDrillHistory(mockHistory);
  };

  /**
   * 刷新服务信息
   */
  const handleRefreshServiceInfo = async () => {
    setIsRefreshing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // 模拟API延迟
      handleLoadServiceInfo();
    } finally {
      setIsRefreshing(false);
    }
  };

  /**
   * 创建Wiki文档
   */
  const handleCreateWiki = async () => {
    if (!wikiRepoInput.trim() || !serviceInfo) return;

    setIsCreatingWiki(true);

    // 模拟API调用
    setTimeout(() => {
      const generatedWikiUrl = `https://wiki.company.com/services/${serviceInfo.name}`;

      setServiceInfo({
        ...serviceInfo,
        wikiUrl: generatedWikiUrl,
      });

      setWikiRepoInput('');
      setIsCreatingWiki(false);
    }, 1500);
  };

  /**
   * 执行代码分析
   */
  const handleAnalyzeCode = () => {
    setIsAnalyzing(true);

    // 模拟分析过程
    setTimeout(() => {
      const mockFaults: FaultType[] = [
        {
          id: '1',
          type: 'Pod Failure',
          description:
            'Simulate Pod crash to test service auto-recovery and health check mechanisms',
          selected: false,
        },
        {
          id: '2',
          type: 'Network Delay',
          description:
            'Inject network delay (100-500ms) to verify timeout handling and retry mechanisms',
          selected: false,
        },
        {
          id: '3',
          type: 'CPU Stress',
          description:
            'Simulate high CPU load (80-95%) to test resource limits and performance degradation strategies',
          selected: false,
        },
        {
          id: '4',
          type: 'Memory Stress',
          description:
            'Simulate memory pressure, trigger OOM scenarios, verify memory management and error recovery',
          selected: false,
        },
        {
          id: '5',
          type: 'Disk I/O Stress',
          description:
            'Simulate disk I/O pressure to test persistence operations and fallback solutions',
          selected: false,
        },
      ];

      setFaultTypes((prev) => [...prev, ...mockFaults]);
      setIsAnalyzing(false);
    }, 2000);
  };

  /**
   * 切换故障类型选择状态
   */
  const handleToggleFault = (id: string) => {
    setFaultTypes((prev) =>
      prev.map((fault) =>
        fault.id === id ? { ...fault, selected: !fault.selected } : fault
      )
    );
  };
  /**
   * 切换展开所有故障
   */
  const handleToggleExpandAll = () => {
    setExpandAllFaults((prev) => !prev);
  };
  /**
   * 添加自定义故障类型
   */
  const handleAddCustomFault = () => {
    if (!customFaultInput.trim()) return;

    const newFault: FaultType = {
      id: `custom-${Date.now()}`,
      type: customFaultName.trim() || 'Custom Fault',
      description: customFaultInput,
      selected: true,
    };

    setFaultTypes((prev) => [...prev, newFault]);
    setCustomFaultInput('');
    setCustomFaultName('');
    setDrawerVisible(false);
  };

  /**
   * 生成钻取任务
   */
  const handleGenerateDrill = () => {
    setStep('confirm');
  };

  /**
   * 确认并创建钻取任务
   */
  const handleConfirmDrill = () => {
    const selectedFaults = faultTypes.filter((f) => f.selected);
    
    const newDrill: DrillTask = {
      id: `drill-${Date.now()}`,
      taskNumber: drillHistory.length + 1,
      taskId: `DRILL-${new Date()
        .toISOString()
        .split('T')[0]
        .replace(/-/g, '')}-${String(drillHistory.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      status: 'running',
      faultCount: selectedFaults.length,
      creationLabel: creationLabel || undefined,
      faults: selectedFaults.map((fault) => ({
        type: fault.type,
        description: fault.description,
      })),
    };

    // 添加到历史记录
    setDrillHistory((prev) => [...prev, newDrill]);

    // 重置故障相关状态，保留服务信息和历史
    setStep('select');
    setFaultTypes([]);
    setCustomFaultInput('');
    setDrawerVisible(false);
    setExpandAllFaults(false);
    setCreationLabel('');
  };

  /**
   * 处理任务点击
   */
  const handleTaskClick = (task: DrillTask) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  // ============= 计算属性 =============
  const selectedFaults = faultTypes.filter((f) => f.selected);

  // ============= 渲染 =============
  return (
    <div className={styles.aiHelperContainer}>
      {/* 页面头部 */}
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>
          AI Helper - Intelligent Fault Injection Assistant
        </h2>
        <p className={styles.pageDescription}>
          Smart chaos engineering experiment recommendations based on service code
          analysis
        </p>
      </div>

      {/* 步骤1：服务选择 */}
      <Card free className={styles.cardSection} contentHeight="auto">
        <div className={styles.cardContent}>
          <ServiceSelector
            serviceInput={serviceInput}
            onServiceInputChange={setServiceInput}
            onLoadServiceInfo={handleLoadServiceInfo}
            services={services}
          />

          {/* 服务详情 */}
          {serviceInfo && (
            <ServiceDetails
              serviceInfo={serviceInfo}
              wikiRepoInput={wikiRepoInput}
              isCreatingWiki={isCreatingWiki}
              isAnalyzing={isAnalyzing}
              isRefreshing={isRefreshing}
              onWikiRepoInputChange={setWikiRepoInput}
              onCreateWiki={handleCreateWiki}
              onRefreshServiceInfo={handleRefreshServiceInfo}
              onAnalyzeCode={handleAnalyzeCode}
            />
          )}

          {/* 创建历史 */}
          {serviceInfo && (
            <DrillHistory
              drillHistory={drillHistory}
              expandHistory={expandHistory}
              onToggleExpand={() => setExpandHistory(!expandHistory)}
              onTaskClick={handleTaskClick}
            />
          )}
        </div>
      </Card>

      {/* 步骤2：计划故障列表 */}
      {serviceInfo && step !== 'confirm' && (
        <FaultList
          faultTypes={faultTypes}
          expandAllFaults={expandAllFaults}
          creationLabel={creationLabel}
          showManualAdd={drawerVisible}
          onToggleFault={handleToggleFault}
          onToggleExpandAll={handleToggleExpandAll}
          onCreationLabelChange={setCreationLabel}
          onToggleManualAdd={setDrawerVisible}
        />
      )}

      {/* 自定义故障抽屉 */}
      <CustomFaultDrawer
        visible={drawerVisible && step !== 'confirm'}
        customFaultInput={customFaultInput}
        customFaultName={customFaultName}
        faultTemplates={faultTemplates}
        onClose={() => setDrawerVisible(false)}
        onCustomFaultInputChange={setCustomFaultInput}
        onCustomFaultNameChange={setCustomFaultName}
        onAddCustomFault={handleAddCustomFault}
        onTemplateSelect={setCustomFaultInput}
      />

      {/* 生成钻取按钮 */}
      {serviceInfo && step !== 'confirm' && selectedFaults.length > 0 && (
        <div className={styles.flexEnd}>
          <Button type="primary" size="large" onClick={handleGenerateDrill}>
            Generate Drill Task
            <span className={styles.buttonBadge}>{selectedFaults.length}</span>
          </Button>
        </div>
      )}

      {/* 步骤3：确认页面 */}
      {step === 'confirm' && serviceInfo && (
        <ConfirmationView
          serviceInfo={serviceInfo}
          selectedFaults={selectedFaults}
          onReturn={() => setStep('select')}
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
