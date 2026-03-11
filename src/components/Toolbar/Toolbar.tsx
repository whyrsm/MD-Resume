import type { ToolbarProps } from "../../types/index.ts";
import styles from "./Toolbar.module.css";

export function Toolbar({ onExportPdf, onDownloadMd, onReset }: ToolbarProps) {
  return (
    <div className={`${styles.toolbar} toolbar`}>
      <span className={styles.title}>MD Resume</span>
      <button className={styles.btn} onClick={onReset}>
        Reset
      </button>
      <button className={styles.btn} onClick={onDownloadMd}>
        Download .md
      </button>
      <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onExportPdf}>
        Export PDF
      </button>
    </div>
  );
}
