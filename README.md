# 使用 Replit 建置的「登入系統網站」

![](https://img.shields.io/badge/Creator-replit-orange?logo=replit&labelColor=white)

> 使用 Vanilla JavaScript + SCSS + Vite 建立的前端登入系統

[![Vite](https://img.shields.io/badge/Vite-7.2.2-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![SCSS](https://img.shields.io/badge/SCSS-1.94.0-CC6699?style=flat&logo=sass)](https://sass-lang.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript)](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript)

---

## 初始 prompt

```
使用 Vanilla JS + SCSS + vite 建立一個網站，不使用任何其他的 CSS / JS 框架
要有登入頁和登入後的歡迎頁

網站要符合以下規範


1. **程式碼品質**
   - 所有程式碼必須包含函式級註解（說明用途、參數、回傳值）
   - 註解使用繁體中文撰寫

2. **Plan 模式要求**
   - 完成所有子任務後，將完成報告記錄至 `./report.md`
   - 需包含：任務描述、完成時間、遇到的問題、解決方案

3. **規格文件要求**
   - Plan 模式結束時產生 spec.md（技術規格文件）
   - Plan 模式結束時產生 todolist.md（任務清單）
   - spec.md 必須包含：
     * 系統流程圖 (Flow Chart)
     * 循序圖 (Sequence Diagram)
     * 類別圖/物件關聯圖 (Class/ER Diagram)
     * API 規格定義
     * 資料結構設計
     * 模組架構說明

4. **Build 模式要求**
   - 嚴格遵循 spec.md 進行開發
   - 每次修改程式前必須確認 spec.md 的相關規格
   - 每完成一個任務後更新 todolist.md 的進度狀態

5. **專案完成文檔**
   - 撰寫完整的 README.md，必須包含：
     * 專案描述與目標
     * 完整檔案結構樹狀圖
     * 使用的技術棧清單
     * 所有檔案清單與簡短說明
     * 安裝步驟
     * 執行方式
     * 環境需求

6. **版本控制**
   - 每個重要任務完成後建立 checkpoint
   - checkpoint 訊息必須有意義且描述清楚（例如：「✅ 完成用戶登入功能與 JWT 驗證」）

7. **語言要求**
   - 所有對話、文檔、註解皆使用繁體中文
```


## 📋 專案描述

這是一個使用純 JavaScript（無框架）、SCSS 樣式預處理器與 Vite 建置工具開發的前端登入系統。系統提供使用者登入、登出功能，並使用瀏覽器的 localStorage 進行使用者資料儲存，實現跨頁面的登入狀態管理。

### ✨ 主要特色

- 🚀 **純 Vanilla JavaScript**：無框架依賴，輕量高效
- 🎨 **SCSS 模組化**：使用變數與混合，易於維護
- 📱 **響應式設計**：支援桌面、平板與行動裝置
- 🔒 **安全防護**：實作 XSS 防護機制
- 💾 **本地儲存**：使用 localStorage 管理登入狀態
- 📝 **完整註解**：所有程式碼包含繁體中文註解
- ⚡ **快速開發**：使用 Vite 提供極快的 HMR

---

## 🎯 專案目標

本專案旨在展示如何在不使用任何前端框架的情況下，建立一個功能完整、結構清晰的單頁應用程式（SPA）。透過模組化設計和良好的程式碼組織，即使使用 Vanilla JavaScript 也能建立易於維護的應用程式。

---

## 📁 專案結構

```
.
├── index.html              # HTML 入口檔案
├── vite.config.js          # Vite 配置檔案
├── package.json            # NPM 套件配置
├── .gitignore              # Git 忽略檔案
├── README.md               # 專案說明文件（本檔案）
├── spec.md                 # 技術規格文件
├── todolist.md             # 任務清單
├── report.md               # 完成報告
├── src/
│   ├── main.js             # 主程式入口
│   │                       # - 初始化應用程式
│   │                       # - 載入樣式
│   │                       # - 啟動路由系統
│   ├── pages/
│   │   ├── login.js        # 登入頁面模組
│   │   │                   # - 渲染登入表單
│   │   │                   # - 處理表單驗證
│   │   │                   # - 執行登入邏輯
│   │   └── welcome.js      # 歡迎頁面模組
│   │                       # - 渲染歡迎畫面
│   │                       # - 顯示使用者資訊
│   │                       # - 處理登出邏輯
│   ├── utils/
│   │   ├── router.js       # 路由管理模組
│   │   │                   # - 初始化路由
│   │   │                   # - 根據登入狀態導向頁面
│   │   │                   # - 提供頁面導航功能
│   │   └── storage.js      # localStorage 管理模組
│   │                       # - 封裝 localStorage 操作
│   │                       # - 提供使用者資料 CRUD 功能
│   │                       # - 檢查登入狀態
│   └── styles/
│       ├── _variables.scss # SCSS 變數定義
│       │                   # - 顏色變數
│       │                   # - 字體變數
│       │                   # - 間距變數
│       │                   # - 斷點變數
│       ├── _mixins.scss    # SCSS 混合定義
│       │                   # - 響應式設計混合
│       │                   # - 卡片樣式混合
│       │                   # - 按鈕樣式混合
│       │                   # - 輸入框樣式混合
│       └── main.scss       # 主樣式檔案
│                           # - 全域樣式重置
│                           # - 登入頁面樣式
│                           # - 歡迎頁面樣式
└── public/                 # 靜態資源目錄
```

---

## 🛠 技術棧

| 技術 | 版本 | 用途 |
|-----|------|-----|
| **Vite** | 7.2.2 | 建置工具與開發伺服器 |
| **SCSS** | 1.94.0 | 樣式預處理器 |
| **Vanilla JavaScript** | ES6+ | 核心程式邏輯 |
| **localStorage API** | - | 前端資料儲存 |

---

## 📦 檔案清單與說明

### 核心檔案

| 檔案路徑 | 說明 |
|---------|-----|
| `index.html` | HTML 入口檔案，定義頁面結構與載入腳本 |
| `vite.config.js` | Vite 配置檔案，設定開發伺服器與建置選項 |
| `package.json` | NPM 套件配置檔案，管理專案依賴 |
| `.gitignore` | Git 忽略檔案，排除不需要版控的檔案 |

### 程式碼檔案

| 檔案路徑 | 說明 |
|---------|-----|
| `src/main.js` | 主程式入口，初始化應用程式與路由 |
| `src/pages/login.js` | 登入頁面模組，處理登入邏輯與表單驗證 |
| `src/pages/welcome.js` | 歡迎頁面模組，顯示使用者資訊與登出功能 |
| `src/utils/router.js` | 路由管理模組，控制頁面導航 |
| `src/utils/storage.js` | 資料管理模組，封裝 localStorage 操作 |

### 樣式檔案

| 檔案路徑 | 說明 |
|---------|-----|
| `src/styles/_variables.scss` | SCSS 變數定義（顏色、字體、間距、斷點） |
| `src/styles/_mixins.scss` | SCSS 混合定義（響應式、卡片、按鈕、輸入框） |
| `src/styles/main.scss` | 主樣式檔案，整合變數與混合，定義頁面樣式 |

### 文檔檔案

| 檔案路徑 | 說明 |
|---------|-----|
| `README.md` | 專案說明文件（本檔案） |
| `spec.md` | 技術規格文件，包含流程圖、循序圖、API 規格 |
| `todolist.md` | 任務清單，追蹤開發進度 |
| `report.md` | 完成報告，記錄開發過程與問題解決 |

---

## 🚀 安裝步驟

### 前置需求

- **Node.js** 18.x 或更高版本
- **npm** 9.x 或更高版本

### 安裝指令

1. **複製專案**（如果從 Git 倉庫）

```bash
git clone <repository-url>
cd <project-directory>
```

2. **安裝依賴套件**

```bash
npm install
```

---

## 💻 執行方式

### 開發模式

啟動開發伺服器（支援熱模組替換）：

```bash
npm run dev
```

開發伺服器將在 `http://localhost:5000` 啟動。

### 建置生產版本

建置優化後的生產檔案：

```bash
npm run build
```

建置後的檔案會輸出到 `dist/` 目錄。

### 預覽生產版本

預覽建置後的生產版本：

```bash
npm run preview
```

---

## 🌐 環境需求

### 瀏覽器支援

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 必要功能支援

- ES6 模組（import/export）
- localStorage API
- CSS Grid & Flexbox
- SCSS 編譯（透過 Vite）

---

## 🎨 功能說明

### 1. 登入頁面

**功能：**
- 提供使用者名稱與密碼輸入欄位
- 即時表單驗證（使用者名稱 ≥ 3 字元，密碼 ≥ 6 字元）
- 驗證通過後儲存使用者資料到 localStorage
- 自動導向歡迎頁面

**驗證規則：**
- 使用者名稱：最少 3 個字元
- 密碼：最少 6 個字元

### 2. 歡迎頁面

**功能：**
- 顯示使用者名稱
- 顯示登入時間（格式：YYYY-MM-DD HH:mm:ss）
- 提供登出按鈕
- 登出後清除資料並返回登入頁

**安全性：**
- 使用者輸入經過 XSS 防護處理

### 3. 路由管理

**功能：**
- 根據登入狀態自動導向對應頁面
- 未登入：顯示登入頁面
- 已登入：顯示歡迎頁面

### 4. 資料管理

**功能：**
- 使用 localStorage 儲存使用者資料
- 提供儲存、讀取、刪除、檢查登入狀態功能
- 資料格式：JSON 字串

**儲存資料結構：**
```json
{
  "username": "使用者名稱",
  "loginTime": "2025-11-11T05:56:30.123Z"
}
```

---

## 📱 響應式設計

專案實作三種裝置斷點：

| 裝置類型 | 斷點寬度 | 調整內容 |
|---------|---------|---------|
| 手機 | ≤ 480px | 縮小內距，垂直排列資訊 |
| 平板 | ≤ 768px | 自適應調整 |
| 桌面 | ≥ 1024px | 完整顯示，居中佈局 |

---

## 🔒 安全性說明

### XSS 防護

- 使用 `escapeHtml()` 函式轉義所有使用者輸入
- 防止惡意腳本注入

### 資料儲存

- localStorage 僅儲存非敏感資料（使用者名稱、登入時間）
- 密碼不會被儲存在任何地方

### 錯誤處理

- 所有 localStorage 操作都包含 try-catch 錯誤處理
- 避免因儲存空間不足或權限問題導致程式崩潰

---

## 📝 程式碼規範

### JavaScript 規範

- 使用 ES6 模組化（import/export）
- 使用 `const` 和 `let`，避免使用 `var`
- 所有函式包含繁體中文註解
- 函式命名使用駝峰式命名（camelCase）

### SCSS 規範

- 使用變數管理顏色、字體、間距
- 使用混合（mixins）封裝重複樣式
- 使用 BEM 命名規範（選擇性）

### 註解規範

所有函式都包含以下註解：

```javascript
/**
 * 函式功能說明
 * @param {Type} paramName - 參數說明
 * @returns {Type} 回傳值說明
 */
```

---

## 🔄 未來擴充方向

### 短期計畫

- [ ] 新增使用者註冊功能
- [ ] 實作「記住我」功能
- [ ] 加入表單更多驗證規則（email 格式等）

### 中期計畫

- [ ] 實作密碼加密儲存機制
- [ ] 加入 Session 過期機制
- [ ] 新增使用者個人資料編輯頁面

### 長期計畫

- [ ] 整合後端 API 進行真實使用者認證
- [ ] 實作密碼重設功能
- [ ] 加入多語言支援（i18n）
- [ ] 新增單元測試與 E2E 測試

---

## 📚 相關文檔

- [技術規格文件（spec.md）](./spec.md) - 完整的技術規格、流程圖、API 定義
- [任務清單（todolist.md）](./todolist.md) - 開發任務追蹤清單
- [完成報告（report.md）](./report.md) - 專案開發過程與問題解決記錄

---

## 🤝 貢獻指南

歡迎提交 Issue 或 Pull Request！

### 提交 Pull Request 流程

1. Fork 此專案
2. 建立功能分支（`git checkout -b feature/AmazingFeature`）
3. 提交變更（`git commit -m '✨ 新增某個很棒的功能'`）
4. 推送到分支（`git push origin feature/AmazingFeature`）
5. 開啟 Pull Request

### 提交訊息規範

使用以下 emoji 前綴：

- ✨ `:sparkles:` - 新增功能
- 🐛 `:bug:` - 修復 Bug
- 📝 `:memo:` - 更新文檔
- 🎨 `:art:` - 改善程式碼結構/格式
- ⚡️ `:zap:` - 效能改善
- 🔒 `:lock:` - 修復安全問題

---

## 📄 授權條款

ISC License

---

## 📞 聯絡資訊

如有任何問題或建議，歡迎聯繫！

---

## 🙏 致謝

感謝所有使用與貢獻此專案的開發者！

---

**最後更新：** 2025-11-11  
**版本：** 1.0.0

---

⭐ 如果這個專案對您有幫助，請給我們一個 Star！
