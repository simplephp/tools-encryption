import React, { useState, useEffect } from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import {
  getKeysDirectory,
  saveKeysDirPreference,
  loadKeysDirPreference,
  getPasswordsDirectory,
  savePasswordsDirPreference,
  loadPasswordsDirPreference,
} from '../lib/tauri';

interface DirectorySetting {
  id: string;
  name: string;
  description: string;
  icon: 'Key' | 'Shield' | 'Folder';
  currentDir: string;
  defaultDir: string;
  isCustom: boolean;
}

export const Settings: React.FC = () => {
  const [directories, setDirectories] = useState<DirectorySetting[]>([
    {
      id: 'keys',
      name: '密钥目录',
      description: 'RSA 密钥对的保存位置',
      icon: 'Shield',
      currentDir: '',
      defaultDir: '',
      isCustom: false,
    },
    {
      id: 'passwords',
      name: '密码目录',
      description: '保存的密码存储位置',
      icon: 'Key',
      currentDir: '',
      defaultDir: '',
      isCustom: false,
    },
  ]);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Load all directory settings on mount
  useEffect(() => {
    loadAllDirectories();
  }, []);

  const loadAllDirectories = async () => {
    try {
      const [keysDefault, keysPref, passwordsDefault, passwordsPref] = await Promise.all([
        getKeysDirectory(),
        loadKeysDirPreference(),
        getPasswordsDirectory(),
        loadPasswordsDirPreference(),
      ]);

      setDirectories([
        {
          id: 'keys',
          name: '密钥目录',
          description: 'RSA 密钥对的保存位置',
          icon: 'Shield',
          currentDir: keysPref || keysDefault,
          defaultDir: keysDefault,
          isCustom: !!keysPref,
        },
        {
          id: 'passwords',
          name: '密码目录',
          description: '保存的密码存储位置',
          icon: 'Key',
          currentDir: passwordsPref || passwordsDefault,
          defaultDir: passwordsDefault,
          isCustom: !!passwordsPref,
        },
      ]);
    } catch (err) {
      console.error('Failed to load directories:', err);
    }
  };

  const handleSelectDirectory = async (id: string) => {
    try {
      const selected = await open({
        directory: true,
        multiple: false,
      });

      if (selected && typeof selected === 'string') {
        if (id === 'keys') {
          await saveKeysDirPreference(selected);
        } else if (id === 'passwords') {
          await savePasswordsDirPreference(selected);
        }

        setMessage({ type: 'success', text: `${id === 'keys' ? '密钥' : '密码'}目录已更新` });
        await loadAllDirectories();
      }
    } catch (err) {
      setMessage({ type: 'error', text: `目录选择失败: ${err}` });
    }

    // Auto-hide message after 3 seconds
    setTimeout(() => setMessage(null), 3000);
  };

  const handleResetToDefault = async (id: string) => {
    try {
      // To reset, we set the directory to the default path
      if (id === 'keys') {
        const defaultDir = await getKeysDirectory();
        await saveKeysDirPreference(defaultDir);
      } else if (id === 'passwords') {
        const defaultDir = await getPasswordsDirectory();
        await savePasswordsDirPreference(defaultDir);
      }

      setMessage({ type: 'success', text: '已重置为默认目录' });
      await loadAllDirectories();
    } catch (err) {
      setMessage({ type: 'error', text: `重置失败: ${err}` });
    }

    setTimeout(() => setMessage(null), 3000);
  };

  const handleOpenDirectory = async (dirPath: string) => {
    try {
      // Use opener plugin to reveal directory in Finder/File Explorer
      const { revealItemInDir } = await import('@tauri-apps/plugin-opener');
      await revealItemInDir(dirPath);
    } catch (err) {
      setMessage({ type: 'error', text: `无法打开目录: ${err}` });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const getDirDisplayName = (dir: DirectorySetting) => {
    if (dir.currentDir.includes('/.tools-encryption/keys')) {
      return '默认位置 (~/.tools-encryption/keys)';
    }
    if (dir.currentDir.includes('/.tools-encryption/passwords')) {
      return '默认位置 (~/.tools-encryption/passwords)';
    }
    if (dir.currentDir.includes('/.tools-encryption')) {
      return '应用目录';
    }
    return dir.currentDir.split('/').pop() || dir.currentDir;
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card elevation="sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Icon name="Settings" size="lg" color="neutral" />
            </div>
            <div>
              <CardTitle>应用设置</CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                管理密钥和密码的保存目录
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Directory Settings */}
      {directories.map((dir) => (
        <Card key={dir.id}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Icon name={dir.icon} size="sm" color="primary" />
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {dir.name}
                  </h3>
                  {dir.isCustom && (
                    <Badge size="xs" variant="primary">自定义</Badge>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {dir.description}
                </p>

                {/* Current Directory */}
                <div className="mb-3">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
                    当前目录
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 px-3 py-2 text-sm bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 truncate">
                      {getDirDisplayName(dir)}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleOpenDirectory(dir.currentDir)}
                      leftIcon={<Icon name="FolderOpen" size="xs" color="neutral" />}
                    >
                      打开
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleSelectDirectory(dir.id)}
                    leftIcon={<Icon name="Folder" size="xs" color="neutral" />}
                  >
                    选择目录
                  </Button>
                  {dir.isCustom && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleResetToDefault(dir.id)}
                      leftIcon={<Icon name="RefreshCw" size="xs" color="neutral" />}
                    >
                      重置为默认
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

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
    </div>
  );
};
