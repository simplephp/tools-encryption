import React, { useState } from 'react';
import { TextsArea, CsvImporter } from './index';
import type { InputMethod } from './types';

interface SimplifiedInputAreaProps {
  onItemsAdd: (items: string[]) => void;
  disabled?: boolean;
}

const INPUT_METHODS: Record<InputMethod, string> = {
  text: '文本输入',
  csv: 'CSV导入',
};

export const SimplifiedInputArea: React.FC<SimplifiedInputAreaProps> = ({
  onItemsAdd,
  disabled = false,
}) => {
  const [activeMethod, setActiveMethod] = useState<InputMethod>('text');

  const tabClass = (method: InputMethod) => {
    const baseClass = 'flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all';
    const activeClass = activeMethod === method ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300';
    const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';
    return `${baseClass} ${activeClass} ${disabledClass}`.trim();
  };

  return (
    <div className="space-y-3">
      {/* Tab Selector */}
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
        {(Object.keys(INPUT_METHODS) as InputMethod[]).map((method) => (
          <button
            key={method}
            onClick={() => setActiveMethod(method)}
            disabled={disabled}
            className={tabClass(method)}
          >
            {INPUT_METHODS[method]}
          </button>
        ))}
      </div>

      {/* Active Input Component */}
      <div className="min-h-[140px]">
        {activeMethod === 'text' && (
          <TextsArea onItemsAdd={onItemsAdd} disabled={disabled} />
        )}
        {activeMethod === 'csv' && (
          <CsvImporter onItemsAdd={onItemsAdd} disabled={disabled} />
        )}
      </div>
    </div>
  );
};
