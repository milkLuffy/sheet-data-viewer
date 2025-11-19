// 🚨 替換成您部署 Web App 後獲得的 URL
const GOOGLE_SHEET_API_URL = "https://script.googleusercontent.com/macros/echo?user_content_key=AehSKLhUtz2oUyhTWP68nAtq9H--elsMBkHIvtSeND-Pa9m2LkEIRlwQj-c3JbeL0HhfJXHKbGi3Ju31xUWeV0DItNIcy_Co_mseOOLiKdQbgLYXhOjVkMJIYVuKomcBH8YiQRf7ACocJ9EwFgpFwR0-Sw9oj6VioR1JuVQ7w6Yy5xj44heBoIhWWWZoHUgEVUpSa1b5Zs25hR5Za73vXWaR8inYOeCCOZM5JeYmbyj4MN8miA20eJhAYQn3yITETU6puycfxbTpoPVxmKJHEO-LxMZh9Tss_Q&lib=MZYJcaZbp8t2JZFpw6-l5c4UPOPlwTin_"; 
const dataContainer = document.getElementById('data-container');

/**
 * 從 Google Apps Script API 獲取資料
 */
async function fetchSheetData() {
    try {
        const response = await fetch(GOOGLE_SHEET_API_URL);
        
        // 檢查 HTTP 狀態碼
        if (!response.ok) {
            throw new Error(`HTTP 錯誤! 狀態碼: ${response.status}`);
        }
        
        const data = await response.json();
        
        // 確保數據是陣列
        if (Array.isArray(data)) {
            renderData(data);
        } else {
            dataContainer.innerHTML = '<p style="color: red;">資料格式錯誤。</p>';
        }

    } catch (error) {
        console.error("獲取資料失敗:", error);
        dataContainer.innerHTML = `<p style="color: red;">載入資料失敗。請檢查您的 API URL 和 Apps Script 部署狀態。</p>`;
    }
}

/**
 * 將獲取的資料渲染到 HTML 頁面上
 * @param {Array<Object>} items - 來自 Google Sheet 的產品資料陣列
 */
function renderData(items) {
    if (items.length === 0) {
        dataContainer.innerHTML = '<p>試算表中沒有資料。</p>';
        return;
    }

    // 清空舊的 "載入中..." 訊息
    dataContainer.innerHTML = ''; 

    items.forEach(item => {
        // 創建一個卡片元素
        const card = document.createElement('div');
        card.className = 'item-card';

        // 假設您的欄位名稱是 Name, Category, Price
        const name = item.Name || 'N/A';
        const category = item.Category || 'N/A';
        const price = item.Price ? parseFloat(item.Price).toFixed(2) : 'N/A';
        
        card.innerHTML = `
            <h2>${name}</h2>
            <p>分類: <strong>${category}</strong></p>
            <p class="price">價格: $${price}</p>
        `;
        
        dataContainer.appendChild(card);
    });
}

// 頁面載入時執行資料獲取函數
fetchSheetData();