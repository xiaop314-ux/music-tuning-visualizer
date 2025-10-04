# Web版本部署指南

## 🚀 快速部署选项

### 选项1：GitHub Pages (推荐)
**免费、简单、适合开源项目**

#### 部署步骤

1. **准备GitHub仓库**
```bash
# 初始化Git仓库
git init
git add .
git commit -m "Initial commit"

# 创建GitHub仓库并推送
git branch -M main
git remote add origin https://github.com/yourusername/music-tuning-visualizer-web.git
git push -u origin main
```

2. **配置GitHub Actions**
创建 `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: write
      id-token: write

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

3. **启用GitHub Pages**
- 进入仓库 Settings → Pages
- Source选择 "GitHub Actions"
- 等待部署完成

4. **访问应用**
```
https://yourusername.github.io/music-tuning-visualizer-web
```

---

### 选项2：Netlify部署
**自动部署、全球CDN、预览功能**

#### 部署步骤

1. **创建Netlify配置文件**
创建 `netlify.toml`:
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

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

2. **连接Netlify**
- 访问 [netlify.com](https://netlify.com)
- 选择 "New site from Git"
- 连接GitHub仓库
- 构建命令: `npm run build`
- 发布目录: `dist`

3. **自定义域名 (可选)**
- Netlify设置 → Domain management
- 添加自定义域名
- 配置DNS记录

4. **访问应用**
```
https://your-app-name.netlify.app
```

---

### 选项3：Vercel部署
**边缘计算、自动优化、分析工具**

#### 部署步骤

1. **创建Vercel配置文件**
创建 `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "functions": {},
  "env": {
    "NODE_VERSION": "18"
  }
}
```

2. **连接Vercel**
- 访问 [vercel.com](https://vercel.com)
- 导入GitHub仓库
- Vercel自动检测配置
- 点击部署

3. **访问应用**
```
https://your-app-name.vercel.app
```

---

## 🔧 生产环境配置

### 环境变量配置
创建 `.env.production`:
```env
VITE_APP_TITLE=音乐律制可视化器
VITE_APP_VERSION=1.0.0
VITE_APP_DESCRIPTION=探索不同音乐律制的频率世界
VITE_API_BASE_URL=/
```

### PWA配置
创建 `public/manifest.json`:
```json
{
  "name": "音乐律制可视化器",
  "short_name": "律制可视化",
  "description": "探索不同音乐律制的频率世界",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### SEO优化配置
更新 `public/index.html`:
```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="音乐律制可视化器 - 探索十二平均律、五声音阶、纯律、印度律制、阿拉伯律制的频率分布和音高关系" />
  <meta name="keywords" content="音乐律制,音律可视化,频率分析,音频播放,音乐理论" />
  <meta name="author" content="MPAI" />

  <!-- Open Graph -->
  <meta property="og:title" content="音乐律制可视化器" />
  <meta property="og:description" content="探索不同音乐律制的频率世界" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://your-domain.com" />
  <meta property="og:image" content="/og-image.png" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="音乐律制可视化器" />
  <meta name="twitter:description" content="探索不同音乐律制的频率世界" />
  <meta name="twitter:image" content="/twitter-image.png" />

  <title>音乐律制可视化器 - 探索音乐频率世界</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

---

## 📊 监控和分析

### Google Analytics集成
在 `src/main.tsx` 中添加:
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/globals.css'

// Google Analytics
import ReactGA from 'react-ga4'

const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX' // 替换为你的ID
ReactGA.initialize(GA_MEASUREMENT_ID)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 性能监控
创建 `src/utils/performance.ts`:
```typescript
export class PerformanceMonitor {
  static trackPageView(page: string) {
    if ('performance' in window) {
      performance.mark(`pageView-${page}`)
    }
  }

  static trackLoadTime() {
    if ('performance' in window) {
      window.addEventListener('load', () => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
        const loadTime = navigation.loadEventEnd - navigation.fetchStart
        console.log(`页面加载时间: ${loadTime}ms`)
      })
    }
  }

  static trackUserInteraction(action: string) {
    // 跟踪用户交互
    console.log(`用户操作: ${action}`)
  }
}
```

---

## 🔒 安全配置

### Content Security Policy
在 `vite.config.ts` 中添加:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
  },
  server: {
    headers: {
      'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
    }
  }
})
```

### HTTPS强制
在Netlify/Vercel设置中启用:
- 强制HTTPS重定向
- HSTS头设置
- 安全头配置

---

## 📈 性能优化

### 构建优化配置
更新 `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    })
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          d3: ['d3'],
          audio: ['@/utils/audio'],
        },
      },
    },
  },
})
```

### 图片优化
- 使用WebP格式图片
- 实现懒加载
- 压缩静态资源

---

## 🔄 持续集成/持续部署

### GitHub Actions完整配置
创建 `.github/workflows/ci-cd.yml`:
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v4

    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Run tests
      run: npm test

    - name: Run lint
      run: npm run lint

    - name: Type check
      run: npm run type-check

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
    - uses: actions/checkout@v4

    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Build
      run: npm run build

    - name: Upload build artifacts
      uses: actions/upload-artifact@v4
      with:
        name: build-artifacts
        path: dist/
        retention-days: 30

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
    - uses: actions/checkout@v4

    - name: Download build artifacts
      uses: actions/download-artifact@v4
      with:
        name: build-artifacts
        path: dist

    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

---

## 📱 移动端优化

### 响应式设计
在 `src/styles/globals.css` 中添加:
```css
/* 移动端优化 */
@media (max-width: 768px) {
  .main-layout {
    flex-direction: column;
  }

  .control-panel {
    width: 100%;
    max-height: 40vh;
  }

  .visualization-area {
    width: 100%;
    height: 60vh;
  }
}

/* 触摸优化 */
@media (hover: none) and (pointer: coarse) {
  .interactive-element {
    min-height: 44px;
    min-width: 44px;
  }
}
```

### PWA功能
创建 `src/sw.js` (Service Worker):
```javascript
const CACHE_NAME = 'music-tuning-v1'
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  )
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response
        }
        return fetch(event.request)
      })
  )
})
```

---

## 🎯 部署检查清单

### 部署前检查
- [ ] 所有功能测试通过
- [ ] 移动端适配完成
- [ ] 性能优化完成
- [ ] SEO配置完成
- [ ] 安全配置完成
- [ ] 错误处理完善

### 部署后验证
- [ ] 应用可正常访问
- [ ] 所有功能正常工作
- [ ] 移动端体验良好
- [ ] 加载性能达标
- [ ] 监控系统正常

### 后续维护
- [ ] 定期备份数据
- [ ] 监控性能指标
- [ ] 更新依赖版本
- [ ] 安全漏洞修复

---

## 📞 故障排除

### 常见问题

#### 1. 部署后空白页面
**原因**: 路由配置错误
**解决**: 确保所有路由都重定向到index.html

#### 2. 音频无法播放
**原因**: 浏览器音频策略
**解决**: 确保用户交互后再初始化音频

#### 3. Canvas渲染问题
**原因**: 设备像素比处理
**解决**: 正确设置Canvas尺寸和缩放

#### 4. 移动端触摸问题
**原因**: 触摸事件处理
**解决**: 实现正确的触摸事件监听

### 支持资源
- [Vite部署文档](https://vitejs.dev/guide/static-deploy.html)
- [GitHub Pages文档](https://docs.github.com/en/pages)
- [Netlify文档](https://docs.netlify.com)
- [Vercel文档](https://vercel.com/docs)

---

**部署完成！现在你的音乐律制可视化器已经可以在线访问了。** 🎉