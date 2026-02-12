import React, { useState, useEffect } from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import {
  generatePasswords,
  savePasswordWithNote,
  listSavedPasswords,
  getPasswordsDirectory,
  savePasswordsDirPreference,
  loadPasswordsDirPreference,
  type SavedPassword
} from '../lib/tauri';

interface CharType {
  key: 'digits' | 'lowercase' | 'uppercase' | 'special';
  label: string;
  chars: string;
  defaultChecked: boolean;
}

const CHAR_TYPES: CharType[] = [
  { key: 'digits', label: '数字', chars: '【0123456789】', defaultChecked: true },
  { key: 'lowercase', label: '小写', chars: '【abcdefghijklmnopqrstuvwxyz】', defaultChecked: true },
  { key: 'uppercase', label: '大写', chars: '【ABCDEFGHIJKLMNOPQRSTUVWXYZ】', defaultChecked: true },
  { key: 'special', label: '符号', chars: '【~!@#$%^&*()\\-_=+|;:\'",\'<>/?】', defaultChecked: false },
];

export const PasswordGenerator: React.FC = () => {
  const [length, setLength] = useState(16);
  const [customLength, setCustomLength] = useState('');
  const [isCustomLength, setIsCustomLength] = useState(false);
  const [count, setCount] = useState(1);
  const [charTypes, setCharTypes] = useState({
    digits: true,
    lowercase: true,
    uppercase: true,
    special: false,
  });
  const [passwords, setPasswords] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [savedPasswords, setSavedPasswords] = useState<SavedPassword[]>([]);
  const [saveDir, setSaveDir] = useState('');
  const [showSaved, setShowSaved] = useState(false);
  const [savingIndex, setSavingIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const [defaultDir, prefDir] = await Promise.all([
        getPasswordsDirectory(),
        loadPasswordsDirPreference(),
      ]);
      const currentDir = prefDir || defaultDir;
      setSaveDir(currentDir);
      // Load passwords from the current directory
      const saved = await listSavedPasswords(currentDir);
      setSavedPasswords(saved);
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
        await savePasswordsDirPreference(selected);
        const saved = await listSavedPasswords(selected);
        setSavedPasswords(saved);
      }
    } catch (err) {
      console.error('Failed to select directory:', err);
    }
  };

  const handleGenerate = async () => {
    if (!Object.values(charTypes).some(v => v)) {
      setError('请至少选择一种字符类型');
      return;
    }

    const actualLength = isCustomLength && customLength ? parseInt(customLength) : length;
    if (actualLength < 1 || actualLength > 1024) {
      setError('密码长度必须在 1 到 1024 之间');
      return;
    }
    if (count < 1 || count > 100) {
      setError('生成数量必须在 1 到 100 之间');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setPasswords([]);
    setNotes({});

    try {
      const results = await generatePasswords(
        actualLength,
        count,
        charTypes.digits,
        charTypes.lowercase,
        charTypes.uppercase,
        charTypes.special
      );
      setPasswords(results);
    } catch (err) {
      setError(`生成失败: ${err}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (password: string, index: number) => {
    try {
      await navigator.clipboard.writeText(password);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  const handleCopyAll = async () => {
    try {
      const allPasswords = passwords.join('\n');
      await navigator.clipboard.writeText(allPasswords);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  const handleSave = async (password: string, index: number) => {
    const note = notes[index] || `密码 ${new Date().toLocaleString('zh-CN')}`;
    setSavingIndex(index);

    try {
      await savePasswordWithNote(note, password, saveDir);
      const saved = await listSavedPasswords(saveDir);
      setSavedPasswords(saved);
      setNotes({ ...notes, [index]: '' });
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch (err) {
      setError(`保存失败: ${err}`);
    } finally {
      setSavingIndex(null);
    }
  };

  const getActualLength = () => {
    return isCustomLength && customLength ? parseInt(customLength) : length;
  };

  const getDirName = () => {
    if (saveDir.includes('/.tools-encryption/passwords')) return '默认位置';
    return saveDir.split('/').pop() || saveDir;
  };

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card elevation="sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                <Icon name="Key" size="lg" color="success" />
              </div>
              <div>
                <CardTitle>密码生成器</CardTitle>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  生成安全的随机密码
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSaved(!showSaved)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
            >
              <Icon name="Archive" size="sm" color="neutral" className={showSaved ? 'text-emerald-500' : ''} />
              已保存 ({savedPasswords.length})
            </button>
          </div>
        </CardHeader>
      </Card>

      {/* Saved Passwords Card */}
      {showSaved && (
        <Card elevation="sm">
          <CardContent className="pt-4">
            {/* Header with count and directory */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {savedPasswords.length} 个已保存
                {savedPasswords.length > 20 && ' (显示最新 20 条)'}
              </span>
              <button
                onClick={handleSelectDirectory}
                className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1.5"
              >
                <Icon name="Folder" size="xs" color="primary" />
                {getDirName()}
              </button>
            </div>

            {/* Search Bar */}
            {savedPasswords.length > 0 && (
              <div className="mb-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="搜索备注..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="Search" size="sm" color="neutral" />
                  </div>
                </div>
              </div>
            )}

            {savedPasswords.length === 0 ? (
              <p className="text-center text-sm text-slate-400 py-4">暂无保存的密码</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {(() => {
                  // Filter by search query
                  let filtered = savedPasswords;
                  if (searchQuery.trim()) {
                    filtered = savedPasswords.filter(p =>
                      p.note.toLowerCase().includes(searchQuery.toLowerCase())
                    );
                  }
                  // Show only latest 20
                  const displayList = filtered.slice(-20);
                  return displayList;
                })().map((item) => {
                  const index = savedPasswords.indexOf(item);
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg group"
                    >
                      <Icon name="FileText" size="sm" color="neutral" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
                          {item.note}
                        </p>
                        <code className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {item.password.slice(0, 20)}{item.password.length > 20 ? '...' : ''}
                        </code>
                      </div>
                      <button
                        onClick={() => handleCopy(item.password, index)}
                        className="opacity-0 group-hover:opacity-100 px-3 py-1.5 text-xs text-emerald-600 font-medium bg-emerald-50 dark:bg-emerald-900/20 rounded-lg transition-opacity"
                      >
                        复制
                      </button>
                    </div>
                  );
                })}
                {(() => {
                  const filtered = searchQuery.trim()
                    ? savedPasswords.filter(p =>
                        p.note.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                    : savedPasswords;
                  const displayList = filtered.slice(-20);
                  if (searchQuery.trim() && filtered.length === 0) {
                    return (
                      <p className="text-center text-sm text-slate-400 py-4">未找到匹配的密码</p>
                    );
                  }
                  if (displayList.length === 0 && savedPasswords.length > 0) {
                    return (
                      <p className="text-center text-sm text-slate-400 py-4">
                        尝试调整搜索关键词
                      </p>
                    );
                  }
                  return null;
                })()}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Settings Card */}
      <Card>
        <CardContent className="space-y-4 pt-4">
          {/* Length and Count */}
          <div className="grid grid-cols-2 gap-4">
            {/* Password Length */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">密码长度</label>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isCustomLength}
                      onChange={(e) => setIsCustomLength(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="text-xs text-slate-500">自定义</span>
                  </label>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {getActualLength()}
                  </span>
                </div>
              </div>
              {!isCustomLength ? (
                <input
                  type="range"
                  min="4"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              ) : (
                <Input
                  type="number"
                  min="1"
                  max="1024"
                  value={customLength}
                  onChange={(e) => setCustomLength(e.target.value)}
                  placeholder="1-1024"
                  size="sm"
                />
              )}
            </div>

            {/* Generate Count */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">生成数量</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCount(Math.max(1, count - 1))}
                  className="w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Icon name="Minus" size="sm" color="neutral" />
                </button>
                <Input
                  type="number"
                  min="1"
                  max="100"
                  value={count}
                  onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
                  className="text-center font-semibold"
                />
                <button
                  onClick={() => setCount(Math.min(100, count + 1))}
                  className="w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Icon name="Plus" size="sm" color="neutral" />
                </button>
              </div>
            </div>
          </div>

          {/* Character Types */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">字符类型</label>
            <div className="space-y-2">
              {CHAR_TYPES.map((type) => (
                <label
                  key={type.key}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                    charTypes[type.key]
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 ring-1 ring-emerald-500'
                      : 'bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={charTypes[type.key]}
                    onChange={(e) => setCharTypes({ ...charTypes, [type.key]: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
                  />
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-8">
                      {type.label}
                    </span>
                    <code className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate">
                      {type.chars}
                    </code>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <Button
            variant="success"
            fullWidth
            isLoading={isGenerating}
            onClick={handleGenerate}
            leftIcon={!isGenerating && <Icon name="RefreshCw" size="sm" />}
          >
            生成 {count} 个密码
          </Button>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <Icon name="AlertCircle" size="sm" color="error" />
              <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generated Results Card */}
      {passwords.length > 0 && (
        <Card>
          <CardContent className="space-y-3 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                生成结果 ({passwords.length} 个)
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyAll}
                leftIcon={<Icon name="Copy" size="sm" />}
              >
                复制全部
              </Button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {passwords.map((password, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 flex items-center justify-center bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg text-sm font-bold">
                      {index + 1}
                    </span>
                    <code className="flex-1 font-mono text-sm text-slate-800 dark:text-slate-200 break-all">
                      {password}
                    </code>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleCopy(password, index)}
                    >
                      {copiedIndex === index ? (
                        <>
                          <Icon name="CheckCircle" size="sm" color="success" />
                          <span>已复制</span>
                        </>
                      ) : (
                        <>
                          <Icon name="Copy" size="sm" color="neutral" />
                          <span>复制</span>
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Note and Save */}
                  <div className="flex items-center gap-2 pl-10">
                    <Input
                      type="text"
                      value={notes[index] || ''}
                      onChange={(e) => setNotes({ ...notes, [index]: e.target.value })}
                      placeholder="备注: 我的blog密码"
                      className="flex-1"
                      size="sm"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleSave(password, index)}
                      isLoading={savingIndex === index}
                      leftIcon={savingIndex !== index && <Icon name="Save" size="sm" />}
                    >
                      保存
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
