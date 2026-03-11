export interface EditorProps {
  value: string;
  onChange: (value: string) => void;
}

export interface PreviewProps {
  markdown: string;
}

export interface ToolbarProps {
  onExportPdf: () => void;
  onDownloadMd: () => void;
  onReset: () => void;
}
