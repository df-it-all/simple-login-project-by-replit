# 技術規格文件（Technical Specification）

## 專案資訊

**專案名稱：** Vanilla JS 登入系統  
**版本：** 1.0.0  
**建立日期：** 2025-11-11  
**技術棧：** Vanilla JavaScript + SCSS + Vite

---

## 1. 系統概述

本專案為一個使用純 JavaScript（無框架）、SCSS 樣式預處理器與 Vite 建置工具開發的前端登入系統。系統提供使用者登入、登出功能，並使用瀏覽器的 localStorage 進行使用者資料儲存，實現跨頁面的登入狀態管理。

### 1.1 系統目標

- 提供簡潔的使用者登入介面
- 實作前端表單驗證機制
- 使用 localStorage 管理使用者登入狀態
- 實現基於登入狀態的頁面路由
- 響應式設計，支援桌面與行動裝置

### 1.2 功能範圍

**核心功能：**
- 使用者登入頁面（含表單驗證）
- 登入後歡迎頁面
- 使用者登出功能
- 自動路由導向（根據登入狀態）

---

## 2. 系統流程圖（Flow Chart）

```
開始
  ↓
載入應用程式
  ↓
檢查 localStorage
  ↓
┌─────────────────┐
│ 是否已登入？    │
└─────────────────┘
  ↓         ↓
 否         是
  ↓         ↓
顯示      顯示
登入頁    歡迎頁
  ↓         ↓
輸入帳密   查看資訊
  ↓         ↓
表單驗證   點擊登出
  ↓         ↓
驗證通過？ 清除資料
  ↓         ↓
 是         ↓
  ↓         ↓
儲存資料   返回登入頁
  ↓
導向歡迎頁
  ↓
結束
```

---

## 3. 循序圖（Sequence Diagram）

### 3.1 登入流程

```
使用者          登入頁面        表單驗證      Storage管理      路由管理
  │               │               │              │              │
  │─輸入帳密────→│               │              │              │
  │               │               │              │              │
  │─點擊登入────→│               │              │              │
  │               │               │              │              │
  │               │─提交表單────→│              │              │
  │               │               │              │              │
  │               │               │─驗證帳密───→│              │
  │               │               │              │              │
  │               │               │←驗證通過───│              │
  │               │               │              │              │
  │               │←驗證成功───│              │              │
  │               │               │              │              │
  │               │───────儲存使用者資料──────→│              │
  │               │               │              │              │
  │               │               │              │←儲存成功───│
  │               │               │              │              │
  │               │───────────導向歡迎頁───────→│
  │               │               │              │              │
  │               │               │              │─渲染歡迎頁→│
  │               │               │              │              │
  │←顯示歡迎頁───────────────────────────────│
```

### 3.2 登出流程

```
使用者          歡迎頁面      Storage管理      路由管理
  │               │              │              │
  │─點擊登出────→│              │              │
  │               │              │              │
  │               │──清除資料──→│              │
  │               │              │              │
  │               │              │←清除成功───│
  │               │              │              │
  │               │──────導向登入頁──────────→│
  │               │              │              │
  │               │              │              │─渲染登入頁
  │               │              │              │
  │←顯示登入頁───────────────────────────│
```

---

## 4. 類別圖/模組架構圖（Module Architecture）

```
┌─────────────────────────────────────────┐
│           main.js (主程式)              │
│  - init(): 初始化應用程式               │
│  - 載入樣式                              │
│  - 啟動路由                              │
└─────────────────┬───────────────────────┘
                  │
         ┌────────┴────────┐
         ↓                 ↓
┌──────────────────┐  ┌──────────────────┐
│   router.js      │  │   storage.js     │
│   (路由管理)     │  │   (資料管理)     │
├──────────────────┤  ├──────────────────┤
│ - initRouter()   │  │ - saveUser()     │
│ - navigateToLogin│  │ - getUser()      │
│ - navigateToWelco│  │ - removeUser()   │
│   me()           │  │ - isLoggedIn()   │
└────────┬─────────┘  └──────────────────┘
         │
    ┌────┴─────┐
    ↓          ↓
┌──────────┐  ┌──────────┐
│login.js  │  │welcome.js│
│(登入頁面)│  │(歡迎頁面)│
├──────────┤  ├──────────┤
│- render  │  │- render  │
│  LoginPag│  │  WelcomeP│
│  e()     │  │  age()   │
│- handle  │  │- handle  │
│  Login() │  │  Logout()│
│- validate│  │- format  │
│  Username│  │  DateTime│
│  ()      │  │  ()      │
│- validate│  │- escapeHt│
│  Password│  │  ml()    │
│  ()      │  │          │
└──────────┘  └──────────┘
```

---

## 5. 資料結構設計

### 5.1 使用者資料物件（User Data Object）

儲存於 localStorage 的使用者資料結構：

```javascript
{
  username: String,    // 使用者名稱
  loginTime: String    // 登入時間（ISO 8601 格式）
}
```

**範例：**
```javascript
{
  username: "testuser",
  loginTime: "2025-11-11T05:56:30.123Z"
}
```

### 5.2 LocalStorage 儲存規格

**Storage Key:** `loginUser`  
**資料格式:** JSON String  
**存取方法:**
- 寫入：`localStorage.setItem('loginUser', JSON.stringify(userData))`
- 讀取：`JSON.parse(localStorage.getItem('loginUser'))`
- 刪除：`localStorage.removeItem('loginUser')`

---

## 6. API 規格定義

由於本專案為純前端應用，無後端 API。以下定義前端模組的公開介面：

### 6.1 Storage 模組 API

#### `saveUser(userData: Object): void`
**功能：** 儲存使用者資料到 localStorage  
**參數：**
- `userData` (Object): 使用者資料物件
  - `username` (String): 使用者名稱
  - `loginTime` (String): 登入時間

**回傳值：** 無

---

#### `getUser(): Object | null`
**功能：** 從 localStorage 讀取使用者資料  
**參數：** 無  
**回傳值：**
- `Object`: 使用者資料物件（如存在）
- `null`: 無使用者資料

---

#### `removeUser(): void`
**功能：** 從 localStorage 移除使用者資料  
**參數：** 無  
**回傳值：** 無

---

#### `isLoggedIn(): boolean`
**功能：** 檢查使用者是否已登入  
**參數：** 無  
**回傳值：**
- `true`: 已登入
- `false`: 未登入

---

### 6.2 Router 模組 API

#### `initRouter(): void`
**功能：** 初始化路由系統，根據登入狀態渲染對應頁面  
**參數：** 無  
**回傳值：** 無

---

#### `navigateToLogin(): void`
**功能：** 導向登入頁面  
**參數：** 無  
**回傳值：** 無

---

#### `navigateToWelcome(): void`
**功能：** 導向歡迎頁面  
**參數：** 無  
**回傳值：** 無

---

### 6.3 Login 模組 API

#### `renderLoginPage(container: HTMLElement): void`
**功能：** 渲染登入頁面  
**參數：**
- `container` (HTMLElement): 要渲染的容器元素

**回傳值：** 無

---

### 6.4 Welcome 模組 API

#### `renderWelcomePage(container: HTMLElement): void`
**功能：** 渲染歡迎頁面  
**參數：**
- `container` (HTMLElement): 要渲染的容器元素

**回傳值：** 無

---

## 7. 表單驗證規則

### 7.1 使用者名稱驗證
- **最小長度：** 3 個字元
- **錯誤訊息：** "使用者名稱至少需要 3 個字元"

### 7.2 密碼驗證
- **最小長度：** 6 個字元
- **錯誤訊息：** "密碼至少需要 6 個字元"

---

## 8. 樣式系統架構

### 8.1 SCSS 檔案結構

```
src/styles/
├── _variables.scss    # 變數定義（顏色、字體、間距等）
├── _mixins.scss       # 混合定義（響應式、卡片、按鈕等）
└── main.scss          # 主樣式檔案（匯入變數與混合）
```

### 8.2 響應式斷點

| 裝置類型 | 斷點寬度 | Mixin 名稱 |
|---------|---------|-----------|
| 手機    | ≤ 480px | `@include mobile` |
| 平板    | ≤ 768px | `@include tablet` |
| 桌面    | ≥ 1024px | `@include desktop` |

### 8.3 色彩系統

| 用途 | 變數名稱 | 色碼 |
|-----|---------|------|
| 主色 | `$primary-color` | #4a90e2 |
| 主色深色 | `$primary-dark` | #357abd |
| 次要色 | `$secondary-color` | #50c878 |
| 危險色 | `$danger-color` | #e74c3c |
| 文字色 | `$text-color` | #333 |
| 淺文字色 | `$text-light` | #666 |
| 邊框色 | `$border-color` | #ddd |
| 背景色 | `$bg-color` | #f5f5f5 |
| 白色 | `$white` | #fff |

---

## 9. 安全性考量

### 9.1 XSS 防護
- 使用 `escapeHtml()` 函式轉義使用者輸入，防止 XSS 攻擊
- 所有使用者資料在渲染前都會經過轉義處理

### 9.2 資料儲存
- localStorage 僅儲存非敏感資料（使用者名稱、登入時間）
- 密碼不會被儲存在任何地方（僅用於前端驗證）

---

## 10. 檔案結構

```
.
├── index.html              # HTML 入口檔案
├── vite.config.js          # Vite 配置檔案
├── package.json            # NPM 套件配置
├── .gitignore              # Git 忽略檔案
├── src/
│   ├── main.js             # 主程式入口
│   ├── pages/
│   │   ├── login.js        # 登入頁面模組
│   │   └── welcome.js      # 歡迎頁面模組
│   ├── utils/
│   │   ├── router.js       # 路由管理模組
│   │   └── storage.js      # localStorage 管理模組
│   └── styles/
│       ├── _variables.scss # SCSS 變數
│       ├── _mixins.scss    # SCSS 混合
│       └── main.scss       # 主樣式檔案
└── public/                 # 靜態資源目錄
```

---

## 11. 瀏覽器支援

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**必要功能支援：**
- ES6 模組（import/export）
- localStorage API
- CSS Grid & Flexbox
- SCSS 編譯（透過 Vite）

---

## 12. 效能考量

### 12.1 建置優化
- Vite 提供快速的 HMR（熱模組替換）
- 生產環境自動進行程式碼分割與壓縮

### 12.2 樣式優化
- SCSS 編譯為單一 CSS 檔案
- 使用變數與混合減少重複程式碼

---

## 13. 未來擴充方向

1. **多使用者管理**：支援多個使用者帳號的註冊與管理
2. **密碼加密**：實作密碼雜湊儲存機制
3. **Session 過期**：加入登入狀態過期機制
4. **後端整合**：整合真實後端 API 進行使用者認證
5. **記住我功能**：提供持久化登入選項

---

## 14. 變更記錄

| 版本 | 日期 | 變更內容 | 作者 |
|-----|------|---------|-----|
| 1.0.0 | 2025-11-11 | 初始版本建立 | - |

---

**文件結束**
