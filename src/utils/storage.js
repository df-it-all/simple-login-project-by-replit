/**
 * localStorage 管理工具
 * 功能：提供儲存、讀取、刪除使用者資料的方法
 */

const STORAGE_KEY = 'loginUser';

/**
 * 儲存使用者資料到 localStorage
 * @param {Object} userData - 使用者資料物件
 * @param {string} userData.username - 使用者名稱
 * @param {string} userData.loginTime - 登入時間
 * @returns {void} 無回傳值
 */
export function saveUser(userData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  } catch (error) {
    console.error('儲存使用者資料失敗:', error);
  }
}

/**
 * 從 localStorage 讀取使用者資料
 * @returns {Object|null} 使用者資料物件，若不存在則回傳 null
 */
export function getUser() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('讀取使用者資料失敗:', error);
    return null;
  }
}

/**
 * 從 localStorage 移除使用者資料
 * @returns {void} 無回傳值
 */
export function removeUser() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('移除使用者資料失敗:', error);
  }
}

/**
 * 檢查使用者是否已登入
 * @returns {boolean} 若已登入回傳 true，否則回傳 false
 */
export function isLoggedIn() {
  return getUser() !== null;
}
