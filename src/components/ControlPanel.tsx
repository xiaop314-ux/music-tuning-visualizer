import React from 'react';
import { useTuningStore } from '../store/tuningStore';

const ControlPanel: React.FC = () => {
  const {
    activeTuningSystems,
    baseFrequency,
    octaveRange,
    displayMode,
    toggleTuningSystem,
    setBaseFrequency,
    setOctaveRange,
    setDisplayMode
  } = useTuningStore();

  const tuningSystems = [
    { id: 'equal', name: '十二平均律', description: '现代标准音律系统' },
    { id: 'pentatonic', name: '五声音阶', description: '中国传统音律系统' },
    { id: 'just', name: '纯律', description: '基于简单整数比' },
    { id: 'indian', name: '印度律制', description: '22什鲁蒂系统' },
    { id: 'arabic', name: '阿拉伯律制', description: '四分之一音系统' }
  ];

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">音律系统</h2>
        <div className="space-y-3">
          {tuningSystems.map((system) => (
            <label key={system.id} className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={activeTuningSystems.includes(system.id)}
                onChange={() => toggleTuningSystem(system.id as any)}
                className="mt-1 text-primary-600 focus:ring-primary-500 bg-gray-700 border-gray-600"
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">
                  {system.name}
                </div>
                <div className="text-xs text-gray-300">
                  {system.description}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-4">基础设置</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              基准频率: {baseFrequency} Hz
            </label>
            <input
              type="range"
              min="220"
              max="880"
              step="1"
              value={baseFrequency}
              onChange={(e) => setBaseFrequency(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-dark"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>220 Hz</span>
              <span>440 Hz</span>
              <span>880 Hz</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              八度范围: {octaveRange}
            </label>
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              value={octaveRange}
              onChange={(e) => setOctaveRange(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-dark"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-4">显示模式</h2>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="displayMode"
              value="logarithmic"
              checked={displayMode === 'logarithmic'}
              onChange={() => setDisplayMode('logarithmic')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-200">对数显示</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="displayMode"
              value="linear"
              checked={displayMode === 'linear'}
              onChange={() => setDisplayMode('linear')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-200">线性显示</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;