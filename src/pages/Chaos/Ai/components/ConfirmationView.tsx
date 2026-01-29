/**
 * 步骤3：确认视图组件
 * 在创建钻取任务前显示确认信息
 */
import React from 'react';
import { Button, Card, Tag, Dialog, Input } from '@alicloud/console-components';
import { CheckCircle2 } from 'lucide-react';
import styles from '../index.css';
import type { ServiceInfo, FaultType } from './types';

interface ConfirmationViewProps {
  serviceInfo: ServiceInfo;
  selectedFaults: FaultType[];
  onReturn: () => void;
  onConfirm: (taskName: string) => void;
}

const ConfirmationView: React.FC<ConfirmationViewProps> = ({
  serviceInfo,
  selectedFaults,
  onReturn,
  onConfirm,
}) => {
  const [showDialog, setShowDialog] = React.useState(false);
  const [taskName, setTaskName] = React.useState('');

  const handleConfirm = () => {
    if (taskName.trim()) {
      onConfirm(taskName.trim());
      setShowDialog(false);
      setTaskName('');
    }
  };

  console.log("Rendering ConfirmationView with serviceInfo:", serviceInfo, "and selectedFaults:", selectedFaults); // Debug log

  return (
    <Card free contentHeight="auto">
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
              <span>{serviceInfo.app_name}</span>
            </div>
            <div className={`${styles.serviceDetailRow} ${styles.mb8}`}>
              <span className={styles.colorGray}>Namespace:</span>
              <Tag size="small" type="normal">
                {serviceInfo.namespace}
              </Tag>
            </div>
            <div className={styles.serviceDetailRow}>
              <span className={styles.colorGray}>Owner:</span>
              <span className={styles.textMedium}>{serviceInfo.owner}</span>
            </div>
          </div>
        </div>

        <div className={`${styles.divider} ${styles.mb24} ${styles.mt24}`} />

        <div className={styles.formField}>
          <h3 className={styles.sectionTitleSmall}>
            Fault Injection Tasks
            <span
              className={`${styles.textSmall} ${styles.colorGray} ${styles.ml8}`}
            >
              (Total: {selectedFaults.length})
            </span>
          </h3>
          <div className={styles.faultListColumn}>
            {selectedFaults.map((fault, index) => (
              <div key={fault.id} className={styles.faultConfirmItem}>
                <div className={styles.faultConfirmContent}>
                  <div className={styles.faultConfirmNumber}>{index + 1}</div>
                  <div className={styles.faultConfirmInfo}>
                    <div className={styles.faultConfirmHeader}>
                      <span className={styles.faultConfirmType}>
                        {fault.name}
                      </span>
                      {fault.id.startsWith('custom') && (
                        <Tag size="small" type="normal">
                          Custom
                        </Tag>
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
          <Button onClick={onReturn} className={styles.flex1}>
            Return to Modify
          </Button>
          <Button type="primary" onClick={() => setShowDialog(true)} className={styles.flex1}>
            <span className={styles.iconText}>
              <CheckCircle2 style={{ width: '16px', height: '16px' }} />
              Confirm and Create Drill
            </span>
          </Button>
        </div>

        <Dialog
          visible={showDialog}
          onClose={() => setShowDialog(false)}
          onCancel={() => setShowDialog(false)}
          title="Create Drill Task"
          style={{ width: 480 }}
          footer={
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <Button onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
              <Button 
                type="primary" 
                onClick={handleConfirm}
                disabled={!taskName.trim()}
              >
                <span className={styles.iconText}>
                  <CheckCircle2 style={{ width: '16px', height: '16px' }} />
                  Create Task
                </span>
              </Button>
            </div>
          }
        >
          <div style={{ padding: '20px 4px' }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ 
                marginBottom: 8, 
                fontWeight: 600, 
                fontSize: 14,
                color: '#333'
              }}>
                Task Name
              </div>
              <div style={{ 
                marginBottom: 12, 
                fontSize: 12,
                color: '#666',
                lineHeight: '1.5'
              }}>
                Enter a descriptive name for this chaos engineering drill task
              </div>
            </div>
            <Input
              placeholder="e.g., Production-Network-Resilience-Test"
              value={taskName}
              onChange={setTaskName}
              onPressEnter={handleConfirm}
              style={{ 
                width: '100%',
                height: 40
              }}
            />
          </div>
        </Dialog>
      </div>
    </Card>
  );
};

export default ConfirmationView;
