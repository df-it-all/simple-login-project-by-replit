# Vanilla JS 登入系統 - Replit 專案資訊

## 專案概述

這是一個使用 Vanilla JavaScript + SCSS + Vite 建立的前端登入系統專案。本專案展示了如何在不使用任何前端框架的情況下，建立一個功能完整、結構清晰的單頁應用程式（SPA）。

---

## 專案資訊

- **專案名稱：** Vanilla JS 登入系統
- **版本：** 1.0.0
- **建立日期：** 2025-11-11
- **技術棧：** Vanilla JavaScript + SCSS + Vite
- **開發模式：** 前端專案（無後端）

---

## 核心功能

1. **登入頁面**
   - 使用者名稱與密碼輸入
   - 即時表單驗證
   - 錯誤訊息顯示

2. **歡迎頁面**
   - 顯示使用者資訊
   - 顯示登入時間
   - 登出功能

3. **路由管理**
   - 根據登入狀態自動導向
   - 無重新載入的頁面切換

4. **資料管理**
   - 使用 localStorage 儲存使用者資料
   - CRUD 操作封裝

5. **響應式設計**
   - 支援桌面、平板、手機

---

## 專案結構

```
.
├── src/
│   ├── main.js              # 主程式入口
│   ├── pages/               # 頁面模組
│   │   ├── login.js         # 登入頁面
│   │   └── welcome.js       # 歡迎頁面
│   ├── utils/               # 工具模組
│   │   ├── router.js        # 路由管理
│   │   └── storage.js       # 資料管理
│   └── styles/              # 樣式檔案
│       ├── _variables.scss  # SCSS 變數
│       ├── _mixins.scss     # SCSS 混合
│       └── main.scss        # 主樣式
├── index.html               # HTML 入口
├── vite.config.js           # Vite 配置
└── package.json             # NPM 配置
```

---

## 技術棧

- **Vite 7.2.2** - 建置工具與開發伺服器
- **SCSS 1.94.0** - 樣式預處理器
- **Vanilla JavaScript ES6+** - 核心程式邏輯
- **localStorage API** - 前端資料儲存

---

## 開發指令

### 啟動開發伺服器

```bash
npm run dev
```

開發伺服器會在 `http://localhost:5000` 啟動（已配置 host: 0.0.0.0）。

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

---

## 使用者偏好設定

### 程式碼風格

- **語言：** 繁體中文註解
- **模組化：** ES6 模組（import/export）
- **命名規範：** 駝峰式命名（camelCase）
- **註解要求：** 所有函式包含用途、參數、回傳值說明

### 開發流程

1. 所有任務都記錄在 `todolist.md`
2. 技術規格定義在 `spec.md`
3. 完成報告記錄在 `report.md`
4. 每個重要功能完成後建立 checkpoint

---

## 最近變更

### 2025-11-11
- ✅ 初始化專案環境（Vite + SCSS）
- ✅ 建立專案目錄結構
- ✅ 實作登入頁面與表單驗證
- ✅ 實作歡迎頁面與登出功能
- ✅ 實作路由管理系統
- ✅ 實作 localStorage 資料管理
- ✅ 建立 SCSS 樣式系統（變數、混合、響應式）
- ✅ 撰寫技術規格文件（spec.md）
- ✅ 撰寫任務清單（todolist.md）
- ✅ 撰寫完成報告（report.md）
- ✅ 撰寫專案說明（README.md）

---

## 專案架構決策

### 為何選擇 Vanilla JavaScript？

- 展示無框架的前端開發能力
- 減少依賴，降低專案複雜度
- 提升對原生 JavaScript 的理解
- 快速載入，無額外框架負擔

### 為何選擇 SCSS？

- 支援變數與混合，提升樣式可維護性
- 模組化設計，易於組織樣式
- 相容 CSS，學習曲線平緩

### 為何選擇 Vite？

- 極快的 HMR（熱模組替換）
- 簡單的配置
- 原生 ES 模組支援
- 優秀的建置效能

### 為何選擇 localStorage？

- 前端專案，無需後端
- 簡單易用的瀏覽器 API
- 持久化儲存，跨頁面共享
- 適合小型資料儲存

---

## 響應式斷點

| 裝置 | 寬度 | Mixin |
|-----|------|-------|
| 手機 | ≤ 480px | `@include mobile` |
| 平板 | ≤ 768px | `@include tablet` |
| 桌面 | ≥ 1024px | `@include desktop` |

---

## 安全性措施

1. **XSS 防護**
   - 使用 `escapeHtml()` 轉義使用者輸入
   - 防止惡意腳本注入

2. **資料儲存**
   - 僅儲存非敏感資料
   - 密碼不儲存在任何地方

3. **錯誤處理**
   - 所有 localStorage 操作包含 try-catch
   - 避免因錯誤導致程式崩潰

---

## 已知問題

目前無已知問題。

---

## 待辦事項

詳細任務清單請參考 [todolist.md](./todolist.md)。

### 短期

- [ ] 進行完整程式碼審查
- [ ] 最終測試與驗證

### 中期

- [ ] 新增使用者註冊功能
- [ ] 實作密碼加密機制
- [ ] 加入 Session 過期功能

### 長期

- [ ] 整合後端 API
- [ ] 實作密碼重設功能
- [ ] 新增單元測試

---

## 相關文檔

- [README.md](./README.md) - 專案完整說明
- [spec.md](./spec.md) - 技術規格文件
- [todolist.md](./todolist.md) - 任務清單
- [report.md](./report.md) - 完成報告

---

## 環境變數

目前專案不需要環境變數。

---

## 部署說明

### 本地開發

```bash
npm run dev
```

### 生產部署

```bash
npm run build
```

建置後的檔案會在 `dist/` 目錄，可部署到任何靜態網站託管服務（Vercel、Netlify、GitHub Pages 等）。

---

## 除錯技巧

### 檢查登入狀態

在瀏覽器開發者工具中執行：

```javascript
localStorage.getItem('loginUser')
```

### 清除登入狀態

```javascript
localStorage.removeItem('loginUser')
```

### 查看所有 localStorage 資料

```javascript
console.log(localStorage)
```

---

## 效能優化

- ✅ Vite 提供快速的開發體驗
- ✅ 生產建置自動進行程式碼壓縮
- ✅ CSS 自動提取與壓縮
- ✅ 使用原生 JavaScript，無框架負擔

---

## 瀏覽器相容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

**最後更新：** 2025-11-11  
**專案狀態：** ✅ 開發完成，待程式碼審查

---
