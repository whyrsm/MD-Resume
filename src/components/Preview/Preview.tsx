import { useMemo } from "react";
import { parseMarkdown } from "../../lib/markdown.ts";
import type { PreviewProps } from "../../types/index.ts";
import styles from "./Preview.module.css";

export function Preview({ markdown }: PreviewProps) {
  const html = useMemo(() => parseMarkdown(markdown), [markdown]);

  return (
    <div className={`${styles.wrapper} preview-container`}>
      <div
        className={`cv-page ${styles.page}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
