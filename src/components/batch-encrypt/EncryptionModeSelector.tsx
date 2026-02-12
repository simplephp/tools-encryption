import React from 'react';

export type EncryptionMode = 'rsa' | 'aes' | 'simple' | 'hybrid';

interface EncryptionModeSelectorProps {
  mode: EncryptionMode;
  onModeChange: (mode: EncryptionMode) => void;
  disabled?: boolean;
}

const ENCRYPTION_MODES: Record<EncryptionMode, string> = {
  rsa: 'RSA',
  aes: 'AES-256',
  simple: '简单加密',
  hybrid: '混合加密',
};

const MODE_DESCRIPTIONS: Record<EncryptionMode, string> = {
  rsa: '使用 RSA 密钥对进行加密',
  aes: '使用密码进行 AES-256-GCM 加密',
  simple: '使用密码进行简单 XOR 加密（不安全）',
  hybrid: '使用 RSA+AES 混合加密，兼顾安全性和效率',
};

export const EncryptionModeSelector: React.FC<EncryptionModeSelectorProps> = ({
  mode,
  onModeChange,
  disabled = false,
}) => {
  const getBtnClass = (m: EncryptionMode) => {
    const baseClass = 'px-2 py-1.5 rounded-lg text-xs font-medium transition-all';
    const activeClass = mode === m ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700';
    const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';
    return `${baseClass} ${activeClass} ${disabledClass}`.trim();
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
        加密方式
      </label>
      <div className="grid grid-cols-4 gap-1.5">
        {(Object.keys(ENCRYPTION_MODES) as EncryptionMode[]).map((m) => (
          <button
            key={m}
            onClick={() => onModeChange(m)}
            disabled={disabled}
            title={MODE_DESCRIPTIONS[m]}
            className={getBtnClass(m)}
          >
            {ENCRYPTION_MODES[m]}
          </button>
        ))}
      </div>
    </div>
  );
};
