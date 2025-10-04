import React, { useState, useRef } from 'react';
import { useTuningStore } from '../store/tuningStore';
import { WebAudioPlayer } from '../utils/audio';

const AudioPlayer: React.FC = () => {
  const { selectedNote, frequencyData } = useTuningStore();
  const [waveType, setWaveType] = useState<OscillatorType>('sine');
  const [isPlayingScale, setIsPlayingScale] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState<string>('');
  const audioPlayerRef = useRef<WebAudioPlayer>(new WebAudioPlayer());

  const playSelectedNote = async () => {
    if (selectedNote) {
      await audioPlayerRef.current.playFrequency(selectedNote.frequency, 1, waveType);
    }
  };

  const playScale = async () => {
    if (Object.keys(frequencyData).length === 0) return;

    setIsPlayingScale(true);

    // 获取选中的系统或第一个系统的频率数据
    const systemToPlay = selectedSystem || Object.keys(frequencyData)[0];
    const systemData = frequencyData[systemToPlay];

    if (!systemData || systemData.length === 0) {
      setIsPlayingScale(false);
      return;
    }

    const frequencies = systemData.map(point => point.frequency);
    await audioPlayerRef.current.playScale(frequencies, 0.3);

    // 播放完成后重置状态
    setTimeout(() => {
      setIsPlayingScale(false);
    }, frequencies.length * 300 + 100);
  };

  const stopAudio = () => {
    audioPlayerRef.current.stopScale();
    setIsPlayingScale(false);
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">音频控制</h2>

      {/* 选中音符信息 */}
      {selectedNote && (
        <div className="bg-primary-900 border border-primary-700 rounded-lg p-3">
          <div className="text-sm font-medium text-primary-100">
            选中音符: {selectedNote.noteName}
          </div>
          <div className="text-xs text-primary-300 mt-1">
            频率: {selectedNote.frequency.toFixed(2)} Hz
          </div>
          <div className="text-xs text-primary-300">
            音分: {selectedNote.cents.toFixed(1)} cents
          </div>
        </div>
      )}

      {/* 波形选择 */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-2">
          波形类型
        </label>
        <select
          value={waveType}
          onChange={(e) => setWaveType(e.target.value as OscillatorType)}
          className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
        >
          <option value="sine">正弦波</option>
          <option value="square">方波</option>
          <option value="sawtooth">锯齿波</option>
          <option value="triangle">三角波</option>
        </select>
      </div>

      {/* 音阶选择 */}
      {Object.keys(frequencyData).length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            音阶系统
          </label>
          <select
            value={selectedSystem}
            onChange={(e) => setSelectedSystem(e.target.value)}
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
          >
            <option value="">选择音律系统</option>
            {Object.keys(frequencyData).map(systemId => (
              <option key={systemId} value={systemId}>
                {systemId === 'equal' ? '十二平均律' :
                 systemId === 'pentatonic' ? '五声音阶' :
                 systemId === 'just' ? '纯律' :
                 systemId === 'indian' ? '印度律制' :
                 systemId === 'arabic' ? '阿拉伯律制' : systemId}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* 控制按钮 */}
      <div className="space-y-2">
        <button
          onClick={playSelectedNote}
          disabled={!selectedNote}
          className="w-full btn-primary disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
        >
          播放选中音符
        </button>

        <button
          onClick={playScale}
          disabled={Object.keys(frequencyData).length === 0 || isPlayingScale}
          className="w-full bg-gray-700 hover:bg-gray-600 text-gray-200 font-medium py-2 px-4 rounded-md transition-colors disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
        >
          {isPlayingScale ? '播放中...' : '播放音阶'}
        </button>

        <button
          onClick={stopAudio}
          className="w-full bg-gray-600 hover:bg-gray-500 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          停止播放
        </button>
      </div>

      {/* 音频状态 */}
      <div className="text-xs text-gray-400">
        <div>Web Audio API: {window.AudioContext ? '支持' : '不支持'}</div>
        <div>当前状态: {audioPlayerRef.current.isPlaying() ? '播放中' : '空闲'}</div>
      </div>
    </div>
  );
};

export default AudioPlayer;