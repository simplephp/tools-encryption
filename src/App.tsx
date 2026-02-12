import React, { useState } from 'react';
import { Icon } from './components/ui/Icon';
import { KeyGenerator } from './components/KeyGenerator';
import { TextEncryptor } from './components/TextEncryptor';
import { BatchEncryptor } from './components/BatchEncryptor';
import { PasswordGenerator } from './components/PasswordGenerator';
import { Settings } from './components/Settings';
import { getKeysDirectory } from './lib/tauri';
import { cn } from './lib/theme';

type Tab = 'keys' | 'text' | 'batch' | 'password' | 'settings';

interface KeyInfo {
  name: string;
  private_key_path: string;
  public_key_path: string;
}

// Tab configuration with icon names from Lucide
const tabs: { id: Tab; name: string; icon: 'Lock' | 'Key' | 'Shield' | 'Layers' | 'Settings' }[] = [
  { id: 'text', name: '文本加解密', icon: 'Lock' },
  { id: 'password', name: '密码生成', icon: 'Key' },
  { id: 'keys', name: '密钥管理', icon: 'Shield' },
  { id: 'batch', name: '批量处理', icon: 'Layers' },
  { id: 'settings', name: '设置', icon: 'Settings' },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('text');
  const [keysDir, setKeysDir] = useState<string>('');

  React.useEffect(() => {
    getKeysDirectory().then(setKeysDir).catch(console.error);
  }, []);

  const handleKeyGenerated = (keyInfo: KeyInfo) => {
    console.log('Key generated:', keyInfo);
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sidebar - increased width and improved spacing */}
      <aside className="w-56 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shrink-0">
              <Icon name="Lock" size="sm" color="inherit" className="text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">加密工具</h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">桌面安全工具</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-3 space-y-1" role="navigation" aria-label="Main navigation">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150',
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'
              )}
            >
              <Icon
                name={tab.icon}
                size="base"
                color={activeTab === tab.id ? 'inherit' : 'neutral'}
                className={activeTab === tab.id ? 'text-white' : ''}
              />
              <span className="text-sm font-medium">{tab.name}</span>
            </button>
          ))}
        </nav>

        {/* Bottom Info */}
        {keysDir && (
          <div className="p-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <Icon name="Folder" size="xs" color="neutral" />
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {keysDir}
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 max-w-4xl mx-auto">
          {activeTab === 'keys' && <KeyGenerator onKeyGenerated={handleKeyGenerated} />}
          {activeTab === 'text' && <TextEncryptor />}
          {activeTab === 'password' && <PasswordGenerator />}
          {activeTab === 'batch' && <BatchEncryptor />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>
    </div>
  );
}

export default App;
