/* ============================================
   工具函数库 - 喵屿空间咖啡馆
   包含：存储封装、日期处理、用户管理、购物车、验证等工具函数
   ============================================ */

const Utils = {
  /* 存储封装 - localStorage 统一读写 */
  storage: {
    get(key) {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      } catch (e) {
        console.error('LocalStorage get error:', e);
        return null;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        console.error('LocalStorage set error:', e);
        return false;
      }
    },

    remove(key) {
      try {
        localStorage.removeItem(key);
        return true;
      } catch (e) {
        console.error('LocalStorage remove error:', e);
        return false;
      }
    },

    clear() {
      try {
        localStorage.clear();
        return true;
      } catch (e) {
        console.error('LocalStorage clear error:', e);
        return false;
      }
    }
  },

  /* 日期处理函数 */
  date: {
    format(date, format = 'YYYY-MM-DD') {
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const hours = String(d.getHours()).padStart(2, '0');
      const minutes = String(d.getMinutes()).padStart(2, '0');

      return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day)
        .replace('HH', hours)
        .replace('mm', minutes);
    },

    formatDateTime(date) {
      return this.format(date, 'YYYY-MM-DD HH:mm');
    },

    formatDate(date) {
      return this.format(date, 'YYYY-MM-DD');
    },

    formatTime(date) {
      return this.format(date, 'HH:mm');
    },

    getToday() {
      return this.formatDate(new Date());
    },

    getTomorrow() {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return this.formatDate(tomorrow);
    },

    getDateAfter(days) {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return this.formatDate(date);
    },

    isToday(date) {
      const today = new Date();
      const d = new Date(date);
      return d.toDateString() === today.toDateString();
    },

    isTomorrow(date) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const d = new Date(date);
      return d.toDateString() === tomorrow.toDateString();
    },

    getWeekday(date) {
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      return weekdays[new Date(date).getDay()];
    },

    compareDate(date1, date2) {
      const d1 = new Date(date1);
      const d2 = new Date(date2);
      const diff = d1.getTime() - d2.getTime();
      if (diff > 0) return 1;
      if (diff < 0) return -1;
      return 0;
    }
  },

  /* 订单处理函数 */
  order: {
    generateId() {
      return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 6).toUpperCase();
    },

    getStatusText(status) {
      const statusMap = {
        'pending': '待确认',
        'completed': '已完成',
        'cancelled': '已取消'
      };
      return statusMap[status] || status;
    },

    getStatusClass(status) {
      const classMap = {
        'pending': 'badge-warning',
        'completed': 'badge-success',
        'cancelled': 'badge-info'
      };
      return classMap[status] || 'badge-info';
    }
  },

  /* 评价处理函数 */
  testimonial: {
    getTypeText(type) {
      const typeMap = {
        'consult': '咨询',
        'suggestion': '建议',
        'complaint': '投诉',
        'praise': '点赞',
        'other': '其他'
      };
      return typeMap[type] || '其他';
    },

    getTypeClass(type) {
      const classMap = {
        'consult': 'badge-info',
        'suggestion': 'badge-primary',
        'complaint': 'badge-warning',
        'praise': 'badge-success',
        'other': 'badge-secondary'
      };
      return classMap[type] || 'badge-secondary';
    }
  },

  /* 用户管理函数 */
  user: {
    getCurrentUser() {
      return Utils.storage.get('currentUser');
    },

    setCurrentUser(user) {
      return Utils.storage.set('currentUser', user);
    },

    clearCurrentUser() {
      return Utils.storage.remove('currentUser');
    },

    updateUser(updatedUser) {
      return Utils.storage.set('currentUser', updatedUser);
    },

    isLoggedIn() {
      const user = this.getCurrentUser();
      return user && user.id;
    },

    getDefaultUser() {
      return {
        id: 'user_001',
        nickname: '猫咖爱好者',
        avatar: 'img/喵屿空间.png',
        phone: '1360000303',
        wechat: 'miaoyu2024',
        email: 'catlover@example.com',
        gender: 'male',
        birthday: '1995-06-15',
        memberLevel: '银卡会员',
        points: 1280,
        balance: 200,
        coupons: 3,
        favoriteCats: [1, 4],
        createdAt: '2024-01-15'
      };
    }
  },

  /* 购物车管理函数 */
  cart: {
    getCart() {
      return Utils.storage.get('cart') || [];
    },

    saveCart(cart) {
      return Utils.storage.set('cart', cart);
    },

    addItem(serviceId, quantity = 1) {
      if (typeof serviceId === 'string') {
        serviceId = parseInt(serviceId, 10);
      }
      const cart = this.getCart();
      const existingItem = cart.find(item => item.serviceId === serviceId);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({ serviceId, quantity });
      }
      
      this.saveCart(cart);
      return cart;
    },

    removeItem(serviceId) {
      if (typeof serviceId === 'string') {
        serviceId = parseInt(serviceId, 10);
      }
      let cart = this.getCart();
      cart = cart.filter(item => item.serviceId !== serviceId);
      this.saveCart(cart);
      return cart;
    },

    updateQuantity(serviceId, quantity) {
      if (typeof serviceId === 'string') {
        serviceId = parseInt(serviceId, 10);
      }
      const cart = this.getCart();
      const item = cart.find(item => item.serviceId === serviceId);
      
      if (item) {
        if (quantity <= 0) {
          return this.removeItem(serviceId);
        }
        item.quantity = quantity;
        this.saveCart(cart);
      }
      
      return cart;
    },

    clearCart() {
      this.saveCart([]);
    },

    getItemCount() {
      const cart = this.getCart();
      return cart.reduce((sum, item) => sum + item.quantity, 0);
    }
  },

  /* 表单验证函数 */
  validate: {
    phone(phone) {
      return /^1[3-9]\d{9}$/.test(phone);
    },

    required(value) {
      return value !== null && value !== undefined && value.toString().trim() !== '';
    },

    minLength(value, min) {
      return value && value.toString().length >= min;
    },

    maxLength(value, max) {
      return value && value.toString().length <= max;
    }
  },

  /* URL处理函数 */
  url: {
    getParam(name) {
      const params = new URLSearchParams(window.location.search);
      return params.get(name);
    },

    setParam(name, value) {
      const url = new URL(window.location.href);
      url.searchParams.set(name, value);
      window.history.pushState({}, '', url.toString());
    },

    removeParam(name) {
      const url = new URL(window.location.href);
      url.searchParams.delete(name);
      window.history.pushState({}, '', url.toString());
    }
  },

  /* 格式化函数 */
  format: {
    price(price) {
      return `¥${Number(price).toFixed(2)}`;
    },

    phone(phone) {
      if (!phone) return '';
      return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
    }
  },

  /* 通知提示函数 */
  notification: {
    show(message, type = 'info', duration = 3000) {
      const existing = document.querySelector('.notification');
      if (existing) existing.remove();

      const notification = document.createElement('div');
      notification.className = `notification notification-${type}`;
      notification.textContent = message;
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#e74c3c' : type === 'warning' ? '#ff9800' : '#2196F3'};
      `;

      document.body.appendChild(notification);

      if (duration > 0) {
        setTimeout(() => {
          notification.style.animation = 'slideOut 0.3s ease';
          setTimeout(() => notification.remove(), 300);
        }, duration);
      }
    },

    success(message, duration) {
      this.show(message, 'success', duration);
    },

    error(message, duration) {
      this.show(message, 'error', duration);
    },

    warning(message, duration) {
      this.show(message, 'warning', duration);
    },

    info(message, duration) {
      this.show(message, 'info', duration);
    }
  }
};

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Utils;
}
