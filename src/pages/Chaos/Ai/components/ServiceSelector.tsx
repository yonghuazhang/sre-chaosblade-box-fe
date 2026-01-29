/**
 * 步骤1：服务选择组件
 * 负责服务的选择和基本信息的加载
 */
import React, { useEffect } from "react";
import { Button, Select, Card } from "@alicloud/console-components";
import { Search } from "lucide-react";
import { useDebounceFn } from "ahooks";
import styles from "../index.css";
// 导入钩子
import { useGetApplications } from "../service";
import { useSelector } from "utils/libs/sre-utils-dva/hooks";
import { getActiveNamespace } from 'utils/libs/sre-utils';

interface ServiceSelectorProps {
  onLoadServiceInfo: () => void;
}

const ServiceSelector: React.FC<ServiceSelectorProps> = ({
  onLoadServiceInfo,
}) => {
  const chaosContext = useSelector(({ loginUser }) => loginUser);
  const namespace = getActiveNamespace();

  const [serviceInput , setServiceInput] = React.useState<string>("");

  const { run: fetchApplications, data } = useGetApplications();
  useEffect(() => {
    fetchApplications({ namespace, key: "", userId: chaosContext.userId });
  }, []);

  const { run: debouncedInput } = useDebounceFn(
    (value: string) => {
      fetchApplications({ namespace, key: value, userId: chaosContext.userId });
    },
    { wait: 500 }
  );

  const servicesR = data?.data?.map((app) => ({
    label: app.app_name,
    // value: app.app_id,
    value: app.app_name,
  }));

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
              onInput={(e)=>{
                debouncedInput(e.target.value);
              }}
              onChange={setServiceInput}
              // dataSource={services}
              dataSource={servicesR}
              hasClear
            />
            <Button
              type="primary"
              onClick={() => onLoadServiceInfo(serviceInput)}
              disabled={!serviceInput}
            >
              <span className={styles.iconText}>
                <Search style={{ width: "16px", height: "16px" }} />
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
