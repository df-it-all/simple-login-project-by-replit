/**
 * 登入頁面模組
 * 功能：渲染登入表單，處理表單驗證與登入邏輯
 */

import { saveUser } from '../utils/storage.js';
import { navigateToWelcome } from '../utils/router.js';

/**
 * 渲染登入頁面
 * @param {HTMLElement} container - 要渲染內容的容器元素
 * @returns {void} 無回傳值
 */
export function renderLoginPage(container) {
  container.innerHTML = `
    <div class="login-container">
      <div class="login-box">
        <h1 class="login-title">使用者登入</h1>
        <form id="loginForm" class="login-form">
          <div class="form-group">
            <label for="username">使用者名稱</label>
            <input 
              type="text" 
              id="username" 
              name="username" 
              placeholder="請輸入使用者名稱"
              required
              autocomplete="username"
            />
            <span class="error-message" id="usernameError"></span>
          </div>
          
          <div class="form-group">
            <label for="password">密碼</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              placeholder="請輸入密碼"
              required
              autocomplete="current-password"
            />
            <span class="error-message" id="passwordError"></span>
          </div>
          
          <button type="submit" class="login-btn">登入</button>
        </form>
      </div>
    </div>
  `;

  // 綁定表單提交事件
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', handleLogin);
  }
}

/**
 * 處理登入表單提交
 * @param {Event} event - 表單提交事件
 * @returns {void} 無回傳值
 */
function handleLogin(event) {
  event.preventDefault();

  // 清除之前的錯誤訊息
  clearErrors();

  // 取得表單資料
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  // 表單驗證
  let isValid = true;

  if (!validateUsername(username)) {
    showError('usernameError', '使用者名稱至少需要 3 個字元');
    isValid = false;
  }

  if (!validatePassword(password)) {
    showError('passwordError', '密碼至少需要 6 個字元');
    isValid = false;
  }

  // 若驗證通過，儲存使用者資料並導向歡迎頁面
  if (isValid) {
    const userData = {
      username: username,
      loginTime: new Date().toISOString()
    };

    saveUser(userData);
    navigateToWelcome();
  }
}

/**
 * 驗證使用者名稱
 * @param {string} username - 使用者名稱
 * @returns {boolean} 驗證是否通過
 */
function validateUsername(username) {
  return username.length >= 3;
}

/**
 * 驗證密碼
 * @param {string} password - 密碼
 * @returns {boolean} 驗證是否通過
 */
function validatePassword(password) {
  return password.length >= 6;
}

/**
 * 顯示錯誤訊息
 * @param {string} elementId - 錯誤訊息元素的 ID
 * @param {string} message - 錯誤訊息內容
 * @returns {void} 無回傳值
 */
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }
}

/**
 * 清除所有錯誤訊息
 * @returns {void} 無回傳值
 */
function clearErrors() {
  const errorElements = document.querySelectorAll('.error-message');
  errorElements.forEach(element => {
    element.textContent = '';
    element.style.display = 'none';
  });
}
