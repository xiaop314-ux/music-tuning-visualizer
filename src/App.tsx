import React, { useEffect } from 'react';
import ControlPanel from './components/ControlPanel';
import TuningVisualizer from './components/TuningVisualizer';
import AudioPlayer from './components/AudioPlayer';
import { useTuningStore } from './store/tuningStore';

const App: React.FC = () => {
  const calculateFrequencies = useTuningStore(state => state.calculateFrequencies);

  useEffect(() => {
    // 初始化时计算频率数据
    calculateFrequencies();
  }, [calculateFrequencies]);

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <header className="bg-gray-800 shadow-sm border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-white">
              音乐律制可视化器
            </h1>
            <div className="text-sm text-gray-300">
              探索不同音乐律制的频率世界
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        <aside className="w-full md:w-80 bg-gray-800 border-r border-gray-700 flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <ControlPanel />
          </div>
          <div className="border-t border-gray-700">
            <AudioPlayer />
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6">
          <TuningVisualizer />
        </main>
      </div>
    </div>
  );
};

export default App;