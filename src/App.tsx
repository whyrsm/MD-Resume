import { useState, useCallback, useEffect } from "react";
import { Editor } from "./components/Editor/Editor.tsx";
import { Preview } from "./components/Preview/Preview.tsx";
import { Toolbar } from "./components/Toolbar/Toolbar.tsx";
import { sampleResume } from "./lib/sample-resume.ts";
import { loadResume, saveResume, clearResume } from "./lib/storage.ts";
import { exportPdf } from "./lib/pdf.ts";
import styles from "./App.module.css";

export default function App() {
  const [markdown, setMarkdown] = useState(() => loadResume() ?? sampleResume);
  const [activeTab, setActiveTab] = useState<"editor" | "preview">("editor");

  const handleChange = useCallback((value: string) => {
    setMarkdown(value);
    saveResume(value);
  }, []);

  const handleReset = useCallback(() => {
    if (window.confirm("Reset to sample resume? Your current content will be lost.")) {
      setMarkdown(sampleResume);
      clearResume();
    }
  }, []);

  const handleDownloadMd = useCallback(() => {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume.md";
    a.click();
    URL.revokeObjectURL(url);
  }, [markdown]);

  // Ctrl+P / Cmd+P shortcut for PDF export
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "p") {
        e.preventDefault();
        exportPdf();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className={styles.app} data-print="app">
      <Toolbar
        onExportPdf={exportPdf}
        onDownloadMd={handleDownloadMd}
        onReset={handleReset}
      />
      <div className={styles.tabs} data-print="hide">
        <button
          className={`${styles.tab} ${activeTab === "editor" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("editor")}
        >
          Editor
        </button>
        <button
          className={`${styles.tab} ${activeTab === "preview" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("preview")}
        >
          Preview
        </button>
      </div>
      <div className={styles.main} data-print="main">
        <div
          className={`${styles.editorPane} ${activeTab !== "editor" ? styles.hidden : ""}`}
          data-print="hide"
        >
          <Editor value={markdown} onChange={handleChange} />
        </div>
        <div
          className={`${styles.previewPane} ${activeTab !== "preview" ? styles.hidden : ""}`}
          data-print="preview"
        >
          <Preview markdown={markdown} />
        </div>
      </div>
    </div>
  );
}
