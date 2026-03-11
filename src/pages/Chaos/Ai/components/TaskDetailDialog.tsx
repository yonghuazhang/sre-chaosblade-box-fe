/**
 * 任务详情弹窗组件
 * 显示钻取任务的详细信息
 */
import React from "react";
import { Button, Dialog, Tag } from "@alicloud/console-components";
import { CheckCircle2, XCircle } from "lucide-react";
import styles from "../index.css";
import type { DrillTask } from "./types";
import { useQueryBatchExperimentsTask } from "../service";

interface TaskDetailDialogProps {
  visible: boolean;
  task: DrillTask | null;
  onClose: () => void;
}

const TaskDetailDialog: React.FC<TaskDetailDialogProps> = ({
  visible,
  task,
  onClose,
}) => {
    const {
      run: queryBatchExperimentsTask,
      data: batchExperimentsTaskData,
      refresh: refreshBatchExperimentsTask,
      loading: isLoadingBatchExperimentsTask,
      cancel
    } = useQueryBatchExperimentsTask(6000);

console.log('TaskDetailDialog task:', batchExperimentsTaskData);

  React.useEffect(() => {
    if (visible && task) {
      queryBatchExperimentsTask({
        namespace: task.namespace,
        taskId: task.taskId,
        app_name: task.app_name,
      });
    }
  }, [visible, task]);

  React.useEffect(() => {
    // 任务完成后停止轮询
    if (batchExperimentsTaskData?.tasks?.[0]?.executionResults?.some((f) => f.status === "pending" || f.status === "running")) {
      // 继续轮询
    } else {
      // 停止轮询
      cancel();
    }

  }, [batchExperimentsTaskData?.tasks?.[0]?.executionResults]);

  const handleClose = () => {
    cancel();
    onClose();
  }


  if (!batchExperimentsTaskData?.tasks?.[0]) return null;

  return (
    <Dialog
      visible={visible}
      onClose={handleClose}
      onCancel={handleClose}
      title={`Drill Task Details - #${batchExperimentsTaskData?.tasks?.[0]?.taskNumber}`}
      footer={
        <Button type="primary" onClick={handleClose}>
          Close
        </Button>
      }
      className={styles.dialogWide}
    >
      <div className={styles.dialogContent}>
        <div className={styles.dialogDetailBox}>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Task Name
            </div>
            <p className={styles.dialogDetailValue}>{batchExperimentsTaskData?.tasks?.[0]?.taskName}</p>
          </div>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Task ID
            </div>
            <p className={styles.dialogDetailValue}>{batchExperimentsTaskData?.tasks?.[0]?.taskId}</p>
          </div>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Status
            </div>
            <p className={styles.dialogDetailStatus}>
              <Tag
                size="small"
                color={
                  batchExperimentsTaskData?.tasks?.[0]?.status.includes("completed")
                    ? "green"
                    : batchExperimentsTaskData?.tasks?.[0]?.status.includes("running")
                      ? "blue"
                      : "red"
                }
              >
                {batchExperimentsTaskData?.tasks?.[0]?.status}
              </Tag>
            </p>
          </div>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Created At
            </div>
            <p className={styles.dialogDetailText}>
              {new Date(batchExperimentsTaskData?.tasks?.[0]?.createdAt).toLocaleString()}
            </p>
          </div>
          {batchExperimentsTaskData?.tasks?.[0]?.creationLabel && (
            <div className={styles.dialogDetailGridSpan2}>
              <div className={`${styles.textSmall} ${styles.colorGray}`}>
                Creation Label
              </div>
              <p className={styles.dialogDetailStatus}>
                <Tag type="normal">{batchExperimentsTaskData?.tasks?.[0]?.creationLabel}</Tag>
              </p>
            </div>
          )}
          <div
            // className={
            //   task?.creationLabel
            //     ? styles.dialogDetailGridAuto
            //     : styles.dialogDetailGridSpan2
            // }
          >
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Fault Count
            </div>
            <div className={styles.dialogFaultCount}>
              <p className={styles.m0}>
                {batchExperimentsTaskData?.tasks?.[0]?.totalCount} fault{batchExperimentsTaskData?.tasks?.[0]?.totalCount > 1 ? "s" : ""}
              </p>
              {batchExperimentsTaskData?.tasks?.[0]?.executionResults?.length > 0 && (
                <span
                  className={`${styles.dialogFaultStatus} ${styles.textSmall} ${styles.colorGray}`}
                >
                  (
                  <span className={styles.colorSuccess}>
                    {
                      batchExperimentsTaskData?.tasks?.[0]?.executionResults?.filter(
                        (f) => f.status === "success",
                      ).length
                    }
                  </span>
                  {"/"}
                  <span className={styles.colorError}>
                    {
                      
                      batchExperimentsTaskData?.tasks?.[0]?.executionResults?.filter((f) => f.status === "failed")
                        .length
                    }
                  </span>
                  )
                </span>
              )}
            </div>
          </div>

          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Drill Management
            </div>
            <a className={styles.dialogDetailText} style={{color:"#1677ff"}} href={`/chaos/workspace/owner?ns=${task?.namespace}&tag=${task?.app_name}`} target="_blank" rel="noopener noreferrer">
              {task?.app_name || "N/A"}
            </a>
          </div>
        </div>

        <div className={`${styles.divider} ${styles.mb24} ${styles.mt24}`} />

        <div>
          <h3 className={styles.sectionTitle}>Create Drill Tasks</h3>
          <div className={styles.dialogFaultList}>
            {batchExperimentsTaskData?.tasks?.[0]?.executionResults?.map((fault, index) => (
              <div
                key={`${fault?.name}-${index}`}
                className={styles.dialogFaultItem}
              >
                <div className={styles.dialogFaultItemContent}>
                  <div className={styles.dialogFaultNumber}>{index + 1}</div>
                  <div className={styles.flex1}>
                    <div className={styles.dialogFaultItemHeader}>
                      <span className={styles.fontBold}>{fault?.name}</span>
                      {fault?.name.includes("Custom") && (
                        <Tag size="small" type="normal">
                          Custom
                        </Tag>
                      )}
                      {fault?.status && (
                        fault?.status === "success" ? (
                          <CheckCircle2
                            style={{
                              width: "16px",
                              height: "16px",
                              color: "#52c41a",
                            }}
                          />
                        ) : fault?.status === "pending" ? (
                          <CheckCircle2
                            style={{
                              width: "16px",
                              height: "16px",
                              color: "#1677ff",
                            }}
                          />
                        ) : (
                          <XCircle
                            style={{
                              width: "16px",
                              height: "16px",
                              color: "#ff4d4f",
                            }}
                          />
                        )
                      )}
                    </div>
                    <p className={styles.dialogFaultDescription}>
                      {fault?.description || fault?.message}
                    </p>
                    {fault?.experimentId && fault?.status === "success" && (
                      <p className={styles.textSmall} style={{ color: '#888', margin: 0 }}>
                        experimentId: {fault.experimentId}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default TaskDetailDialog;
