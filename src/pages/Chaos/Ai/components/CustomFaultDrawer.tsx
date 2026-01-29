/**
 * 自定义故障抽屉组件
 * 使用抽屉展示自定义故障表单，提供更好的用户体验
 */
import React from "react";
import { Button, Drawer, Input, Select } from "@alicloud/console-components";
import { Plus } from "lucide-react";
import styles from "../index.css";
import type { FaultTemplate } from "./types";

const { TextArea } = Input;

interface CustomFaultDrawerProps {
  visible: boolean;
  customFaultInput: string;
  customFaultName: string;
  faultTemplates: FaultTemplate[];
  onClose: () => void;
  onCustomFaultInputChange: (value: string) => void;
  onCustomFaultNameChange: (value: string) => void;
  onAddCustomFault: () => void;
  onTemplateSelect: (template: string) => void;
}

const CustomFaultDrawer: React.FC<CustomFaultDrawerProps> = ({
  visible,
  customFaultInput,
  customFaultName,
  faultTemplates,
  onClose,
  onCustomFaultInputChange,
  onCustomFaultNameChange,
  onAddCustomFault,
  onTemplateSelect,
}) => {
  const handleAddFault = () => {
    onAddCustomFault();
    onClose()
    // 添加成功后由父组件处理清空输入和关闭drawer
  };

  // 检查是否包含模板字符 { }
  const hasTemplateChars = (text: string) => {
    return /\{.*\}/.test(text);
  };

  const isTemplateIncomplete = hasTemplateChars(customFaultInput);

  

  return (
    <Drawer
      title="Add Custom Fault Type"
      visible={visible}
      onClose={onClose}
      width={480}
      bodyStyle={{
        height: "calc(100% - var(--drawer-has-footer-margin-bottom, 67px))",
      }}
    >
      <div className={styles.drawerContent}>
        <div className={styles.drawerSection}>
          <p className={styles.drawerDescription}>
            Select recommended template or manually enter specific fault
            scenario description
          </p>
        </div>

        <div className={styles.drawerSection}>
          <div className={`${styles.fieldLabel} ${styles.mb8}`}>
            Recommended Templates
          </div>
          <Select
            placeholder="Select a template to quick fill"
            dataSource={faultTemplates.map((t) => ({
              label: t.templateName,
              value: t.templateDefinition,
            }))}
            onChange={(value) => onTemplateSelect(value as string)}
            style={{ width: "100%" }}
          />
          <p
            className={`${styles.textSmall} ${styles.colorGray} ${styles.mt8}`}
          >
            Select a template to automatically fill in the fault description
            below
          </p>
        </div>

        <div className={`${styles.divider} ${styles.my16}`} />

        <div className={styles.drawerSection}>
          <div className={`${styles.fieldLabel} ${styles.mb8}`}>
            Fault Type Name
          </div>
          <Input
            placeholder="E.g., Database Connection Timeout, Pod Crash Test..."
            value={customFaultName}
            onChange={onCustomFaultNameChange}
            style={{ width: "100%" }}
          />
          <p
            className={`${styles.textSmall} ${styles.colorGray} ${styles.mt8}`}
          >
            Enter a descriptive name for this fault type (optional, defaults to
            "Custom Fault")
          </p>
        </div>

        <div className={styles.drawerSection}>
          <div className={`${styles.fieldLabel} ${styles.mb8}`}>
            Fault Description
          </div>
          <TextArea
            placeholder="E.g., Simulate database connection timeout for 30 seconds, affecting 50% of requests..."
            value={customFaultInput}
            onChange={onCustomFaultInputChange}
            rows={6}
            style={{ width: "100%" }}
            state={isTemplateIncomplete ? "error" : undefined}
          />
          {isTemplateIncomplete ? (
            <p
              className={`${styles.textSmall} ${styles.mt8}`}
              style={{ color: '#ff4d4f' }}
            >
              Error: Please replace all template placeholders (e.g., {"{"}service_name{"}"}, {"{"}percentage{"}"}) with actual values
            </p>
          ) : (
            <p
              className={`${styles.textSmall} ${styles.colorGray} ${styles.mt8}`}
            >
              Tip: Placeholders in templates (like {"{"} service_name {"}"}, {"{"}
              percentage {"}"}) can be edited directly
            </p>
          )}
        </div>

        <div className={styles.drawerFooter}>
          <Button onClick={onClose} className={styles.mr8}>
            Cancel
          </Button>
          <Button
            type="primary"
            onClick={handleAddFault}
            disabled={!customFaultInput.trim() || !customFaultName.trim() || isTemplateIncomplete}
          >
            <span className={styles.iconText}>
              <Plus style={{ width: "16px", height: "16px" }} />
              Add to Fault List
            </span>
          </Button>
        </div>
      </div>
    </Drawer>
  );
};

export default CustomFaultDrawer;
