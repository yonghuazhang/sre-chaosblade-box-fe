/**
 * 自定义故障表单组件
 * 允许用户手动添加自定义故障类型
 */
import React from 'react';
import { Button, Card, Switch, Balloon, Input } from '@alicloud/console-components';
import { Plus, FileText } from 'lucide-react';
import styles from '../index.css';
import type { FaultTemplate } from './types';

const { TextArea } = Input;

interface CustomFaultFormProps {
  customFaultInput: string;
  expandAllFaults: boolean;
  faultTemplates: FaultTemplate[];
  onCustomFaultInputChange: (value: string) => void;
  onToggleExpandAll: (checked: boolean) => void;
  onAddCustomFault: () => void;
  onTemplateSelect: (template: string) => void;
}

const CustomFaultForm: React.FC<CustomFaultFormProps> = ({
  customFaultInput,
  expandAllFaults,
  faultTemplates,
  onCustomFaultInputChange,
  onToggleExpandAll,
  onAddCustomFault,
  onTemplateSelect,
}) => {
  return (
    <Card free className={styles.cardSection} contentHeight="auto">
      <div className={styles.cardContent}>
        <div className={styles.stepHeader}>
          <div className={styles.stepBadge}>
            <Plus style={{ width: '20px', height: '20px' }} />
          </div>
          <div className={styles.stepInfo}>
            <div className={styles.stepTitle}>Add Custom Fault Type</div>
            <div className={styles.stepSubtitle}>
              Select recommended template or manually enter specific fault
              scenario description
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
                    onChange={onToggleExpandAll}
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
                    onClick={() => onTemplateSelect(template.templateDefinition)}
                    className={styles.templateButton}
                  >
                    <div className={styles.templateButtonHeader}>
                      <FileText style={{ width: '16px', height: '16px' }} />
                      <span className={styles.templateButtonTitle}>
                        {template.templateName}
                      </span>
                    </div>
                    <p className={styles.templateButtonDescription}>
                      {template.templateDefinition}
                    </p>
                  </Button>
                </div>
              ))}
          </div>
          {!expandAllFaults && faultTemplates.length > 6 && (
            <p className={styles.templateFooter}>
              {faultTemplates.length - 6} more template
              {faultTemplates.length - 6 > 1 ? 's' : ''} available - enable
              "Expand All" to view
            </p>
          )}
        </div>

        <div className={styles.divider} />

        <div>
          <div className={`${styles.fieldLabel} ${styles.mb8}`}>
            Fault Description
          </div>
          <TextArea
            placeholder="E.g., Simulate database connection timeout for 30 seconds, affecting 50% of requests..."
            value={customFaultInput}
            onChange={onCustomFaultInputChange}
            rows={4}
          />
          <p
            className={`${styles.textSmall} ${styles.colorGray} ${styles.mt8}`}
          >
            Tip: Placeholders in templates (like {'{'} service_name {'}'}, {'{'}
            percentage {'}'}) can be edited directly
          </p>
        </div>
        <Button
          onClick={onAddCustomFault}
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
  );
};

export default CustomFaultForm;
