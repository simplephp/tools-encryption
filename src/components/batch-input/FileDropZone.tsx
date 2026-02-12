import React, { useState, useRef, useCallback } from 'react';
import { Icon } from '../ui/Icon';

interface FileDropZoneProps {
  onItemsAdd: (items: string[]) => void;
  disabled?: boolean;
}

export const FileDropZone: React.FC<FileDropZoneProps> = ({ onItemsAdd, disabled = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [filesInQueue, setFilesInQueue] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length === 0) return;

    setFilesInQueue(droppedFiles);

    // Process all files
    const allTexts: string[] = [];

    for (const file of droppedFiles) {
      try {
        // Read file content
        const text = await file.text();

        // If it's a CSV file, parse it
        if (file.name.endsWith('.csv')) {
          const lines = text
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0)
            .filter((line, index) => {
              if (index === 0) {
                const lowerLine = line.toLowerCase();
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
            .map((line) => {
              const parts = line.split(',');
              return parts[0].trim();
            })
            .filter((item) => item.length > 0);

          allTexts.push(...lines);
        } else {
          // For text files, split by newlines
          const lines = text
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0);

          allTexts.push(...lines);
        }
      } catch (err) {
        console.error(`Failed to process file ${file.name}:`, err);
      }
    }

    if (allTexts.length > 0) {
      onItemsAdd(allTexts);
    }

    setFilesInQueue([]);
  }, [disabled, onItemsAdd]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files);
    setFilesInQueue(fileList);

    // Same processing logic as drop
    const allTexts: string[] = [];

    for (const file of fileList) {
      try {
        const text = await file.text();

        if (file.name.endsWith('.csv')) {
          const lines = text
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0)
            .filter((line, index) => {
              if (index === 0) {
                const lowerLine = line.toLowerCase();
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
            .map((line) => {
              const parts = line.split(',');
              return parts[0].trim();
            })
            .filter((item) => item.length > 0);

          allTexts.push(...lines);
        } else {
          const lines = text
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0);

          allTexts.push(...lines);
        }
      } catch (err) {
        console.error(`Failed to process file ${file.name}:`, err);
      }
    }

    if (allTexts.length > 0) {
      onItemsAdd(allTexts);
    }

    setFilesInQueue([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
        文件拖放区
      </label>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        拖放文本或 CSV 文件到此处，或点击选择文件
      </p>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".csv,.txt"
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled}
      />
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all
          ${isDragging
            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
            : 'border-slate-300 dark:border-slate-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-slate-50 dark:bg-slate-900/50'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {filesInQueue.length > 0 ? (
          <div className="space-y-2">
            <Icon name="Loader" size="lg" color="primary" className="animate-spin mx-auto" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              处理 {filesInQueue.length} 个文件...
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <Icon
              name={isDragging ? 'Download' : 'Upload'}
              size="lg"
              color={isDragging ? 'primary' : 'neutral'}
              className="mx-auto"
            />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isDragging ? '释放文件以添加' : '拖放文件或点击选择'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              支持 .txt 和 .csv 文件
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
