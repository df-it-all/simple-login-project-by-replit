/**
 * 主程式入口
 * 功能：初始化應用程式，載入樣式，管理路由
 */

import './styles/main.scss';
import { initRouter } from './utils/router.js';

/**
 * 初始化應用程式
 * 功能：當 DOM 載入完成後啟動路由系統
 * @returns {void} 無回傳值
 */
function init() {
  initRouter();
}

// 當 DOM 完全載入後執行初始化
document.addEventListener('DOMContentLoaded', init);
