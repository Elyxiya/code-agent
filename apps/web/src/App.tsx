import { useState, useEffect } from 'react';
import { version as coreVersion } from '@code-agent/core';
import { version as skillsVersion } from '@code-agent/skills';

function App() {
  const [status, setStatus] = useState<'loading' | 'ready'>('loading');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('ready');
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="text-center space-y-6">
        <div className="w-20 h-20 mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-3xl">🤖</span>
        </div>

        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Code Agent
        </h1>

        <div className="flex items-center justify-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              status === 'ready' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
            }`}
          />
          <span className="text-gray-600">
            {status === 'ready' ? 'Ready to assist' : 'Initializing...'}
          </span>
        </div>

        <div className="pt-4 text-sm text-gray-400 space-x-4">
          <span>Core: v{coreVersion}</span>
          <span>•</span>
          <span>Skills: v{skillsVersion}</span>
        </div>

        <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-md mx-auto">
          <p className="text-gray-500 text-sm">
            🚧 聊天界面开发中... <br />
            后续阶段将集成 Agent 对话功能
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
