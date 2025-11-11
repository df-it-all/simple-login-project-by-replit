/**
 * 路由管理系統
 * 功能：根據登入狀態導向對應頁面
 */

import { isLoggedIn } from './storage.js';
import { renderLoginPage } from '../pages/login.js';
import { renderWelcomePage } from '../pages/welcome.js';

/**
 * 初始化路由系統
 * 功能：根據使用者登入狀態決定顯示哪個頁面
 * @returns {void} 無回傳值
 */
export function initRouter() {
  const app = document.getElementById('app');
  
  if (!app) {
    console.error('找不到 #app 元素');
    return;
  }

  // 根據登入狀態渲染對應頁面
  if (isLoggedIn()) {
    renderWelcomePage(app);
  } else {
    renderLoginPage(app);
  }
}

/**
 * 導向登入頁面
 * 功能：清空容器並渲染登入頁面
 * @returns {void} 無回傳值
 */
export function navigateToLogin() {
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '';
    renderLoginPage(app);
  }
}

/**
 * 導向歡迎頁面
 * 功能：清空容器並渲染歡迎頁面
 * @returns {void} 無回傳值
 */
export function navigateToWelcome() {
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '';
    renderWelcomePage(app);
  }
}
