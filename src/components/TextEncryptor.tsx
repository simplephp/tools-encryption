import React, { useState } from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { KeySelector } from './KeySelector';
import {
  rsaEncrypt, rsaDecrypt,
  aesEncrypt, aesDecrypt,
  simpleEncrypt, simpleDecrypt,
  hybridEncrypt, hybridDecrypt,
  saveEncryptionKey,
  getKeysDirectory,
  loadKeysDirPreference,
} from '../lib/tauri';

type Mode = 'encrypt' | 'decrypt';
type EncryptionType = 'rsa' | 'aes' | 'simple' | 'hybrid';

interface EncryptOption {
  value: EncryptionType;
  label: string;
  badge: string;
  desc: string;
  color: 'emerald' | 'orange' | 'purple' | 'blue';
  // Class mappings for dark mode compatibility
  bgClass: string;
  bgDarkClass: string;
  ringClass: string;
}

export const TextEncryptor: React.FC = () => {
  const [mode, setMode] = useState<Mode>('encrypt');
  const [encType, setEncType] = useState<EncryptionType>('aes');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [password, setPassword] = useState('');
  const [selectedKey, setSelectedKey] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingKey, setIsSavingKey] = useState(false);
  const [showKeySaveModal, setShowKeySaveModal] = useState(false);
  const [keyNameInput, setKeyNameInput] = useState('');
  const [keySaveSuccess, setKeySaveSuccess] = useState(false);

  const encOptions: EncryptOption[] = [
    { value: 'aes', label: 'AES-256', badge: '推荐', desc: '密文短 安全高', color: 'emerald', bgClass: 'bg-emerald-50', bgDarkClass: 'dark:bg-emerald-900/30', ringClass: 'ring-emerald-500' },
    { value: 'simple', label: '简单加密', badge: '最短', desc: '便于传输', color: 'orange', bgClass: 'bg-orange-50', bgDarkClass: 'dark:bg-orange-900/30', ringClass: 'ring-orange-500' },
    { value: 'hybrid', label: '混合加密', badge: '', desc: 'RSA+AES', color: 'purple', bgClass: 'bg-purple-50', bgDarkClass: 'dark:bg-purple-900/30', ringClass: 'ring-purple-500' },
    { value: 'rsa', label: 'RSA', badge: '', desc: '最安全', color: 'blue', bgClass: 'bg-blue-50', bgDarkClass: 'dark:bg-blue-900/30', ringClass: 'ring-blue-500' },
  ];

  const currentEnc = encOptions.find(e => e.value === encType);

  const handleProcess = async () => {
    if (!input.trim()) {
      setError('请输入要处理的文本');
      return;
    }

    if (encType === 'rsa' || encType === 'hybrid') {
      if (!selectedKey) {
        setError('请选择密钥');
        return;
      }
    }
    if (encType === 'aes' || encType === 'simple') {
      if (!password.trim()) {
        setError('请输入密码');
        return;
      }
    }

    setIsProcessing(true);
    setError(null);
    setOutput('');

    try {
      let result = '';

      if (encType === 'rsa') {
        if (mode === 'encrypt') {
          result = await rsaEncrypt(input, selectedKey);
        } else {
          result = await rsaDecrypt(input, selectedKey);
        }
      } else if (encType === 'aes') {
        result = mode === 'encrypt'
          ? await aesEncrypt(input, password)
          : await aesDecrypt(input, password);
      } else if (encType === 'simple') {
        result = mode === 'encrypt'
          ? await simpleEncrypt(input, password)
          : await simpleDecrypt(input, password);
      } else if (encType === 'hybrid') {
        if (mode === 'encrypt') {
          result = await hybridEncrypt(input, selectedKey);
        } else {
          result = await hybridDecrypt(input, selectedKey);
        }
      }

      setOutput(result);
    } catch (err) {
      setError(`${mode === 'encrypt' ? '加密' : '解密'}失败: ${err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  const handleSave = async () => {
    if (!output) return;

    try {
      const filePath = await open({
        defaultPath: `result_${Date.now()}.txt`,
      });
      if (filePath && typeof filePath === 'string') {
        setIsSaving(true);
        const { writeTextFile } = await import('@tauri-apps/plugin-fs');
        await writeTextFile(filePath, output);
        setIsSaving(false);
      }
    } catch (err) {
      console.error('保存失败:', err);
      setIsSaving(false);
    }
  };

  const handleSaveKey = async () => {
    // Show modal for key name input
    setShowKeySaveModal(true);
    setKeyNameInput('');
  };

  const handleConfirmSaveKey = async () => {
    if (!keyNameInput.trim() || !output) {
      return;
    }

    setIsSavingKey(true);
    try {
      // Get the global key directory
      const [defaultDir, prefDir] = await Promise.all([
        getKeysDirectory(),
        loadKeysDirPreference(),
      ]);
      const keyDir = prefDir || defaultDir;

      // Save the encryption key with timestamp
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      const keyFileName = `saved-key-${keyNameInput.trim()}-${timestamp}.txt`;

      await saveEncryptionKey(keyFileName, password, keyDir);

      setKeySaveSuccess(true);
      setTimeout(() => setKeySaveSuccess(false), 2000);
      setShowKeySaveModal(false);
    } catch (err) {
      console.error('保存密钥失败:', err);
      setError(`保存密钥失败: ${err}`);
    } finally {
      setIsSavingKey(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card elevation="sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <Icon name="Lock" size="lg" color="primary" />
              </div>
              <div>
                <CardTitle>{currentEnc?.label} - {mode === 'encrypt' ? '加密' : '解密'}</CardTitle>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {currentEnc?.desc}
                </p>
              </div>
            </div>
            {/* Mode Toggle */}
            <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
              <button
                onClick={() => setMode('encrypt')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  mode === 'encrypt'
                    ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                加密
              </button>
              <button
                onClick={() => setMode('decrypt')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  mode === 'decrypt'
                    ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                解密
              </button>
            </div>
          </div>
        </CardHeader>

        {/* Encryption Type Selection */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-700">
          <div className="grid grid-cols-4 gap-2">
            {encOptions.map((type) => (
              <button
                key={type.value}
                onClick={() => {
                  setEncType(type.value);
                  setSelectedKey('');
                  setPassword('');
                  setOutput('');
                }}
                className={`relative p-3 rounded-lg text-center transition-all ${
                  encType === type.value
                    ? `${type.bgClass} ${type.bgDarkClass} ring-1 ${type.ringClass}`
                    : 'bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {type.badge && (
                  <Badge size="xs" variant="primary" className="absolute -top-1 -right-1">
                    {type.badge}
                  </Badge>
                )}
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {type.label}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {type.desc}
                </div>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Main Content Card */}
      <Card>
        <CardContent className="space-y-4">
          {/* Key/Password Input */}
          {(encType === 'rsa' || encType === 'hybrid') && (
            <KeySelector
              mode={mode === 'encrypt' ? 'public' : 'private'}
              onKeySelect={setSelectedKey}
              selectedKey={selectedKey}
            />
          )}

          {(encType === 'aes' || encType === 'simple') && (
            <Input
              type="password"
              label="密码"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Icon name="Key" size="sm" color="neutral" />}
            />
          )}

          {/* Input Textarea */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {mode === 'encrypt' ? '明文' : '密文'}
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mode === 'encrypt' ? '请输入要加密的文本...' : '请输入要解密的密文...'}
              rows={4}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono"
            />
          </div>

          {/* Action Button */}
          <Button
            variant="primary"
            fullWidth
            isLoading={isProcessing}
            onClick={handleProcess}
          >
            {mode === 'encrypt' ? '加密' : '解密'}
          </Button>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <Icon name="AlertCircle" size="sm" color="error" />
              <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
            </div>
          )}

          {/* Output Result */}
          {output && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  结果 ({output.length} 字符)
                </span>
                <div className="flex items-center gap-2">
                  {(encType === 'aes' || encType === 'simple') && mode === 'encrypt' && (
                    <Button
                      variant="success"
                      size="sm"
                      onClick={handleSaveKey}
                      isLoading={isSavingKey}
                      leftIcon={!isSavingKey && !keySaveSuccess && <Icon name="Key" size="sm" />}
                    >
                      {keySaveSuccess ? '已保存' : '保存密钥'}
                    </Button>
                  )}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    leftIcon={<Icon name="Copy" size="sm" />}
                  >
                    复制
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleSave}
                    isLoading={isSaving}
                    leftIcon={<Icon name="Save" size="sm" />}
                  >
                    保存
                  </Button>
                </div>
              </div>
              <div className="w-full px-3 py-3 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-slate-200 break-all font-mono text-xs max-h-32 overflow-y-auto">
                {output}
              </div>
            </div>
          )}

          {/* Key Save Modal */}
          {showKeySaveModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <Card elevation="lg" className="w-full max-w-md mx-4">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                      <Icon name="Key" size="lg" color="success" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">
                        保存加密密钥
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        为此密钥设置一个名称，便于后续查找
                      </p>
                    </div>
                  </div>

                  <Input
                    label="密钥名称"
                    placeholder="例如: 我的博客密码"
                    value={keyNameInput}
                    onChange={(e) => setKeyNameInput(e.target.value)}
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && keyNameInput.trim()) {
                        handleConfirmSaveKey();
                      } else if (e.key === 'Escape') {
                        setShowKeySaveModal(false);
                      }
                    }}
                  />

                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="ghost"
                      size="md"
                      onClick={() => setShowKeySaveModal(false)}
                    >
                      取消
                    </Button>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={handleConfirmSaveKey}
                      isLoading={isSavingKey}
                      disabled={!keyNameInput.trim()}
                    >
                      保存
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
