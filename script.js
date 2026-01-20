/**
 * 密码生成器前端逻辑
 */

// DOM 元素
const elements = {
    generateBtn: document.getElementById('generateBtn'),
    passwordList: document.getElementById('passwordList'),
    fivePasswords: document.getElementById('fivePasswords'),
    noSymbols: document.getElementById('noSymbols')
};

/**
 * 生成随机密码
 * @param {number} length - 密码长度
 * @param {boolean} includeUppercase - 是否包含大写字母
 * @param {boolean} includeLowercase - 是否包含小写字母
 * @param {boolean} includeDigits - 是否包含数字
 * @param {boolean} includeSymbols - 是否包含特殊字符
 * @returns {string} 生成的密码
 */
function generatePassword(length = 12, includeUppercase = true, includeLowercase = true, includeDigits = true, includeSymbols = true) {
    // 定义字符集
    const charSet = [];
    if (includeUppercase) {
        charSet.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    }
    if (includeLowercase) {
        charSet.push(...'abcdefghijklmnopqrstuvwxyz');
    }
    if (includeDigits) {
        charSet.push(...'0123456789');
    }
    if (includeSymbols) {
        charSet.push(...'!@#$%^&*()_+-=[]{}|;:,.<>?');
    }
    
    // 检查是否至少包含一种字符类型
    if (charSet.length === 0) {
        throw new Error('至少需要包含一种字符类型');
    }
    
    // 生成密码
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charSet.length);
        password += charSet[randomIndex];
    }
    
    return password;
}

/**
 * 生成密码并显示
 */
function generatePasswords() {
    // 获取选项
    const generateFive = elements.fivePasswords.checked;
    const noSymbols = elements.noSymbols.checked;
    
    // 确定生成数量
    const count = generateFive ? 5 : 1;
    
    // 生成密码
    const passwords = [];
    for (let i = 0; i < count; i++) {
        const password = generatePassword(12, true, true, true, !noSymbols);
        passwords.push(password);
    }
    
    // 显示密码
    displayPasswords(passwords);
}

/**
 * 在界面上显示密码
 * @param {string[]} passwords - 密码数组
 */
function displayPasswords(passwords) {
    // 清空现有密码
    elements.passwordList.innerHTML = '';
    
    // 添加新密码
    passwords.forEach((password, index) => {
        const passwordItem = document.createElement('div');
        passwordItem.className = 'password-item';
        passwordItem.textContent = password;
        
        // 添加点击事件监听器
        passwordItem.addEventListener('click', () => {
            copySinglePassword(password);
        });
        
        elements.passwordList.appendChild(passwordItem);
    });
}

/**
 * 复制单个密码到剪贴板
 * @param {string} password - 要复制的密码
 */
async function copySinglePassword(password) {
    try {
        // 复制到剪贴板
        await navigator.clipboard.writeText(password);
        showNotification('复制成功！');
    } catch (err) {
        console.error('复制失败:', err);
        showNotification('复制失败，请手动复制');
    }
}

/**
 * 复制密码到剪贴板
 */
async function copyToClipboard() {
    // 获取所有密码
    const passwordItems = elements.passwordList.querySelectorAll('.password-item');
    if (passwordItems.length === 0) {
        showNotification('没有可复制的密码');
        return;
    }
    
    // 提取密码文本
    const passwords = Array.from(passwordItems).map(item => item.textContent);
    const passwordsText = passwords.join('\n');
    
    try {
        // 复制到剪贴板
        await navigator.clipboard.writeText(passwordsText);
        showNotification('密码已复制到剪贴板');
    } catch (err) {
        console.error('复制失败:', err);
        showNotification('复制失败，请手动复制');
    }
}

/**
 * 显示通知
 * @param {string} message - 通知消息
 */
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'copy-success';
    notification.textContent = message;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

/**
 * 初始化应用
 */
function initApp() {
    // 绑定事件监听
    elements.generateBtn.addEventListener('click', generatePasswords);
    elements.fivePasswords.addEventListener('change', generatePasswords);
    elements.noSymbols.addEventListener('change', generatePasswords);
    
    // 初始生成密码
    generatePasswords();
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
