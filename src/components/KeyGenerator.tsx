import React, { useState, useEffect } from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { generateKeyPair, getKeysDirectory, saveKeysDirPreference, loadKeysDirPreference } from '../lib/tauri';

interface KeyGeneratorProps {
  onKeyGenerated?: (keyInfo: { name: string; private_key_path: string; public_key_path: string }) => void;
}

type MessageType = { type: 'success' | 'error'; text: string } | null;

export const KeyGenerator: React.FC<KeyGeneratorProps> = ({ onKeyGenerated }) => {
  const [keyName, setKeyName] = useState('');
  const [saveDir, setSaveDir] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState<MessageType>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const [defaultDir, prefDir] = await Promise.all([
        getKeysDirectory(),
        loadKeysDirPreference(),
      ]);
      setSaveDir(prefDir || defaultDir);
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  };

  const handleSelectDirectory = async () => {
    try {
      const selected = await open({
        directory: true,
        multiple: false,
      });
      if (selected && typeof selected === 'string') {
        setSaveDir(selected);
        await saveKeysDirPreference(selected);
        setMessage({
          type: 'success',
          text: `密钥保存目录已更新: ${getDirName(selected)}`,
        });
      }
    } catch (err) {
      console.error('Failed to select directory:', err);
      setMessage({
        type: 'error',
        text: `目录选择失败: ${err}`,
      });
    }
  };

  // Helper to get directory name for display
  const getDirName = (dir?: string) => {
    const directory = dir || saveDir;
    if (directory.includes('/.tools-encryption/keys')) return '默认位置';
    if (directory.includes('/.tools-encryption')) return '应用目录';
    return directory.split('/').pop() || directory;
  };

  const handleGenerate = async () => {
    if (!keyName.trim()) {
      setMessage({ type: 'error', text: '请输入密钥名称' });
      return;
    }

    setIsGenerating(true);
    setMessage(null);

    try {
      const result = await generateKeyPair(keyName.trim(), saveDir || undefined);
      setMessage({
        type: 'success',
        text: `密钥对 "${keyName}" 生成成功！`,
      });
      onKeyGenerated?.({
        name: result.name,
        private_key_path: result.private_key_path,
        public_key_path: result.public_key_path,
      });
      setKeyName('');
    } catch (error) {
      setMessage({
        type: 'error',
        text: `生成密钥失败: ${error}`,
      });
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card elevation="sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
              <Icon name="Shield" size="lg" color="primary" className="text-purple-500 dark:text-purple-400" />
            </div>
            <div>
              <CardTitle>生成 RSA 密钥对</CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                创建用于加密解密的公钥和私钥
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Form Card */}
      <Card>
        <CardContent className="space-y-4">
          {/* Key Name Input */}
          <Input
            label="密钥名称"
            placeholder="例如: my-key"
            value={keyName}
            onChange={(e) => setKeyName(e.target.value)}
            disabled={isGenerating}
            leftIcon={<Icon name="Key" size="sm" color="neutral" />}
          />

          {/* Save Directory */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              保存目录
            </label>
            <div className="flex items-center gap-2">
              <div className="flex-1 px-3 py-2.5 text-sm bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-600 dark:text-slate-400 truncate flex items-center gap-2">
                <Icon name="Folder" size="sm" color="neutral" />
                <span>{getDirName()}</span>
              </div>
              <Button
                variant="secondary"
                size="md"
                onClick={handleSelectDirectory}
                leftIcon={<Icon name="FolderOpen" size="sm" color="neutral" />}
              >
                选择
              </Button>
            </div>
          </div>

          {/* Generate Button */}
          <Button
            variant="primary"
            fullWidth
            isLoading={isGenerating}
            onClick={handleGenerate}
            disabled={!keyName.trim()}
            leftIcon={!isGenerating && <Icon name="Plus" size="sm" />}
          >
            生成密钥对
          </Button>

          {/* Message */}
          {message && (
            <div className={`flex items-center gap-2 p-3 rounded-lg border ${
              message.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
            }`}>
              <Icon
                name={message.type === 'success' ? 'CheckCircle' : 'AlertCircle'}
                size="sm"
                color={message.type === 'success' ? 'success' : 'error'}
              />
              <span className={`text-sm ${
                message.type === 'success'
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-red-700 dark:text-red-300'
              }`}>
                {message.text}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
