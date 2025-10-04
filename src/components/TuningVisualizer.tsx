import React, { useRef, useEffect, useCallback } from 'react';
import { useTuningStore } from '../store/tuningStore';
import { WebAudioPlayer } from '../utils/audio';

const TuningVisualizer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    frequencyData,
    displayMode,
    selectedNote,
    setSelectedNote
  } = useTuningStore();

  const audioPlayerRef = useRef<WebAudioPlayer>(new WebAudioPlayer());

  // 颜色映射
  const systemColors = {
    equal: '#3b82f6',
    pentatonic: '#10b981',
    just: '#f59e0b',
    indian: '#8b5cf6',
    arabic: '#ef4444'
  };

  const systemNames = {
    equal: '十二平均律',
    pentatonic: '五声音阶',
    just: '纯律',
    indian: '印度律制',
    arabic: '阿拉伯律制'
  };

  const drawFrequencyChart = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // 清除画布
    ctx.clearRect(0, 0, width, height);

    const margin = { top: 60, right: 80, bottom: 80, left: 80 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    // 绘制深色背景
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, width, height);

    // 绘制图表区域背景
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(margin.left, margin.top, chartWidth, chartHeight);

    // 收集所有频率数据
    const allFrequencies: number[] = [];
    Object.values(frequencyData).forEach(systemData => {
      systemData.forEach(point => {
        allFrequencies.push(point.frequency);
      });
    });

    if (allFrequencies.length === 0) {
      // 没有数据时显示提示
      ctx.fillStyle = '#9ca3af';
      ctx.font = '16px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('请选择音律系统开始可视化', width / 2, height / 2);
      return;
    }

    // 计算频率范围 - 以中央C (261.63Hz) 为中心
    const middleCFrequency = 261.63; // 中央C频率
    const freqRange = 1500; // 频率显示范围
    const minFreq = Math.max(27.5, middleCFrequency - freqRange / 2); // 钢琴最低音A0
    const maxFreq = Math.min(4186, middleCFrequency + freqRange / 2); // 钢琴最高音C8

    // 频率转坐标函数
    const getXPosition = (frequency: number): number => {
      if (displayMode === 'logarithmic') {
        const logMin = Math.log10(minFreq);
        const logMax = Math.log10(maxFreq);
        const logFreq = Math.log10(frequency);
        return margin.left + ((logFreq - logMin) / (logMax - logMin)) * chartWidth;
      } else {
        return margin.left + ((frequency - minFreq) / (maxFreq - minFreq)) * chartWidth;
      }
    };

    // 绘制频率刻度线和标签
    ctx.fillStyle = '#e5e7eb';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';

    // 动态频率刻度范围
    const frequencyTicks = [];
    const step = 100;
    for (let freq = Math.ceil(minFreq / step) * step; freq <= maxFreq; freq += step) {
      frequencyTicks.push(freq);
    }

    frequencyTicks.forEach(freq => {
      if (freq >= minFreq && freq <= maxFreq) {
        const x = getXPosition(freq);

        // 绘制主要刻度线
        ctx.beginPath();
        ctx.moveTo(x, margin.top);
        ctx.lineTo(x, margin.top + chartHeight);
        ctx.strokeStyle = '#374151';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 绘制刻度标签
        ctx.fillStyle = '#9ca3af';
        ctx.fillText(`${freq}Hz`, x, margin.top + chartHeight + 20);
      }
    });

    // 绘制系统标签和频率点
    const systemEntries = Object.entries(frequencyData);
    const systemSpacing = 50; // 轻微增大系统间距
    // 纵向居中显示律轴
    const totalHeight = systemEntries.length * systemSpacing;
    const startY = margin.top + (chartHeight - totalHeight) / 2;

    systemEntries.forEach(([systemId, systemData], systemIndex) => {
      const yBase = startY + systemIndex * systemSpacing;

      // 绘制律轴横线
      ctx.beginPath();
      ctx.moveTo(margin.left, yBase);
      ctx.lineTo(margin.left + chartWidth, yBase);
      ctx.strokeStyle = '#4b5563';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 绘制系统名称
      ctx.fillStyle = systemColors[systemId as keyof typeof systemColors] || '#9ca3af';
      ctx.font = '16px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(systemNames[systemId as keyof typeof systemNames] || systemId, margin.left - 80, yBase + 5);

      // 绘制频率点
      systemData.forEach(point => {
        const x = getXPosition(point.frequency);
        const isSelected = selectedNote && selectedNote.frequency === point.frequency && selectedNote.noteName === point.noteName;

        // 绘制频率点
        ctx.beginPath();
        ctx.arc(x, yBase, isSelected ? 8 : 6, 0, 2 * Math.PI);
        ctx.fillStyle = systemColors[systemId as keyof typeof systemColors] || '#9ca3af';
        ctx.fill();

        // 选中状态边框
        if (isSelected) {
          ctx.beginPath();
          ctx.arc(x, yBase, 10, 0, 2 * Math.PI);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // 绘制音名标签
        ctx.fillStyle = '#e5e7eb';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(point.noteName, x, yBase - 15);
      });
    });

    // 绘制坐标轴标题
    ctx.fillStyle = '#e5e7eb';
    ctx.font = '14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('频率 (Hz)', width / 2, height - 20);

  }, [frequencyData, displayMode, selectedNote]);

  const handleCanvasClick = useCallback(async (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const margin = { top: 40, right: 80, bottom: 80, left: 80 };
    const chartWidth = canvas.width - margin.left - margin.right;

    // 收集所有频率数据
    const allFrequencies: { point: any; systemId: string }[] = [];
    Object.entries(frequencyData).forEach(([systemId, systemData]) => {
      systemData.forEach(point => {
        allFrequencies.push({ point, systemId });
      });
    });

    if (allFrequencies.length === 0) return;

    // 使用动态的频率范围
    const middleCFrequency = 261.63; // 中央C频率
    const freqRange = 1500; // 频率显示范围
    const minFreq = Math.max(27.5, middleCFrequency - freqRange / 2); // 钢琴最低音A0
    const maxFreq = Math.min(4186, middleCFrequency + freqRange / 2); // 钢琴最高音C8

    // 频率转坐标函数
    const getXPosition = (frequency: number): number => {
      if (displayMode === 'logarithmic') {
        const logMin = Math.log10(minFreq);
        const logMax = Math.log10(maxFreq);
        const logFreq = Math.log10(frequency);
        return margin.left + ((logFreq - logMin) / (logMax - logMin)) * chartWidth;
      } else {
        return margin.left + ((frequency - minFreq) / (maxFreq - minFreq)) * chartWidth;
      }
    };

    // 检查点击位置
    const systemEntries = Object.entries(frequencyData);
    const systemSpacing = 50;
    // 纵向居中显示律轴
    const totalHeight = systemEntries.length * systemSpacing;
    const startY = margin.top + (chartHeight - totalHeight) / 2;

    for (const [, systemData] of systemEntries) {
      for (let systemIndex = 0; systemIndex < systemEntries.length; systemIndex++) {
        const yBase = startY + systemIndex * systemSpacing;

        for (const point of systemData) {
          const pointX = getXPosition(point.frequency);
          const distance = Math.sqrt(Math.pow(x - pointX, 2) + Math.pow(y - yBase, 2));

          if (distance <= 10) {
            // 点击到频率点
            setSelectedNote(point);
            await audioPlayerRef.current.playFrequency(point.frequency);
            return;
          }
        }
      }
    }
  }, [frequencyData, displayMode, setSelectedNote]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置Canvas尺寸
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // 绘制频率图表
    drawFrequencyChart(ctx, rect.width, rect.height);
  }, [drawFrequencyChart]);

  // 监听窗口大小变化
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      drawFrequencyChart(ctx, rect.width, rect.height);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrequencyChart]);

  return (
    <div className="w-full h-full">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full border border-gray-700 rounded-lg cursor-pointer"
        style={{ minHeight: '400px' }}
      />
    </div>
  );
};

export default TuningVisualizer;