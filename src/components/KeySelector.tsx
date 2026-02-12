import React, { useState, useEffect } from 'react';
import { Icon } from './ui/Icon';
import { listKeys, loadKeysDirPreference, getKeysDirectory, type KeyFileInfo } from '../lib/tauri';

interface KeySelectorProps {
  mode: 'public' | 'private';
  onKeySelect: (keyPath: string) => void;
  selectedKey?: string;
  className?: string;
}

export const KeySelector: React.FC<KeySelectorProps> = ({
  mode,
  onKeySelect,
  selectedKey,
  className = '',
}) => {
  const [keys, setKeys] = useState<KeyFileInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [keyDirName, setKeyDirName] = useState<string>('默认位置');
  const listboxId = `listbox-${mode}-${Math.random().toString(36).substr(2, 9)}`;
  const buttonId = `button-${mode}-${Math.random().toString(36).substr(2, 9)}`;

  const loadKeys = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Get the global key directory preference
      const [prefDir, defaultDir] = await Promise.all([
        loadKeysDirPreference(),
        getKeysDirectory(),
      ]);
      const keyDir = prefDir || defaultDir;

      // Set directory name for display
      if (keyDir.includes('/.tools-encryption/keys')) {
        setKeyDirName('默认位置');
      } else if (keyDir.includes('/.tools-encryption')) {
        setKeyDirName('应用目录');
      } else {
        setKeyDirName(keyDir.split('/').pop() || keyDir);
      }

      // Load keys from the global directory
      const allKeys = await listKeys(keyDir);
      const filteredKeys = allKeys.filter((k) => k.key_type === mode);
      setKeys(filteredKeys);
    } catch (err) {
      setError(`加载密钥失败: ${err}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadKeys();
  }, [mode]);

  const title = mode === 'public' ? '公钥' : '私钥';
  const iconColor = mode === 'public' ? 'success' : 'primary';

  const selectedKeyInfo = keys.find(k => k.path === selectedKey);

  return (
    <div className={className}>
      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
        <Icon name={mode === 'public' ? 'Shield' : 'Key'} size="sm" color={iconColor} />
        选择{title}
      </label>

      {/* Custom Dropdown */}
      <div className="relative">
        <button
          id={buttonId}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={`${buttonId} ${mode}-label`}
          className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span className={selectedKeyInfo ? 'truncate' : 'text-slate-400 dark:text-slate-500'}>
            {selectedKeyInfo?.name || `-- 请选择${title} --`}
          </span>
          <Icon
            name="ChevronDown"
            size="sm"
            color="neutral"
            className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <div
              id={listboxId}
              role="listbox"
              aria-labelledby={buttonId}
              className="absolute z-20 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg max-h-48 overflow-y-auto"
            >
              {isLoading ? (
                <div className="flex items-center gap-2 px-3 py-4 text-sm text-slate-500 dark:text-slate-400">
                  <Icon name="Loader" size="sm" color="neutral" className="animate-spin" />
                  加载中...
                </div>
              ) : error ? (
                <div className="px-3 py-3 text-sm text-red-600 dark:text-red-400 flex items-center gap-2">
                  <Icon name="AlertCircle" size="sm" color="error" />
                  {error}
                </div>
              ) : keys.length === 0 ? (
                <div className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 text-center">
                  未找到{title}
                </div>
              ) : (
                keys.map((key) => (
                  <button
                    key={key.path}
                    type="button"
                    role="option"
                    aria-selected={selectedKey === key.path}
                    onClick={() => {
                      onKeySelect(key.path);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3 py-2.5 text-sm text-left hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${
                      selectedKey === key.path
                        ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon name={mode === 'public' ? 'Shield' : 'Key'} size="xs" color={selectedKey === key.path ? 'success' : 'neutral'} aria-hidden="true" />
                      <span className="truncate flex-1">{key.name}</span>
                      {selectedKey === key.path && (
                        <Icon name="Check" size="sm" color="success" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* Refresh Button */}
      <div className="mt-2 flex items-center justify-between">
        <button
          onClick={loadKeys}
          className="text-xs text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 flex items-center gap-1.5 transition-colors"
        >
          <Icon name="RefreshCw" size="xs" color="neutral" />
          刷新密钥列表
        </button>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {keyDirName}
        </span>
      </div>
    </div>
  );
};
