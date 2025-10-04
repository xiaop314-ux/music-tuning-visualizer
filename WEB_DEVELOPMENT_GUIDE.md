# 音乐律制可视化器 - Web版本开发指南

## 🎯 项目概述

### 项目目标
将原有的Electron桌面应用完全移植为Web应用，提供跨平台、无需安装的音乐律制可视化体验。

### 核心功能
- 🎵 **5种音律系统**：十二平均律、五声音阶、纯律、印度律制、阿拉伯律制
- 📊 **交互式可视化**：Canvas绘制的频率分布图表
- 🔊 **音频播放**：Web Audio API实现的音阶播放
- 🎨 **专业界面**：响应式设计，支持桌面和移动设备
- 🌐 **在线部署**：静态网站，全球快速访问

## 🛠️ 技术架构

### 前端技术栈
```
React 18 + TypeScript
├── 状态管理: Zustand
├── 可视化: Canvas API + D3.js
├── 音频: Web Audio API
├── 样式: Tailwind CSS
├── 构建: Vite
└── 部署: GitHub Pages / Netlify
```

### 核心依赖
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "zustand": "^4.4.0",
  "d3": "^7.8.0",
  "tailwindcss": "^3.3.0",
  "vite": "^4.4.0",
  "@types/react": "^18.2.0",
  "@types/d3": "^7.4.0"
}
```

## 📁 项目结构

```
music-tuning-visualizer-web/
├── public/                    # 静态资源
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/           # React组件
│   │   ├── ControlPanel.tsx
│   │   ├── TuningVisualizer.tsx
│   │   ├── AudioPlayer.tsx
│   │   └── Layout/
│   ├── systems/             # 音律系统
│   │   ├── EqualTemperament.ts
│   │   ├── PentatonicScale.ts
│   │   ├── JustIntonation.ts
│   │   ├── IndianTuning.ts
│   │   └── ArabicTuning.ts
│   ├── utils/               # 工具函数
│   │   ├── audio.ts
│   │   ├── frequency.ts
│   │   └── math.ts
│   ├── store/               # 状态管理
│   │   └── tuningStore.ts
│   ├── types/               # TypeScript类型定义
│   │   └── index.ts
│   ├── styles/              # 样式文件
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🚀 开发环境搭建

### 1. 环境要求
- Node.js 16+
- npm 或 yarn
- 现代浏览器 (Chrome 80+, Firefox 75+, Safari 13+)

### 2. 初始化项目
```bash
# 创建新项目目录
mkdir music-tuning-visualizer-web
cd music-tuning-visualizer-web

# 初始化package.json
npm init -y

# 安装核心依赖
npm install react react-dom zustand d3
npm install -D vite @vitejs/plugin-react typescript @types/react @types/d3
npm install -D tailwindcss postcss autoprefixer

# 初始化Tailwind CSS
npx tailwindcss init -p
```

### 3. 配置文件

#### vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // 相对路径，便于GitHub Pages部署
  build: {
    outDir: 'dist',
    sourcemap: true
  },
  server: {
    port: 3000,
    open: true
  }
})
```

#### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        }
      }
    },
  },
  plugins: [],
}
```

## 🎵 核心功能实现

### 1. 音律系统架构

#### 基础接口定义
```typescript
// src/types/index.ts
export interface FrequencyPoint {
  frequency: number;
  noteName: string;
  ratio: number;
  cents: number;
}

export interface TuningSystem {
  name: string;
  description: string;
  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[];
}
```

#### 十二平均律实现
```typescript
// src/systems/EqualTemperament.ts
export class EqualTemperament implements TuningSystem {
  name = '十二平均律';
  description = '现代标准音律系统';

  calculateFrequencies(baseFreq: number, octaves: number): FrequencyPoint[] {
    const frequencies: FrequencyPoint[] = [];
    const semitoneRatio = Math.pow(2, 1 / 12);

    for (let octave = 0; octave < octaves; octave++) {
      for (let semitone = 0; semitone < 12; semitone++) {
        const freq = baseFreq * Math.pow(2, octave) * Math.pow(semitoneRatio, semitone);
        frequencies.push({
          frequency: freq,
          noteName: getWesternNoteName(semitone, octave),
          ratio: freq / baseFreq,
          cents: semitone * 100
        });
      }
    }
    return frequencies;
  }
}
```

### 2. 状态管理

```typescript
// src/store/tuningStore.ts
import { create } from 'zustand';

export interface TuningState {
  activeTuningSystems: string[];
  baseFrequency: number;
  octaveRange: number;
  displayMode: 'linear' | 'logarithmic';
  frequencyData: Record<string, FrequencyPoint[]>;

  // Actions
  toggleTuningSystem: (systemName: string) => void;
  setBaseFrequency: (frequency: number) => void;
  setOctaveRange: (range: number) => void;
  setDisplayMode: (mode: 'linear' | 'logarithmic') => void;
  calculateFrequencies: () => void;
}

export const useTuningStore = create<TuningState>((set, get) => ({
  activeTuningSystems: ['equal'],
  baseFrequency: 440,
  octaveRange: 2,
  displayMode: 'logarithmic',
  frequencyData: {},

  toggleTuningSystem: (systemName) => {
    set((state) => {
      const newActiveSystems = state.activeTuningSystems.includes(systemName)
        ? state.activeTuningSystems.filter(s => s !== systemName)
        : [...state.activeTuningSystems, systemName];
      return { activeTuningSystems: newActiveSystems };
    });
    get().calculateFrequencies();
  },

  // ... 其他actions
}));
```

### 3. 音频播放系统

```typescript
// src/utils/audio.ts
export class WebAudioPlayer {
  private audioContext: AudioContext | null = null;
  private currentOscillator: OscillatorNode | null = null;

  constructor() {
    this.initializeAudioContext();
  }

  playFrequency(frequency: number, duration: number = 1): void {
    if (!this.audioContext) return;

    this.stop();

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // 淡入淡出效果
    const now = this.audioContext.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration - 0.1);
    gainNode.gain.linearRampToValueAtTime(0, now + duration);

    oscillator.start(now);
    oscillator.stop(now + duration);

    this.currentOscillator = oscillator;
  }

  // ... 其他音频方法
}
```

### 4. 可视化组件

```typescript
// src/components/TuningVisualizer.tsx
import React, { useRef, useEffect } from 'react';
import { useTuningStore } from '../store/tuningStore';

export const TuningVisualizer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { frequencyData, displayMode } = useTuningStore();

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
  }, [frequencyData, displayMode]);

  const drawFrequencyChart = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // 绘制坐标轴、刻度、频率点等
    // 详细实现参考原始TuningVisualizer.tsx
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full border border-gray-200 rounded cursor-pointer"
    />
  );
};
```

## 📋 开发阶段规划

### 阶段1：基础架构 (1周)
- [ ] 项目初始化和配置
- [ ] 基础组件结构
- [ ] 状态管理实现
- [ ] 音律系统移植

### 阶段2：核心功能 (2周)
- [ ] Canvas可视化组件
- [ ] Web Audio API音频播放
- [ ] 交互功能（点击、悬停）
- [ ] 响应式设计

### 阶段3：优化完善 (1周)
- [ ] 性能优化
- [ ] 移动端适配
- [ ] 错误处理
- [ ] 用户体验优化

### 阶段4：部署发布 (0.5周)
- [ ] 构建优化
- [ ] 部署配置
- [ ] 文档完善

## 🌐 部署指南

### 1. GitHub Pages部署

#### 配置GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

#### package.json脚本
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### 2. Netlify部署

#### netlify.toml配置
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. Vercel部署

#### vercel.json配置
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "dist" }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

## 🎯 性能优化

### 1. 代码分割
```typescript
// 懒加载组件
const TuningVisualizer = lazy(() => import('./components/TuningVisualizer'));
const AudioPlayer = lazy(() => import('./components/AudioPlayer'));
```

### 2. Canvas优化
- 使用`requestAnimationFrame`进行动画
- 离屏Canvas缓存静态元素
- 合理使用`clearRect`避免过度重绘

### 3. 音频优化
- 预加载常用音频
- 使用AudioWorklet处理复杂音频
- 合理管理AudioContext生命周期

## 🔧 浏览器兼容性

### 支持的浏览器
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### 功能检测
```typescript
// 检测Web Audio API支持
const isWebAudioSupported = !!(window.AudioContext || (window as any).webkitAudioContext);

// 检测Canvas支持
const isCanvasSupported = !!document.createElement('canvas').getContext;
```

## 📞 开发注意事项

### 1. 音频权限
- 用户交互后才能播放音频
- 处理浏览器自动播放策略
- 提供音频状态反馈

### 2. 移动端适配
- 触摸事件处理
- 响应式Canvas尺寸
- 移动端友好的交互设计

### 3. 可访问性
- 键盘导航支持
- 屏幕阅读器兼容
- 高对比度模式支持

## 🚀 快速开始

1. **克隆项目**
```bash
git clone <repository-url>
cd music-tuning-visualizer-web
```

2. **安装依赖**
```bash
npm install
```

3. **开发模式**
```bash
npm run dev
```

4. **构建生产版本**
```bash
npm run build
```

5. **部署**
```bash
npm run deploy
```

---

**开发团队**: MPAI
**技术栈**: React + TypeScript + Vite + Tailwind CSS
**部署平台**: GitHub Pages / Netlify / Vercel
**目标**: 打造全球最专业的在线音乐律制可视化工具