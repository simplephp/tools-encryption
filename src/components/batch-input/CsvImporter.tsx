import React, { useRef } from 'react';
import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';

interface CsvImporterProps {
  onItemsAdd: (items: string[]) => void;
  disabled?: boolean;
}

export const CsvImporter: React.FC<CsvImporterProps> = ({ onItemsAdd, disabled = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      alert('请选择 CSV 文件');
      return;
    }

    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        // Skip header row if it looks like a header (contains common CSV column names)
        .filter((line, index) => {
          if (index === 0) {
            const lowerLine = line.toLowerCase();
            // If first row contains typical CSV headers, skip it
            if (
              lowerLine.includes('input') ||
              lowerLine.includes('text') ||
              lowerLine.includes('data')
            ) {
              return false;
            }
          }
          return true;
        })
        // Extract first column if CSV has multiple columns
        .map((line) => {
          const parts = line.split(',');
          return parts[0].trim();
        })
        .filter((item) => item.length > 0);

      if (lines.length > 0) {
        onItemsAdd(lines);
      } else {
        alert('CSV 文件为空或格式无效');
      }
    } catch (err) {
      console.error('CSV 解析失败:', err);
      alert('CSV 文件解析失败');
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
        CSV 文件导入
      </label>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        导入 CSV 文件，第一列将作为输入文本
      </p>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled}
      />
      <Button
        variant="secondary"
        size="sm"
        fullWidth
        onClick={handleButtonClick}
        disabled={disabled}
        leftIcon={<Icon name="Upload" size="sm" />}
      >
        选择 CSV 文件
      </Button>
    </div>
  );
};
