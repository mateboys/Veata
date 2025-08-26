# Veata
基于Vue3的web组件库

## 安装

```bash
npm i veata
```

## 使用（按需/全量）

按需注册：
```js
// 2025-08-26 示例
import { createApp } from 'vue'
import App from './App.vue'
import { VeButton } from 'veata'
import 'veata/dist/style.css'

createApp(App).component('ve-button', VeButton).mount('#app')
```

全量注册：
```js
// 2025-08-26 示例
import { createApp } from 'vue'
import App from './App.vue'
import Veata from 'veata'
import 'veata/dist/style.css'

createApp(App).use(Veata).mount('#app')
```

## 本地开发

```bash
npm run dev
```

## 构建库

```bash
npm run build
```

产物位于 `dist/`：
- `veata.es.js`（ESM）
- `veata.umd.js`（UMD）

