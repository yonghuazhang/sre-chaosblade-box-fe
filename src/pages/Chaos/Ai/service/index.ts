import request from "utils/request/request";
import { getRequirePrefix } from "utils/util";
import { useRequest } from "ahooks";

const prefix = getRequirePrefix();

//? POST:/mcp/GetApplications  ==> Service:getApplications
interface ApplicationParams {
  namespace: string;
  key: string;
  userId: string;
}
export async function getApplications(data: ApplicationParams) {
  try {
    return await request(`${prefix}/mcp/GetApplications`, {
      method: "post",
      data,
    }).then((res) => {
      return res?.Data;
    });
  } catch (e) {
    console.error(e);
  }
}
export function useGetApplications() {
  return useRequest((params: ApplicationParams) => getApplications(params), {
    manual: true,
  });
}

//? POST:/mcp/GetApplicationDetail
interface ApplicationDetailParams {
  namespace: any;
  app_name: any;
  userId: any;
  lang: any;
}
export async function getApplicationDetail(data: ApplicationDetailParams) {
  // return {
  //   appId: "15",
  //   appName: "sre-chaosblade-demo",
  //   namespace: "default",
  //   appGroups: ["chaosblade"],
  //   appType: 1,
  //   experimentTaskCount: 0,
  //   codeRepo: Math.random() > 0.5,
  //   wikiUrl: Math.random() > 0.5,
  //   machineCount: 2,
  //   kubNamespaces: ["chaosblade_k8s"],
  //   owner: "SRE",
  //   repoName: "sre-chaosblade-demo",
  //   repoUrl: "https://github.gopayinc.com.cn/SRE/sre-chaosblade-demo",
  //   // wikiUrl:
  //   //   "https://sre-platform.gopayinc.com.cn/app/deep-insights/SRE/sre-chaosblade-demo",
  //   updatedTime: 1766546569,
  //   updatedUser: "xdou",
  //   status: 2,
  //   jobId: "8a431b6e-4a0d-4634-b960-756661c25f25",
  //   description: null,
  // };
  return await request(`${prefix}/mcp/GetApplicationDetail`, {
    method: "POST",
    data,
  }).then((res) => {
    return res;
  });
}
export function useGetApplicationDetail() {
  return useRequest(
    (params: ApplicationDetailParams) => getApplicationDetail(params),
    {
      manual: true,
    },
  );
}

//? POST:/mcp/SubmitCodeAnalysis
interface SubmitCodeAnalysisParams {
  repoName: string;
  userId: string;
  namespace: string;
  k8sNamespace: string;
  app_name: string | null;
  maxFaultModels: number;
  timeoutSeconds: number;
  isRerun: boolean;
}
export async function submitCodeAnalysis(data: SubmitCodeAnalysisParams) {
  // return {
  //   taskId: "task-715594a6332d5faa6baddda09bc4dec6",
  //   status: "new",
  //   repoName: "SRE/sre-chaosblade-demo",
  // };
  return await request(`${prefix}/mcp/SubmitCodeAnalysis`, {
    method: "POST",
    data,
  });
}
export function useSubmitCodeAnalysis() {
  return useRequest(
    (params: SubmitCodeAnalysisParams) => submitCodeAnalysis(params),
    {
      manual: true,
    },
  );
}

//? POST:/mcp/QueryCodeAnalysis
interface QueryCodeAnalysisParams {
  taskId: string;
  userId: string;
  namespace: string;
  app_name: string;
  repoName: string;
}
export async function queryCodeAnalysis(data: QueryCodeAnalysisParams) {
  // return {
  //   taskId: "task-715594a6332d5faa6baddda09bc4dec6",
  //   status: "completed",
  //   repoName: "SRE/sre-chaosblade-demo",
  //   analysisResult: [
  //     {
  //       action_code: "chaos.pod-network.delay",
  //       description:
  //         "Inject 500ms network latency to simulate network congestion",
  //       name: "sre-demo-network-latency",
  //       parameters: {
  //         offset: "50",
  //         "destination-port": "8080",
  //         namespace: "default",
  //         time: "500",
  //         interface: "eth0",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["network", "latency"],
  //     },
  //     {
  //       action_code: "chaos.pod-network.loss",
  //       description: "Introduce 5% packet loss to test retry mechanisms",
  //       name: "sre-demo-packet-loss",
  //       parameters: {
  //         "destination-port": "8080",
  //         namespace: "default",
  //         interface: "eth0",
  //         percent: "5",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["network", "packet-loss"],
  //     },
  //     {
  //       action_code: "chaos.pod-mem.load",
  //       description: "Fill 90% memory to trigger OOM warnings and GC pressure",
  //       name: "sre-demo-memory-pressure",
  //       parameters: {
  //         mode: "ram",
  //         "mem-percent": "90",
  //         namespace: "default",
  //         reserve: "256",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["resource", "memory"],
  //     },
  //     {
  //       action_code: "chaos.pod-cpu.fullload",
  //       description:
  //         "Burn 80% CPU across 2 cores to observe service degradation",
  //       name: "sre-demo-cpu-burn",
  //       parameters: {
  //         "cpu-percent": "80",
  //         namespace: "default",
  //         labels: "app=sre-chaosblade-demo",
  //         "cpu-count": "2",
  //       },
  //       tags: ["resource", "cpu"],
  //     },
  //     {
  //       action_code: "chaos.pod.delete",
  //       description: "Delete pod to test restart and recovery mechanisms",
  //       name: "sre-demo-pod-delete",
  //       parameters: {
  //         namespace: "default",
  //         count: "1",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["container", "availability"],
  //     },
  //     {
  //       action_code: "chaos.container-jvm.cpufullload",
  //       description:
  //         "Trigger JVM CPU spike to simulate compute-intensive operations",
  //       name: "sre-demo-jvm-cpu-spike",
  //       parameters: {
  //         namespace: "default",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //         "cpu-count": "2",
  //       },
  //       tags: ["jvm", "cpu"],
  //     },
  //     {
  //       action_code: "chaos.container-jvm.full-gc",
  //       description:
  //         "Force full GC every 3s to simulate memory pressure and STW pauses",
  //       name: "sre-demo-jvm-full-gc",
  //       parameters: {
  //         namespace: "default",
  //         interval: "3000",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["jvm", "gc"],
  //     },
  //     {
  //       action_code: "chaos.container-jvm.OutOfMemoryError",
  //       description: "Trigger heap OOM to test error handling and pod restart",
  //       name: "sre-demo-jvm-oom",
  //       parameters: {
  //         area: "HEAP",
  //         namespace: "default",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["jvm", "memory"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.delay",
  //       description: "Inject 2s delay on /sre/getResponse endpoint",
  //       name: "sre-demo-servlet-getResponse-delay",
  //       parameters: {
  //         method: "GET",
  //         namespace: "default",
  //         time: "2000",
  //         requestpath: "/sre/getResponse",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "latency"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.delay",
  //       description: "Inject 3s delay on /sre/query endpoint",
  //       name: "sre-demo-servlet-query-delay",
  //       parameters: {
  //         method: "GET",
  //         namespace: "default",
  //         time: "3000",
  //         requestpath: "/sre/query",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "latency"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.throwCustomException",
  //       description: "Throw RuntimeException on /sre/query/{type} paths",
  //       name: "sre-demo-servlet-query-type-exception",
  //       parameters: {
  //         exception: "java.lang.RuntimeException",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/query/*",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "exception"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.modifyCode",
  //       description: "Return HTTP 500 on /sre/hello endpoint",
  //       name: "sre-demo-servlet-hello-http500",
  //       parameters: {
  //         code: "500",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/hello",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "error-code"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.modifyCode",
  //       description: "Change HTTP 200 to 502 on /sre/getResponse",
  //       name: "sre-demo-servlet-getResponse-http502",
  //       parameters: {
  //         code: "502",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/getResponse",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "error-code"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.modifyCode",
  //       description: "Return HTTP 404 on /sre/testJersey endpoint",
  //       name: "sre-demo-servlet-testJersey-http404",
  //       parameters: {
  //         code: "404",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/testJersey",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "error-code"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.delay",
  //       description: "Inject 1s delay on /sre/testJersey endpoint",
  //       name: "sre-demo-servlet-testJersey-delay",
  //       parameters: {
  //         method: "GET",
  //         namespace: "default",
  //         time: "1000",
  //         requestpath: "/sre/testJersey",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "latency"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.delay",
  //       description: "Inject 30s delay on /sre/query to simulate timeout",
  //       name: "sre-demo-servlet-query-timeout",
  //       parameters: {
  //         method: "GET",
  //         namespace: "default",
  //         time: "30000",
  //         requestpath: "/sre/query",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "timeout"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.modifyCode",
  //       description: "Return HTTP 503 Service Unavailable on /sre/getResponse",
  //       name: "sre-demo-servlet-getResponse-http503",
  //       parameters: {
  //         code: "503",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/getResponse",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "error-code"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.modifyCode",
  //       description: "Return HTTP 429 Too Many Requests on /sre/testJersey",
  //       name: "sre-demo-servlet-testJersey-http429",
  //       parameters: {
  //         code: "429",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/testJersey",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "rate-limit"],
  //     },
  //     {
  //       action_code: "chaos.container-servlet.modifyCode",
  //       description: "Return HTTP 504 Gateway Timeout on /sre/getResponse",
  //       name: "sre-demo-servlet-getResponse-http504",
  //       parameters: {
  //         code: "504",
  //         method: "GET",
  //         namespace: "default",
  //         requestpath: "/sre/getResponse",
  //         "container-names": "sre-chaosblade-demo",
  //         labels: "app=sre-chaosblade-demo",
  //       },
  //       tags: ["servlet", "gateway-timeout"],
  //     },
  //   ],
  //   startTime: 1768461968000,
  //   endTime: 1768464816674,
  //   durationMs: 2848674,
  //   errorMessage: null,
  // };
  return await request(`${prefix}/mcp/QueryCodeAnalysis`, {
    method: "POST",
    data,
  });
}
export function useQueryCodeAnalysis(pollingInterval?: number) {
  return useRequest(
    (params: QueryCodeAnalysisParams) => queryCodeAnalysis(params),
    {
      manual: true,
      pollingInterval, // 传入轮询间隔，如 3000 表示每3秒轮询一次
      pollingWhenHidden: false, // 页面隐藏时停止轮询
      pollingErrorRetryCount: 3, // 轮询错误重试次数
    },
  );
}

//? POST:/mcp/ListFaultTemplates
interface ListFaultTemplatesParams {
  userId: string;
  namespace: string;
}
export async function listFaultTemplates(data: ListFaultTemplatesParams) {
  // return {
  //   count: 2,
  //   templates: [
  //     {
  //       description: "create jvm fgc drill ",
  //       faultType: "jvm",
  //       gmtCreate: 1768467829000,
  //       gmtModified: 1768467831000,
  //       id: 2,
  //       isDelete: 0,
  //       namespace: "default",
  //       templateDefinition:
  //         "build a fault drill that injects a fgc of jvm interval:{seconds}",
  //       templateName: "jvm_fgc",
  //     },
  //     {
  //       description: "create servlet latency drill task",
  //       faultType: "jvm",
  //       gmtCreate: 1768467806000,
  //       gmtModified: 1768467812000,
  //       id: 1,
  //       isDelete: 0,
  //       namespace: "default",
  //       templateDefinition:
  //         "build a fault drill that injects a {seconds} latency into the servlet endpoint {endpoint:/get} ",
  //       templateName: "servlet_latency",
  //     },
  //   ],
  // };
  return await request(`${prefix}/mcp/ListFaultTemplates`, {
    method: "POST",
    data,
  }).then((res) => {
    return res?.Data;
  });
}
export function useListFaultTemplates() {
  return useRequest(
    (params: ListFaultTemplatesParams) => listFaultTemplates(params),
    {
      manual: true,
    },
  );
}

//POST:/mcp/CreateExperiment
interface CreateExperimentParams {
  actionCode: string;
  appId: number;
  lang: string;
  namespace: string;
  serviceName: string;
  timeout: number;
  userRequirement: string;
}
export async function createExperiment(data: CreateExperimentParams) {
  return {
    experimentId: "2013808549979582466",
    message: "Experiment task created successfully",
    success: true,
  };
  return await request(`${prefix}/mcp/CreateExperiment`, {
    method: "POST",
    data,
  });
}
export function useCreateExperiment() {
  return useRequest(
    (params: CreateExperimentParams) => createExperiment(params),
    {
      manual: true,
    },
  );
}

//POST:/mcp/CreateBatchExperimentsTask
interface CreateBatchExperimentsTaskParams {
  namespace: string;
  app_name: string;
  k8sNamespace: string;
  appId: number | string;
  tags: string;
  totalCount: number;
  faultRecommendations: any[];
  manualRecommendations: any[];
}
export async function createBatchExperimentsTask(
  data: CreateBatchExperimentsTaskParams,
) {
  // return {
  //   createdTime: 1768903238000,
  //   message: "All recommendations already completed successfully",
  //   status: "completed",
  //   successCount: 2,
  //   taskId: "Task-20376937dff65cba",
  //   taskName: "Task-sre-chaosblade-demo-my-first-tag",
  //   totalCount: 2,
  // };
  return await request(`${prefix}/mcp/CreateBatchExperimentsTask`, {
    method: "POST",
    data,
  });
}
export function useCreateBatchExperimentsTask() {
  return useRequest(
    (params: CreateBatchExperimentsTaskParams) =>
      createBatchExperimentsTask(params),
    {
      manual: true,
    },
  );
}

//POST:/mcp/QueryBatchExperimentsTask
interface QueryBatchExperimentsTaskParams {
  appId?: number;
  namespace: string;
  app_name: string;
  taskId?:string;
}
export async function queryBatchExperimentsTask(
  data: QueryBatchExperimentsTaskParams,
) {
  // return {
  //   executionResults: [
  //     {
  //       experimentId: "2013805978401492994",
  //       message: "Experiment task created successfully",
  //       name: "sre-demo-jvm-full-gc",
  //       status: "success",
  //     },
  //     {
  //       experimentId: "2013807069402877953",
  //       message: "Experiment task created successfully",
  //       name: "sre-demo-network-partition",
  //       status: "success",
  //     },
  //   ],
  //   executionStatus: "all_success",
  //   successCount: 2,
  //   totalCount: 2,
  // };

  return await request(`${prefix}/mcp/QueryBatchExperimentsTask`, {
    method: "POST",
    data,
  });
}
export function useQueryBatchExperimentsTask(pollingInterval?: number) {
  return useRequest(
    (params: QueryBatchExperimentsTaskParams) =>
      queryBatchExperimentsTask(params),
    {
      manual: true,
      pollingInterval, // 传入轮询间隔，如 3000 表示每3秒轮询一次
      pollingWhenHidden: false, // 页面隐藏时停止轮询
      pollingErrorRetryCount: 3, // 轮询错误重试次数
    },
  );
}
