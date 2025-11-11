/**
 * 歡迎頁面模組
 * 功能：渲染歡迎頁面，顯示使用者資訊，處理登出邏輯
 */

import { getUser, removeUser } from '../utils/storage.js';
import { navigateToLogin } from '../utils/router.js';

/**
 * 渲染歡迎頁面
 * @param {HTMLElement} container - 要渲染內容的容器元素
 * @returns {void} 無回傳值
 */
export function renderWelcomePage(container) {
  const user = getUser();

  if (!user) {
    navigateToLogin();
    return;
  }

  // 格式化登入時間
  const loginTime = formatDateTime(new Date(user.loginTime));

  container.innerHTML = `
    <div class="welcome-container">
      <div class="welcome-box">
        <h1 class="welcome-title">歡迎回來！</h1>
        <div class="user-info">
          <div class="info-item">
            <span class="info-label">使用者名稱：</span>
            <span class="info-value">${escapeHtml(user.username)}</span>
          </div>
          <div class="info-item">
            <span class="info-label">登入時間：</span>
            <span class="info-value">${loginTime}</span>
          </div>
        </div>
        <button id="logoutBtn" class="logout-btn">登出</button>
      </div>
    </div>
  `;

  // 綁定登出按鈕事件
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
}

/**
 * 處理登出邏輯
 * 功能：清除使用者資料並導向登入頁面
 * @returns {void} 無回傳值
 */
function handleLogout() {
  removeUser();
  navigateToLogin();
}

/**
 * 格式化日期時間
 * @param {Date} date - 日期物件
 * @returns {string} 格式化後的日期時間字串
 */
function formatDateTime(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * 轉義 HTML 特殊字元以防止 XSS 攻擊
 * @param {string} text - 要轉義的文字
 * @returns {string} 轉義後的文字
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
