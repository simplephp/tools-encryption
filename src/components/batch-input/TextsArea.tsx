import React, { useState, useRef } from 'react';
import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';

interface TextsAreaProps {
  onItemsAdd: (items: string[]) => void;
  disabled?: boolean;
}

export const TextsArea: React.FC<TextsAreaProps> = ({ onItemsAdd, disabled = false }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text');
    setText(pastedText);
  };

  const handleAdd = () => {
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length > 0) {
      onItemsAdd(lines);
      setText('');
      textareaRef.current?.focus();
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
        文本粘贴输入
      </label>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        每行一个文本，粘贴后自动按换行分割
      </p>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onPaste={handlePaste}
        placeholder="在此粘贴文本&#10;每行将作为一个&#10;独立的批处理项目"
        rows={5}
        disabled={disabled}
        className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none font-mono disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <Button
        variant="secondary"
        size="sm"
        fullWidth
        onClick={handleAdd}
        disabled={disabled || !text.trim()}
        leftIcon={<Icon name="Plus" size="sm" />}
      >
        添加到批处理列表
      </Button>
    </div>
  );
};
