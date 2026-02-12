import React, { useState } from 'react';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { Input } from './ui/Input';
import { KeySelector } from './KeySelector';
import { SimplifiedInputArea } from './batch-input';
import {
  EncryptionModeSelector,
  type EncryptionMode,
} from './batch-encrypt/EncryptionModeSelector';
import {
  batchEncrypt,
  batchDecrypt,
  batchAesEncrypt,
  batchAesDecrypt,
  batchSimpleEncrypt,
  batchSimpleDecrypt,
  batchHybridEncrypt,
  batchHybridDecrypt,
} from '../lib/tauri';

type Mode = 'encrypt' | 'decrypt';
type CopyStatus = 'idle' | 'copying' | 'success' | 'error';

interface BatchItem {
  id: string;
  input: string;
  output: string;
  error: string | null;
  status: 'pending' | 'processing' | 'success' | 'error';
  copyStatus: CopyStatus;
}

export const BatchEncryptor: React.FC = () => {
  const [mode, setMode] = useState<Mode>('encrypt');
  const [encryptionMode, setEncryptionMode] = useState<EncryptionMode>('rsa');
  const [selectedKey, setSelectedKey] = useState('');
  const [aesPassword, setAesPassword] = useState('');
  const [simplePassword, setSimplePassword] = useState('');
  const [items, setItems] = useState<BatchItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copyAllStatus, setCopyAllStatus] = useState<CopyStatus>('idle');

  const handleAddItems = (newItems: string[]) => {
    const batchItems = newItems.map((input, index) => ({
      id: `${Date.now()}-${index}`,
      input,
      output: '',
      error: null,
      status: 'pending' as const,
      copyStatus: 'idle' as const,
    }));
    setItems((prev) => [...prev, ...batchItems]);
  };

  const handleClearItems = () => {
    setItems([]);
    setCopyAllStatus('idle');
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProcessAll = async () => {
    // Validate required inputs
    if (encryptionMode === 'aes' && !aesPassword) {
      alert('请输入 AES 密码');
      return;
    }
    if (encryptionMode === 'simple' && !simplePassword) {
      alert('请输入简单加密密码');
      return;
    }
    if ((encryptionMode === 'rsa' || encryptionMode === 'hybrid') && !selectedKey) {
      alert('请选择密钥');
      return;
    }

    setIsProcessing(true);
    setCopyAllStatus('idle');

    setItems((prev) =>
      prev.map((item) => ({
        ...item,
        status: 'pending' as const,
        output: '',
        error: null,
        copyStatus: 'idle' as const,
      }))
    );

    const inputs = items.map((item) => item.input);

    try {
      let results;

      if (mode === 'encrypt') {
        switch (encryptionMode) {
          case 'aes':
            results = await batchAesEncrypt(inputs, aesPassword);
            break;
          case 'simple':
            results = await batchSimpleEncrypt(inputs, simplePassword);
            break;
          case 'hybrid':
            results = await batchHybridEncrypt(inputs, selectedKey);
            break;
          default:
            results = await batchEncrypt(inputs, selectedKey);
            break;
        }
      } else {
        switch (encryptionMode) {
          case 'aes':
            results = await batchAesDecrypt(inputs, aesPassword);
            break;
          case 'simple':
            results = await batchSimpleDecrypt(inputs, simplePassword);
            break;
          case 'hybrid':
            results = await batchHybridDecrypt(inputs, selectedKey);
            break;
          default:
            results = await batchDecrypt(inputs, selectedKey);
            break;
        }
      }

      setItems((prev) =>
        prev.map((item, idx) => {
          const result = results.find((r) => r.index === idx);
          if (result) {
            return {
              ...item,
              output: result.output,
              error: null,
              status: 'success' as const,
            };
          }
          return {
            ...item,
            status: 'error' as const,
            error: '处理失败',
          };
        })
      );
    } catch (err) {
      console.error('批处理失败:', err);
      setItems((prev) =>
        prev.map((item) => ({
          ...item,
          status: 'error' as const,
          error: String(err),
        }))
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = async (item: BatchItem) => {
    // Set copying state immediately
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, copyStatus: 'copying' as const } : i
      )
    );

    try {
      await navigator.clipboard.writeText(item.output);

      // Show success state
      setItems((prev) =>
        prev.map((i) =>
          i.id === item.id ? { ...i, copyStatus: 'success' as const } : i
        )
      );

      // Clear success state after 2.3 seconds
      setTimeout(() => {
        setItems((prev) =>
          prev.map((i) =>
            i.id === item.id ? { ...i, copyStatus: 'idle' as const } : i
          )
        );
      }, 2300);
    } catch (err) {
      console.error('复制失败:', err);

      // Show error state
      setItems((prev) =>
        prev.map((i) =>
          i.id === item.id ? { ...i, copyStatus: 'error' as const } : i
        )
      );

      // Clear error state after 2.3 seconds
      setTimeout(() => {
        setItems((prev) =>
          prev.map((i) =>
            i.id === item.id ? { ...i, copyStatus: 'idle' as const } : i
          )
        );
      }, 2300);
    }
  };

  const handleCopyAll = async () => {
    const successful = items.filter((item) => item.status === 'success');
    if (successful.length === 0) return;

    try {
      const allText = successful.map((item) => item.output).join('\n');
      await navigator.clipboard.writeText(allText);
      setCopyAllStatus('success');

      setItems((prev) =>
        prev.map((item) =>
          item.status === 'success' ? { ...item, copyStatus: 'success' as const } : item
        )
      );

      setTimeout(() => {
        setCopyAllStatus('idle');
        setItems((prev) =>
          prev.map((item) =>
            item.copyStatus === 'success' ? { ...item, copyStatus: 'idle' as const } : item
          )
        );
      }, 2300);
    } catch (err) {
      console.error('复制失败:', err);
      setCopyAllStatus('error');

      setTimeout(() => {
        setItems((prev) =>
          prev.map((item) =>
            item.copyStatus === 'error' ? { ...item, copyStatus: 'idle' as const } : item
          )
        );
      }, 2300);
    }
  };

  const handleExportCSV = () => {
    const successful = items.filter((item) => item.status === 'success');
    if (successful.length === 0) return;

    const headers = ['输入', '操作', '结果'];
    const rows = successful.map((item) => {
      const timestamp = new Date().toLocaleString('zh-CN');
      const escapeCsv = (value: string) => {
        if (value.includes(',') || value.includes('"') || value.includes('\n')) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      };
      return [
        escapeCsv(item.input),
        escapeCsv(mode === 'encrypt' ? '加密' : '解密'),
        escapeCsv(item.output),
        timestamp,
      ].join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `batch-${mode}-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const stats = {
    total: items.length,
    pending: items.filter((i) => i.status === 'pending').length,
    success: items.filter((i) => i.status === 'success').length,
    error: items.filter((i) => i.status === 'error').length,
  };

  const needsKey = encryptionMode === 'rsa' || encryptionMode === 'hybrid';
  const needsPassword = encryptionMode === 'aes' || encryptionMode === 'simple';

  return (
    <div className="space-y-3">
      {/* Header Card */}
      <Card elevation="sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                <Icon name="Layers" size="md" color="success" />
              </div>
              <div>
                <CardTitle>批量处理</CardTitle>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  批量加密或解密多个文本
                </p>
              </div>
            </div>
            {/* Mode Toggle */}
            <div className="flex gap-1 p-0.5 bg-slate-100 dark:bg-slate-700/50 rounded-md">
              <button
                onClick={() => setMode('encrypt')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  mode === 'encrypt'
                    ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                加密
              </button>
              <button
                onClick={() => setMode('decrypt')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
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
      </Card>

      {/* Encryption Mode & Key/Password Card */}
      <Card elevation="sm">
        <CardContent className="py-3">
          <EncryptionModeSelector
            mode={encryptionMode}
            onModeChange={setEncryptionMode}
            disabled={isProcessing}
          />

          {/* Key/Password Input */}
          <div className="mt-3">
            {needsKey && (
              <KeySelector
                mode={mode === 'encrypt' ? 'public' : 'private'}
                onKeySelect={setSelectedKey}
                selectedKey={selectedKey}
              />
            )}
            {needsPassword && encryptionMode === 'aes' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  AES 密码
                </label>
                <Input
                  type="password"
                  value={aesPassword}
                  onChange={(e) => setAesPassword(e.target.value)}
                  placeholder="请输入 AES 密码"
                  size="sm"
                  disabled={isProcessing}
                />
              </div>
            )}
            {needsPassword && encryptionMode === 'simple' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  加密密码
                </label>
                <Input
                  type="password"
                  value={simplePassword}
                  onChange={(e) => setSimplePassword(e.target.value)}
                  placeholder="请输入简单加密密码"
                  size="sm"
                  disabled={isProcessing}
                />
                <p className="text-[10px] text-amber-600 dark:text-amber-400">
                  ⚠️ 简单加密不安全，仅用于测试
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Input Area Card */}
      <Card>
        <CardContent className="py-3">
          <SimplifiedInputArea onItemsAdd={handleAddItems} disabled={isProcessing} />
        </CardContent>
      </Card>

      {/* Statistics & Actions Card */}
      {items.length > 0 && (
        <Card elevation="sm">
          <CardContent className="py-3">
            {/* Stats */}
            <div className="flex items-center gap-3 mb-3 text-xs">
              <div className="flex items-center gap-1.5">
                <Badge dot variant="default" />
                <span className="text-slate-600 dark:text-slate-400">
                  总计: {stats.total}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge dot variant="warning" />
                <span className="text-slate-600 dark:text-slate-400">
                  待处理: {stats.pending}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge dot variant="success" />
                <span className="text-slate-600 dark:text-slate-400">
                  成功: {stats.success}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge dot variant="error" />
                <span className="text-slate-600 dark:text-slate-400">
                  失败: {stats.error}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              {stats.success > 0 && (
                <>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyAll}
                    disabled={isProcessing || copyAllStatus === 'success'}
                    leftIcon={
                      copyAllStatus === 'success' ? (
                        <Icon name="CheckCircle" size="sm" color="success" />
                      ) : copyAllStatus === 'copying' ? (
                        <Icon name="Loader" size="sm" color="neutral" className="animate-spin" />
                      ) : copyAllStatus === 'error' ? (
                        <Icon name="XCircle" size="sm" color="error" />
                      ) : (
                        <Icon name="Copy" size="sm" color="neutral" />
                      )
                    }
                  >
                    {copyAllStatus === 'success' ? '已复制' : copyAllStatus === 'copying' ? '复制中' : '全部复制'}
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    onClick={handleExportCSV}
                    disabled={isProcessing}
                    leftIcon={<Icon name="Download" size="sm" />}
                  >
                    导出 CSV
                  </Button>
                </>
              )}
              <Button
                variant="primary"
                size="sm"
                onClick={handleProcessAll}
                isLoading={isProcessing}
                disabled={
                  (needsKey && !selectedKey) ||
                  (needsPassword && encryptionMode === 'aes' && !aesPassword) ||
                  (needsPassword && encryptionMode === 'simple' && !simplePassword)
                }
                leftIcon={isProcessing ? undefined : <Icon name="RefreshCw" size="sm" />}
              >
                全部处理
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleClearItems}
                leftIcon={<Icon name="Trash" size="sm" />}
              >
                清空
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Items List Card */}
      <Card>
        {items.length === 0 ? (
          <div className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Icon name="Layers" size="lg" color="neutral" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              选择加密方式和密钥，然后添加项目开始处理
            </p>
          </div>
        ) : (
          <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={`p-3 transition-colors ${
                  item.status === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-900/20'
                    : item.status === 'error'
                      ? 'bg-red-50 dark:bg-red-900/20'
                      : 'bg-white dark:bg-slate-800'
                }`}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 truncate">
                        #{idx + 1}: {item.input}
                      </span>
                      {/* Copy Status Icon - Displayed inline after the text */}
                      {item.copyStatus === 'success' && (
                        <span className="inline-flex items-center">
                          <Icon name="CheckCircle" size="sm" color="success" />
                        </span>
                      )}
                      {item.copyStatus === 'error' && (
                        <span className="inline-flex items-center">
                          <Icon name="XCircle" size="sm" color="error" />
                        </span>
                      )}
                      {item.copyStatus === 'copying' && (
                        <span className="inline-flex items-center">
                          <Icon name="Loader" size="sm" color="neutral" className="animate-spin" />
                        </span>
                      )}
                    </div>
                    {item.output && (
                      <div className="text-[11px] text-slate-800 dark:text-slate-200 break-all font-mono">
                        {item.output}
                      </div>
                    )}
                    {item.error && (
                      <div className="text-[11px] text-red-600 dark:text-red-400">
                        {item.error}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {item.status === 'success' && (
                      <button
                        onClick={() => handleCopy(item)}
                        className="text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 p-1 rounded hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all"
                        title="复制结果"
                      >
                        <Icon name="Copy" size="sm" color="neutral" />
                      </button>
                    )}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-slate-400 hover:text-red-600 dark:hover:text-red-300 p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"
                      title="删除"
                      >
                      <Icon name="XCircle" size="sm" color="neutral" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
