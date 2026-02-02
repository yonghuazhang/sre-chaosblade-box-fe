/**
 * 服务详情展示组件
 * 显示服务的详细信息，包括代码仓库、Wiki文档等
 */
import React from "react";
import { Button, Input, Tag } from "@alicloud/console-components";
import {
  CheckCircle2,
  RefreshCw,
  Code,
  ExternalLink,
  AlertCircle,
  Plus,
  Sparkles,
} from "lucide-react";
import styles from "../index.css";
import type { ServiceInfo } from "./types";
import { useSelector } from "utils/libs/sre-utils-dva/hooks";
import { getActiveNamespace } from "utils/libs/sre-utils";

interface ServiceDetailsProps {
  serviceInfo: ServiceInfo;
  isCreatingWiki: boolean;
  isAnalyzing: boolean;
  isRefreshing: boolean;
  onWikiRepoInputChange: (value: string) => void;
  onCreateWiki: () => void;
  onRefreshServiceInfo: () => void;
  onAnalyzeCode: () => void;
}

const ServiceDetails: React.FC<ServiceDetailsProps> = ({
  serviceInfo,
  isCreatingWiki,
  isAnalyzing,
  isRefreshing,
  onCreateWiki,
  onRefreshServiceInfo,
  onAnalyzeCode,
}) => {
  const chaosContext = useSelector(({ loginUser }) => loginUser);
  const namespace = getActiveNamespace();
  const [ isRun, setIsRun ] = React.useState(false);

  const [wikiRepoInput, setWikiRepoInput] = React.useState("");
  const onWikiRepoInputChange = (value: string) => {
    setWikiRepoInput(value);
  };

  return (
    <div className={styles.serviceDetails}>
      <div className={styles.serviceDetailsHeader}>
        <div className={styles.serviceDetailsTitle}>
          <CheckCircle2
            style={{ width: "20px", height: "20px", color: "#52c41a" }}
          />
          <h3 className={styles.serviceDetailsHeading}>Service Details</h3>
        </div>
        <Button
          text
          onClick={onRefreshServiceInfo}
          className={styles.h32}
          loading={isRefreshing}
          disabled={isRefreshing}
        >
          <span className={styles.iconText}>
            <RefreshCw
              style={{
                width: "16px",
                height: "16px",
                animation: isRefreshing ? "spin 1s linear infinite" : "none",
              }}
            />
          </span>
        </Button>
      </div>
      <div className={`${styles.divider} ${styles.mb12} ${styles.mt12}`} />
      <div className={styles.serviceDetailsGrid}>
        <div className={styles.detailItem}>
          <div className={styles.detailLabel}>Service Name</div>
          <div className={styles.detailValue}>
            {serviceInfo?.app_name ?? "-"}
          </div>
        </div>
        <div className={styles.detailItem}>
          <div className={styles.detailLabel}>Namespace</div>
          <div>
            <Tag type="normal" size="small">
              {serviceInfo.namespace}
            </Tag>
          </div>
        </div>
        <div className={styles.detailItem}>
          <div className={styles.detailLabel}>Owner</div>
          <div className={styles.detailValue}>{serviceInfo.owner}</div>
        </div>
        <div className={styles.detailItem}>
          <div className={styles.detailLabel}>k8sNamespace</div>
          <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
            {serviceInfo?.k8sNamespaces?.map((ns) => (
              <Tag type="normal" size="small" key={ns}>
                {ns}
              </Tag>
            )) ?? (
              <div className={styles.detailError}>
                <AlertCircle style={{ width: "16px", height: "16px" }} />
                <span>—</span>
              </div>
            )}
          </div>
        </div>
        <div className={styles.detailItem}>
          <div className={styles.detailLabel}>Code Repository</div>
          {serviceInfo.repoUrl ? (
            <a
              href={serviceInfo.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.detailLink}
            >
              <Code style={{ width: "12px", height: "12px" }} />
              GitHub
              <ExternalLink style={{ width: "12px", height: "12px" }} />
            </a>
          ) : (
            <div className={styles.detailError}>
              <AlertCircle style={{ width: "16px", height: "16px" }} />
              <span>Repository not found</span>
            </div>
          )}
        </div>
        <div className={`${styles.detailItem} ${styles.gridSpan2}`}>
          <div className={styles.detailLabel}>Wiki Documentation</div>
          {
            serviceInfo.wikiUrl && (
              <a
                href={serviceInfo.wikiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.detailLink}
              >
                {serviceInfo.wikiUrl}
                <ExternalLink style={{ width: "12px", height: "12px" }} />
              </a>
            )
            //  : (
            //   <div className={styles.wikiMissing}>
            //     <div className={styles.wikiMissingMessage}>
            //       <AlertCircle style={{ width: '16px', height: '16px' }} />
            //       <span>Wiki documentation not found</span>
            //     </div>
            //     <div className={styles.wikiCreateBox}>
            //       <p className={styles.wikiCreateText}>
            //         Create wiki documentation automatically by providing the
            //         repository URL
            //       </p>
            //       <div className={styles.inputGroup}>
            //         <Input
            //           placeholder="Enter repository URL (e.g., https://github.com/company/repo)"
            //           value={wikiRepoInput}
            //           onChange={onWikiRepoInputChange}
            //           className={styles.flexInput}
            //           size="small"
            //         />
            //         <Button
            //           type="primary"
            //           onClick={onCreateWiki}
            //           disabled={!wikiRepoInput.trim() || isCreatingWiki}
            //           size="small"
            //           loading={isCreatingWiki}
            //         >
            //           {isCreatingWiki ? (
            //             'Creating...'
            //           ) : (
            //             <span className={styles.iconText}>
            //               <Plus style={{ width: '12px', height: '12px' }} />
            //               Create Wiki
            //             </span>
            //           )}
            //         </Button>
            //       </div>
            //       <p className={styles.wikiCreateFooter}>
            //         This will call DeepInsights API to generate wiki documentation
            //         based on the repository
            //       </p>
            //     </div>
            //   </div>
            // )
          }
        </div>
      </div>

      {/* Warning Message */}
      {(!serviceInfo.repoName || !serviceInfo.wikiUrl) && (
        <div className={styles.warningBox}>
          <div className={styles.warningContent}>
            <AlertCircle
              style={{
                width: "20px",
                height: "20px",
                color: "#fa8c16",
                flexShrink: 0,
                marginTop: "2px",
              }}
            />
            <div className={styles.warningText}>
              <p className={styles.warningMessage}>
                This service is missing necessary configuration. Please add the
                repository and Wiki information in
                <a
                  href="https://sre-platform.gopayinc.com.cn/app/deep-insights"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.warningLink}
                >
                  DeepInsights
                </a>
                first, then click the refresh button in the upper right corner
                to update.
              </p>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <Button
          type="primary"
          onClick={() => {
            setIsRun(true);
            onAnalyzeCode({
              owner: serviceInfo.owner,
              repoName: `${serviceInfo.owner}/${serviceInfo.repoName}`,
              userId: chaosContext.userId,
              namespace,
              k8sNamespace: serviceInfo?.k8sNamespaces?.[0] || "",
              app_name: serviceInfo.app_name,
              maxFaultModels: 10,
              timeoutSeconds: 300,
              isRerun: false,
            });
          }}
          style={{ flex: 1 }}
          disabled={isAnalyzing || !serviceInfo.repoName}
          loading={isAnalyzing}
        >
          {isAnalyzing ? (
            "Analyzing code..."
          ) : (
            <span className={styles.iconText}>
              <Sparkles style={{ width: "16px", height: "16px" }} />
              Run Code Analysis
            </span>
          )}
        </Button>
        
        <Button
          onClick={() => {
            onAnalyzeCode({
              owner: serviceInfo.owner,
              repoName: `${serviceInfo.owner}/${serviceInfo.repoName}`,
              userId: chaosContext.userId,
              namespace,
              k8sNamespace: serviceInfo?.k8sNamespaces?.[0] || "",
              app_name: serviceInfo.app_name,
              maxFaultModels: 10,
              timeoutSeconds: 300,
              isRerun: true,
            })
          }}
          disabled={!serviceInfo.repoName || !isRun}
          // loading={isAnalyzing}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <RefreshCw style={{ width: "16px", height: "16px" }} />
        </Button>
      </div>

      {/* <Button
        type="primary"
        onClick={() => {
          onAnalyzeCode({
            owner: serviceInfo.owner,
            repoName: `${serviceInfo.owner}/${serviceInfo.repoName}`,
            userId: chaosContext.userId,
            namespace,
            k8sNamespace: serviceInfo?.k8sNamespaces?.[0] || "",
            app_name: serviceInfo.app_name,
            maxFaultModels: 10,
            timeoutSeconds: 300,
            isRerun: false,
          });
        }}
        className={styles.fullWidthButton}
        disabled={isAnalyzing || !serviceInfo.repoName}
        loading={isAnalyzing}
        style={{ display: 'none' }}
      >
        {isAnalyzing ? (
          "Analyzing code..."
        ) : (
          <span className={styles.iconText}>
            <Sparkles style={{ width: "16px", height: "16px" }} />
            Run Code Analysis
          </span>
        )}
      </Button> */}
      {!serviceInfo.repoName && (
        <p className={styles.buttonHelpText}>
          Code repository configuration required for analysis
        </p>
      )}
    </div>
  );
};

export default ServiceDetails;
