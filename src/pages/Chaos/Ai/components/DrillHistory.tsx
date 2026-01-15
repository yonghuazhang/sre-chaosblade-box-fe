/**
 * 钻取历史记录组件
 * 显示服务的历史钻取任务
 */
import React from 'react';
import { Button, Tag } from '@alicloud/console-components';
import { History, Clock, ExternalLink, ChevronsUpDown } from 'lucide-react';
import styles from '../index.css';
import type { DrillTask } from './types';

interface DrillHistoryProps {
  drillHistory: DrillTask[];
  expandHistory: boolean;
  onToggleExpand: () => void;
  onTaskClick: (task: DrillTask) => void;
}

const DrillHistory: React.FC<DrillHistoryProps> = ({
  drillHistory,
  expandHistory,
  onToggleExpand,
  onTaskClick,
}) => {
  if (drillHistory.length === 0) {
    return null;
  }

  const displayedHistory =
    expandHistory || drillHistory.length <= 2
      ? drillHistory
      : drillHistory.slice(0, 2);
  const hasMoreHistory = drillHistory.length > 2;

  return (
    <div className={styles.historySection}>
      <div className={styles.historyHeader}>
        <History style={{ width: '16px', height: '16px', color: '#666' }} />
        <div>
          <h3 className={styles.historyTitle}>Creation History</h3>
          <p className={styles.historySubtitle}>
            {drillHistory.length} task{drillHistory.length > 1 ? 's' : ''} found
            for this service
          </p>
        </div>
      </div>
      <div className={`${styles.divider} ${styles.mb8} ${styles.mt8}`} />
      <div className={styles.historyList}>
        {displayedHistory.map((task) => (
          <div
            key={task.id}
            className={styles.historyItem}
            onClick={() => onTaskClick(task)}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#40a9ff';
              e.currentTarget.style.backgroundColor = '#e6f7ff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#d9d9d9';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <div className={styles.historyItemContent}>
              <div className={styles.historyItemLeft}>
                <div className={styles.historyItemBadge}>#{task.taskNumber}</div>
                <div className={styles.historyItemInfo}>
                  <div className={styles.historyItemTitle}>
                    <span className={styles.historyItemTaskId}>
                      {task.taskId}
                    </span>
                    {task.creationLabel && (
                      <Tag size="small" type="normal">
                        {task.creationLabel}
                      </Tag>
                    )}
                    <Tag
                      size="small"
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
                  </div>
                  <div className={styles.historyItemMeta}>
                    <span className={styles.historyItemTime}>
                      <Clock style={{ width: '10px', height: '10px' }} />
                      {new Date(task.createdAt).toLocaleString()}
                    </span>
                    <span>
                      {task.faultCount} fault{task.faultCount > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              </div>
              <div className={styles.historyItemIcon}>
                <ExternalLink
                  style={{
                    width: '12px',
                    height: '12px',
                    color: '#999',
                    flexShrink: 0,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
        {hasMoreHistory && (
          <div className={styles.expandButton}>
            <Button
              text
              onClick={onToggleExpand}
              className={`${styles.w100} ${styles.h28}`}
            >
              <span className={styles.iconText}>
                <ChevronsUpDown style={{ width: '12px', height: '12px' }} />
                <span className={styles.textTiny}>
                  {expandHistory
                    ? `Show Less (${drillHistory.length - 2} hidden)`
                    : `Expand All (Show ${drillHistory.length - 2} more)`}
                </span>
              </span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DrillHistory;
