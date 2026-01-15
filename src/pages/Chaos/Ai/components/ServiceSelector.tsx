/**
 * 步骤1：服务选择组件
 * 负责服务的选择和基本信息的加载
 */
import React from 'react';
import { Button, Select, Card } from '@alicloud/console-components';
import { Search } from 'lucide-react';
import styles from '../index.css';

interface ServiceSelectorProps {
  serviceInput: string;
  onServiceInputChange: (value: string) => void;
  onLoadServiceInfo: () => void;
  services: Array<{ label: string; value: string }>;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({
  serviceInput,
  onServiceInputChange,
  onLoadServiceInfo,
  services,
}) => {
  return (
    <Card free className={styles.cardSection} contentHeight="auto">
      <div className={styles.cardContent}>
        <div className={styles.stepHeader}>
          <div className={styles.stepBadge}>1</div>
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
              onChange={onServiceInputChange}
              dataSource={services}
              hasClear
            />
            <Button
              type="primary"
              onClick={onLoadServiceInfo}
              disabled={!serviceInput}
            >
              <span className={styles.iconText}>
                <Search style={{ width: '16px', height: '16px' }} />
                Query
              </span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ServiceSelector;
