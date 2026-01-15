/**
 * 任务详情弹窗组件
 * 显示钻取任务的详细信息
 */
import React from 'react';
import { Button, Dialog, Tag } from '@alicloud/console-components';
import { CheckCircle2, XCircle } from 'lucide-react';
import styles from '../index.css';
import type { DrillTask } from './types';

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
  if (!task) return null;

  return (
    <Dialog
      visible={visible}
      onClose={onClose}
      onCancel={onClose}
      title="Create Task Details"
      footer={
        <Button type="primary" onClick={onClose}>
          Close
        </Button>
      }
      className={styles.dialogWide}
    >
      <div className={styles.dialogContent}>
        <div className={styles.dialogDetailBox}>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Task Number
            </div>
            <p className={styles.dialogDetailValue}>#{task.taskNumber}</p>
          </div>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Task ID
            </div>
            <p className={styles.dialogDetailValue}>{task.taskId}</p>
          </div>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Status
            </div>
            <p className={styles.dialogDetailStatus}>
              <Tag
                color={
                  task.status === 'completed'
                    ? 'green'
                    : task.status === 'running'
                    ? 'blue'
                    : 'red'
                }
              >
                {task.status}
              </Tag>
            </p>
          </div>
          <div>
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Created At
            </div>
            <p className={styles.dialogDetailText}>
              {new Date(task.createdAt).toLocaleString()}
            </p>
          </div>
          {task.creationLabel && (
            <div className={styles.dialogDetailGridSpan2}>
              <div className={`${styles.textSmall} ${styles.colorGray}`}>
                Creation Label
              </div>
              <p className={styles.dialogDetailStatus}>
                <Tag type="normal">{task.creationLabel}</Tag>
              </p>
            </div>
          )}
          <div
            className={
              task.creationLabel
                ? styles.dialogDetailGridAuto
                : styles.dialogDetailGridSpan2
            }
          >
            <div className={`${styles.textSmall} ${styles.colorGray}`}>
              Fault Count
            </div>
            <div className={styles.dialogFaultCount}>
              <p className={styles.m0}>
                {task.faultCount} fault{task.faultCount > 1 ? 's' : ''}
              </p>
              {task.faults.length > 0 && (
                <span
                  className={`${styles.dialogFaultStatus} ${styles.textSmall} ${styles.colorGray}`}
                >
                  (
                  <span className={styles.colorSuccess}>
                    {task.faults.filter((f) => f.status === 'success').length}
                  </span>
                  {'/'}
                  <span className={styles.colorError}>
                    {task.faults.filter((f) => f.status === 'failed').length}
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
            {task.faults.map((fault, index) => (
              <div
                key={`${fault.type}-${index}`}
                className={styles.dialogFaultItem}
              >
                <div className={styles.dialogFaultItemContent}>
                  <div className={styles.dialogFaultNumber}>{index + 1}</div>
                  <div className={styles.flex1}>
                    <div className={styles.dialogFaultItemHeader}>
                      <span className={styles.fontBold}>{fault.type}</span>
                      {fault.type.includes('Custom') && (
                        <Tag size="small" type="normal">
                          Custom
                        </Tag>
                      )}
                      {fault.status &&
                        (fault.status === 'success' ? (
                          <CheckCircle2
                            style={{
                              width: '16px',
                              height: '16px',
                              color: '#52c41a',
                            }}
                          />
                        ) : (
                          <XCircle
                            style={{
                              width: '16px',
                              height: '16px',
                              color: '#ff4d4f',
                            }}
                          />
                        ))}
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
    </Dialog>
  );
};

export default TaskDetailDialog;
