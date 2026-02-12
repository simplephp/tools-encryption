import React from 'react';
import { Icon } from '../ui/Icon';

export type OutputFormat = 'plaintext' | 'base64' | 'hex';

interface OutputFormatToolbarProps {
  format: OutputFormat;
  onFormatChange: (format: OutputFormat) => void;
  disabled?: boolean;
  successCount: number;
  onCopyAll: () => void;
  onExportCSV: () => void;
  copyAllStatus: 'idle' | 'success' | 'error';
}

const OUTPUT_FORMATS: Record<OutputFormat, string> = {
  plaintext: '明文',
  base64: 'Base64',
  hex: '十六进制',
};

export const OutputFormatToolbar: React.FC<OutputFormatToolbarProps> = ({
  format,
  onFormatChange,
  disabled = false,
  successCount,
  onCopyAll,
  onExportCSV,
  copyAllStatus,
}) => {
  return (
    <div className="flex items-center justify-between gap-3">
      {/* Output Format Selector */}
      <div className="flex items-center gap-2">
        <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
          输出格式:
        </label>
        <select
          value={format}
          onChange={(e) => onFormatChange(e.target.value as OutputFormat)}
          disabled={disabled}
          className="px-2 py-1 text-xs bg-slate-100 dark:bg-slate-700/50 border-0 rounded-md text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
        >
          {(Object.keys(OUTPUT_FORMATS) as OutputFormat[]).map((f) => (
            <option key={f} value={f}>
              {OUTPUT_FORMATS[f]}
            </option>
          ))}
        </select>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        {successCount > 0 && (
          <>
            <button
              onClick={onCopyAll}
              disabled={disabled || copyAllStatus === 'success'}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"
            >
              {copyAllStatus === 'success' ? (
                <>
                  <Icon name="CheckCircle" size="xs" color="success" />
                  已复制
                </>
              ) : (
                <>
                  <Icon name="Copy" size="xs" color="neutral" />
                  全部复制
                </>
              )}
            </button>
            <button
              onClick={onExportCSV}
              disabled={disabled}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 disabled:opacity-50 transition-colors"
            >
              <Icon name="Download" size="sm" color="white" />
              导出 CSV
            </button>
          </>
        )}
      </div>
    </div>
  );
};
