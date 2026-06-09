/* ============================================
   主逻辑脚本 - 喵屿空间咖啡馆
   包含：页面初始化、各页面业务逻辑、事件处理等
   ============================================ */

/* 页面加载完成后初始化所有功能 */
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initUser();
  initNotificationStyle();
  initHomePage();
  initCatsPage();
  initServicesPage();
  initProfilePage();
  updateCartCount();
});

/* 首页初始化 - 渲染特色猫咪和推荐服务 */
function initHomePage() {
  if (document.getElementById('featuredCats')) {
    renderFeaturedCats();
  }
  if (document.getElementById('featuredServices')) {
    renderFeaturedServices();
  }
  if (document.getElementById('testimonialsList')) {
    renderTestimonials();
  }
}

/* 导航初始化 - 处理导航链接高亮和滚动效果 */
function initNavigation() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  updateNavForLoginStatus();
}

/* 猫咪页面初始化 - 渲染猫咪列表和处理筛选 */
function initCatsPage() {
  if (!document.getElementById('catsGrid')) return;
  let currentFilter = 'all';
  renderAllCats('catsGrid', currentFilter);
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.classList.add('btn-outline');
      });
      this.classList.add('active');
      this.classList.remove('btn-outline');
      currentFilter = this.dataset.filter;
      renderAllCats('catsGrid', currentFilter);
    });
  });
}

/* 服务页面初始化 - 渲染服务分类和购物车 */
function initServicesPage() {
  if (!document.getElementById('drinksList')) return;
  
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(this.dataset.tab).classList.add('active');
    });
  });

  renderServicesByCategory();
  updateCartCount();
  renderCart();
}

/* 个人中心页面初始化 - 加载用户信息和收藏 */
function initProfilePage() {
  if (!document.getElementById('profileForm')) return;
  
  loadUserProfile();
  loadFavoriteCats();
  loadStatistics();
  
  const avatarInput = document.getElementById('profileAvatar');
  if (avatarInput) {
    avatarInput.addEventListener('input', function() {
      const preview = document.getElementById('profileAvatarPreview');
      if (preview) {
        preview.src = getImgPath(this.value || 'img/喵屿空间.png');
      }
    });
  }
  
  document.getElementById('profileForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = Utils.user.getCurrentUser();
    user.nickname = document.getElementById('profileNickname').value;
    user.phone = document.getElementById('profilePhone').value;
    user.wechat = document.getElementById('profileWechat').value;
    user.email = document.getElementById('profileEmail').value;
    user.gender = document.getElementById('profileGender').value;
    user.birthday = document.getElementById('profileBirthday').value;
    user.avatar = document.getElementById('profileAvatar').value;
    
    Utils.user.setCurrentUser(user);
    Utils.notification.success('个人信息已更新');
    
    document.getElementById('userNickname').textContent = user.nickname;
    document.getElementById('userAvatar').src = getImgPath(user.avatar);
  });
}

/* 用户信息加载 - 加载当前用户信息到页面 */
function loadUserProfile() {
  const user = Utils.user.getCurrentUser();
  
  if (document.getElementById('userAvatar')) {
    document.getElementById('userAvatar').src = getImgPath(user.avatar);
  }
  if (document.getElementById('userNickname')) {
    document.getElementById('userNickname').textContent = user.nickname;
  }
  if (document.getElementById('userMemberLevel')) {
    document.getElementById('userMemberLevel').textContent = user.memberLevel;
  }
  if (document.getElementById('userPoints')) {
    document.getElementById('userPoints').textContent = user.points;
  }
  if (document.getElementById('userBalance')) {
    document.getElementById('userBalance').textContent = user.balance;
  }
  if (document.getElementById('userCoupons')) {
    document.getElementById('userCoupons').textContent = user.coupons;
  }
  if (document.getElementById('profileAvatar')) {
    document.getElementById('profileAvatar').value = user.avatar || '';
  }
  if (document.getElementById('profileAvatarPreview')) {
    document.getElementById('profileAvatarPreview').src = getImgPath(user.avatar);
  }
  if (document.getElementById('profileNickname')) {
    document.getElementById('profileNickname').value = user.nickname || '';
  }
  if (document.getElementById('profilePhone')) {
    document.getElementById('profilePhone').value = user.phone || '';
  }
  if (document.getElementById('profileWechat')) {
    document.getElementById('profileWechat').value = user.wechat || '';
  }
  if (document.getElementById('profileEmail')) {
    document.getElementById('profileEmail').value = user.email || '';
  }
  if (document.getElementById('profileGender')) {
    document.getElementById('profileGender').value = user.gender || '';
  }
  if (document.getElementById('profileBirthday')) {
    document.getElementById('profileBirthday').value = user.birthday || '';
  }
  if (document.getElementById('profileMemberLevel')) {
    document.getElementById('profileMemberLevel').value = user.memberLevel || '';
  }
}

/* 收藏加载 - 加载用户的收藏猫咪列表 */
function loadFavoriteCats() {
  const user = Utils.user.getCurrentUser();
  const container = document.getElementById('favoriteCats');
  const noFavorites = document.getElementById('noFavorites');
  
  if (!container) return;
  
  if (!user) {
    container.style.display = 'none';
    if (noFavorites) noFavorites.classList.remove('hidden');
    return;
  }
  
  const favoriteIds = user.favoriteCats || [];
  
  if (favoriteIds.length === 0) {
    container.style.display = 'none';
    if (noFavorites) noFavorites.classList.remove('hidden');
    return;
  }

  if (noFavorites) noFavorites.classList.add('hidden');
  container.style.display = '';
  
  const favorites = CatCafeData.cats.filter(cat => favoriteIds.includes(cat.id));
  
  container.innerHTML = favorites.map(cat => `
    <div class="card">
      <img src="${getImgPath(cat.image)}" alt="${cat.name}" class="card-img">
      <div class="card-body">
        <h3 class="card-title">${cat.name}</h3>
        <p class="card-text">${cat.breed}</p>
        <div style="display: flex; gap: 8px;">
          <a href="booking.html?catId=${cat.id}" class="btn btn-primary btn-sm" style="flex: 1;">立即预约</a>
          <button class="btn btn-outline btn-sm" onclick="removeFavorite(${cat.id})" style="padding: 6px 10px;">取消收藏</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* 统计加载 - 加载用户的预约统计信息 */
function loadStatistics() {
  const orders = getUserOrders();
  
  if (document.getElementById('totalOrders')) {
    document.getElementById('totalOrders').textContent = orders.length;
  }
  if (document.getElementById('completedOrders')) {
    document.getElementById('completedOrders').textContent = orders.filter(o => o.status === 'completed').length;
  }
  if (document.getElementById('cancelledOrders')) {
    document.getElementById('cancelledOrders').textContent = orders.filter(o => o.status === 'cancelled').length;
  }
}

/* 服务分类渲染 - 按分类渲染服务项目 */
function renderServicesByCategory() {
  const drinks = CatCafeData.services.filter(s => s.category === '饮品');
  const snacks = CatCafeData.services.filter(s => s.category === '零食');

  document.getElementById('drinksList').innerHTML = renderServiceCards(drinks);
  document.getElementById('snacksList').innerHTML = renderServiceCards(snacks);
}

/* 服务卡片渲染 - 渲染单个服务项目的卡片 */
function renderServiceCards(services) {
  return services.map(service => `
    <div class="card">
      <img src="${getImgPath(service.image)}" alt="${service.name}" class="card-img">
      <div class="card-body">
        <h3 class="card-title">${service.name}</h3>
        <p class="card-text">${service.description}</p>
        ${service.popular ? '<span class="badge badge-warning" style="margin-bottom: 10px;">热门</span>' : ''}
        <div class="card-actions">
          <span class="card-price" style="font-size: 20px;">
            ${service.price === 0 ? '免费' : '¥' + service.price}
          </span>
          ${service.price > 0 ? `<button class="btn btn-sm btn-primary" onclick="addToCart('${service.id}')">加入购物车</button>` : '<button class="btn btn-sm btn-primary">了解详情</button>'}
        </div>
      </div>
    </div>
  `).join('');
}

/* 购物车功能 - 添加、更新、删除、结算 */
function addToCart(serviceId) {
  if (typeof serviceId === 'string') {
    serviceId = parseInt(serviceId, 10);
  }
  Utils.cart.addItem(serviceId, 1);
  updateCartCount();
  Utils.notification.success('已添加到购物车');
}

function updateCartCount() {
  const count = Utils.cart.getItemCount();
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = count;
  });
  document.querySelectorAll('#floatingCartCount').forEach(el => {
    el.textContent = count;
  });
  if (document.getElementById('cartItems')) {
    renderCart();
  }
}

/* 购物车渲染 - 渲染购物车中的商品列表 */
function renderCart() {
  const cartContainer = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartTotal = document.getElementById('cartTotal');
  const cartSection = document.getElementById('cartSection');
  
  if (!cartContainer) return;
  
  const cart = Utils.cart.getCart();
  
  if (cart.length === 0) {
    if (cartSection) cartSection.style.display = 'none';
    if (cartEmpty) cartEmpty.style.display = 'block';
    return;
  }
  
  if (cartSection) cartSection.style.display = 'block';
  if (cartEmpty) cartEmpty.style.display = 'none';
  
  let total = 0;
  
  cartContainer.innerHTML = cart.map(item => {
    const service = CatCafeData.services.find(s => s.id === item.serviceId);
    if (!service) return '';
    
    const itemTotal = service.price * item.quantity;
    total += itemTotal;
    
    return `
      <div class="cart-item">
        <img src="${getImgPath(service.image)}" alt="${service.name}" class="cart-item-img">
        <div class="cart-item-info">
          <h4>${service.name}</h4>
          <p>¥${service.price}</p>
        </div>
        <div class="cart-item-quantity">
          <button class="btn btn-sm" onclick="changeCartQuantity('${item.serviceId}', ${item.quantity - 1})">-</button>
          <span>${item.quantity}</span>
          <button class="btn btn-sm" onclick="changeCartQuantity('${item.serviceId}', ${item.quantity + 1})">+</button>
        </div>
        <div class="cart-item-price">¥${itemTotal}</div>
        <button class="btn btn-sm btn-outline" onclick="removeFromCart('${item.serviceId}')">删除</button>
      </div>
    `;
  }).join('');
  
  if (cartTotal) {
    cartTotal.textContent = '¥' + total;
  }
}

/* 跳转购物车 - 跳转到购物车页面 */
function scrollToCart() {
  const currentPath = window.location.pathname;
  let targetUrl = 'html/services.html#cart';
  
  if (currentPath.includes('html/')) {
    targetUrl = 'services.html#cart';
  }
  
  window.location.href = targetUrl;
}

function changeCartQuantity(serviceId, quantity) {
  if (quantity <= 0) {
    removeFromCart(serviceId);
    return;
  }
  Utils.cart.updateQuantity(serviceId, quantity);
  updateCartCount();
  renderCart();
}

function removeFromCart(serviceId) {
  Utils.cart.removeItem(serviceId);
  updateCartCount();
  renderCart();
  Utils.notification.info('已从购物车移除');
}

function clearCart() {
  Utils.cart.clearCart();
  updateCartCount();
  renderCart();
  Utils.notification.info('购物车已清空');
}

function checkout() {
  const cart = Utils.cart.getCart();
  if (cart.length === 0) {
    Utils.notification.warning('购物车是空的');
    return;
  }
  Utils.notification.success('结算成功！感谢您的购买');
  Utils.cart.clearCart();
  updateCartCount();
  renderCart();
}

/* 用户管理 - 登录、退出、个人信息更新 */
function initUser() {
  let user = Utils.user.getCurrentUser();
  if (!user) {
    user = Utils.user.getDefaultUser();
    Utils.user.setCurrentUser(user);
  }
  if (user.avatar && user.avatar.startsWith('../')) {
    user.avatar = user.avatar.slice(3);
    Utils.user.setCurrentUser(user);
  }
  updateUserDisplay(user);
}

/* 通知样式初始化 - 创建通知提示的CSS样式 */
function initNotificationStyle() {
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
}

/* 导航登录状态更新 - 根据登录状态更新导航栏的用户按钮 */
function updateNavForLoginStatus() {
  const userActions = document.querySelector('.user-actions');
  if (!userActions) return;

  const isLoggedIn = Utils.user.isLoggedIn();
  const pathname = window.location.pathname;
  const isInSubDir = pathname.includes('/html/') || pathname.includes('\\html\\');
  const profileHref = isInSubDir ? 'profile.html' : 'html/profile.html';

  if (isLoggedIn) {
    const user = Utils.user.getCurrentUser();
    const avatarSrc = getImgPath(user.avatar);
    userActions.innerHTML = `
      <a href="${profileHref}" class="user-profile" style="display: flex; align-items: center; gap: 8px; text-decoration: none; color: var(--primary-color); padding: 6px 12px; border-radius: 20px; transition: all 0.3s; border: 1px solid transparent;">
        <img src="${avatarSrc}" alt="头像" class="avatar avatar-sm" style="width: 32px; height: 32px;">
        <span style="font-weight: 500;">${user.nickname}</span>
      </a>
    `;
  } else {
    userActions.innerHTML = `
      <button class="btn btn-sm" style="background: transparent; border: 2px solid var(--secondary-color); color: var(--primary-color);" onclick="showLoginModal()">登录</button>
    `;
  }
}

/* 用户显示更新 - 更新页面上的用户显示信息 */
function updateUserDisplay(user) {
  updateNavForLoginStatus();
}

/* 显示登录弹窗 - 弹出登录表单 */
function showLoginModal() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.id = 'loginModal';
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">欢迎来到萌爪猫咖</h3>
        <button class="modal-close" onclick="closeLoginModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label">手机号</label>
          <input type="tel" class="form-control" id="loginPhone" placeholder="请输入手机号" value="13800008888">
        </div>
        <div class="form-group">
          <label class="form-label">密码</label>
          <input type="password" class="form-control" id="loginPassword" placeholder="请输入密码" value="123456">
        </div>
        <button class="btn btn-primary" style="width: 100%;" onclick="handleLogin()">登录</button>
        <p style="text-align: center; margin-top: 15px; color: var(--text-light);">
          演示账号，自动登录
        </p>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

/* 关闭登录弹窗 - 移除登录弹窗 */
function closeLoginModal() {
  const modal = document.getElementById('loginModal');
  if (modal) modal.remove();
}

/* 处理登录 - 使用默认用户登录 */
function handleLogin() {
  const user = Utils.user.getDefaultUser();
  Utils.user.setCurrentUser(user);
  Utils.notification.success('登录成功！欢迎回来，' + user.nickname);
  closeLoginModal();
  updateNavForLoginStatus();
}

/* 处理退出 - 清除当前用户登录状态 */
function handleLogout() {
  Utils.user.clearCurrentUser();
  const defaultUser = Utils.user.getDefaultUser();
  Utils.user.setCurrentUser(defaultUser);
  Utils.notification.success('已退出登录');
  updateNavForLoginStatus();
  window.location.href = 'index.html';
}

/* 订单管理 - 获取、保存、创建、取消、确认、删除订单 */
function getOrders() {
  return Utils.storage.get('orders') || [];
}

/* 订单保存 - 将订单列表保存到存储 */
function saveOrders(orders) {
  return Utils.storage.set('orders', orders);
}

/* 订单创建 - 创建新的预约订单 */
function createOrder(orderData) {
  if (!isSlotAvailable(orderData.catId, orderData.date, orderData.time)) {
    return { error: '该时间段已被预约，请选择其他时间' };
  }
  
  const orders = getOrders();
  const newOrder = {
    id: Utils.order.generateId(),
    userId: Utils.user.getCurrentUser().id,
    catId: orderData.catId,
    catName: orderData.catName,
    date: orderData.date,
    time: orderData.time,
    price: orderData.price,
    status: 'pending',
    createdAt: new Date().toISOString(),
    notes: orderData.notes || ''
  };
  orders.unshift(newOrder);
  saveOrders(orders);
  updateCatAvailability(orderData.catId);
  return newOrder;
}

/* 订单取消 - 取消指定的预约订单 */
function cancelOrder(orderId) {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    const order = orders[index];
    orders[index].status = 'cancelled';
    orders[index].cancelledAt = new Date().toISOString();
    saveOrders(orders);
    updateCatAvailability(order.catId);
    return true;
  }
  return false;
}

/* 订单确认 - 确认完成预约订单 */
function confirmOrder(orderId) {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    orders[index].status = 'completed';
    orders[index].confirmedAt = new Date().toISOString();
    saveOrders(orders);
    return true;
  }
  return false;
}

/* 订单删除 - 删除指定的预约订单 */
function deleteOrder(orderId) {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    const order = orders[index];
    orders.splice(index, 1);
    saveOrders(orders);
    updateCatAvailability(order.catId);
    return true;
  }
  return false;
}

/* 获取用户订单 - 获取当前用户的所有订单 */
function getUserOrders() {
  const user = Utils.user.getCurrentUser();
  const orders = getOrders();
  return orders.filter(o => o.userId === user.id);
}

/* 预约管理 - 检查空位、获取已预约、更新猫咪可用状态 */
function isSlotAvailable(catId, date, time) {
  const orders = getOrders();
  const conflictingOrder = orders.find(o => 
    o.catId === catId && 
    o.date === date && 
    o.time === time && 
    o.status === 'pending'
  );
  return !conflictingOrder;
}

/* 获取已预约时间 - 获取指定猫咪和日期的已预约时间段 */
function getBookedSlots(catId, date) {
  const orders = getOrders();
  return orders
    .filter(o => 
      o.catId === catId && 
      o.date === date && 
      o.status === 'pending'
    )
    .map(o => o.time);
}

/* 更新猫咪可用状态 - 根据预约情况更新猫咪是否可预约 */
function updateCatAvailability(catId) {
  const orders = getOrders();
  const cat = CatCafeData.cats.find(c => c.id === catId);
  if (!cat) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const futureOrders = orders.filter(o => 
    o.catId === catId && 
    o.status === 'pending' &&
    new Date(o.date) >= today
  );
  
  const totalSlots = CatCafeData.timeSlots.length;
  const bookedSlots = new Set();
  
  futureOrders.forEach(o => {
    bookedSlots.add(`${o.date}-${o.time}`);
  });
  
  const datesWithOrders = new Set();
  bookedSlots.forEach(slot => {
    const date = slot.split('-')[0];
    datesWithOrders.add(date);
  });

  const todayStr = Utils.date.getToday();
  const hasAnyBookingToday = datesWithOrders.has(todayStr);
  cat.available = !hasAnyBookingToday;
}

/* 更新所有猫咪可用状态 - 批量更新所有猫咪的预约状态 */
function updateAllCatsAvailability() {
  CatCafeData.cats.forEach(cat => {
    updateCatAvailability(cat.id);
  });
}

/* 获取可用猫咪 - 获取指定时间段可预约的猫咪列表 */
function getAvailableCatsForSlot(date, time) {
  return CatCafeData.cats.filter(cat => {
    return isSlotAvailable(cat.id, date, time);
  });
}

/* 图片路径处理 - 自动添加正确的图片目录路径 */
function getImgPath(path) {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;
  let cleanPath = path.startsWith('../') ? path.slice(3) : path;
  const pathname = window.location.pathname;
  const isInSubDir = pathname.includes('/html/') || pathname.includes('\\html\\');
  return isInSubDir ? '../' + cleanPath : cleanPath;
}

window.getImgPath = getImgPath;

window.closeLoginModal = closeLoginModal;
window.handleLogin = handleLogin;
window.handleLogout = handleLogout;
window.showLoginModal = showLoginModal;

/* 渲染函数 - 生成HTML内容 */
function renderFeaturedCats() {
  updateAllCatsAvailability();
  const container = document.getElementById('featuredCats');
  if (!container) return;
  const featuredCats = CatCafeData.cats.filter(cat => cat.featured).slice(0, 4);
  
  container.innerHTML = featuredCats.map(cat => `
    <div class="card" onclick="window.location.href='html/cats.html'">
      <img src="${getImgPath(cat.image)}" alt="${cat.name}" class="card-img">
      <div class="card-body">
        <h3 class="card-title">${cat.name}</h3>
        <p class="card-text">${cat.breed}</p>
        <div class="tag-group">
          ${(cat.features || []).slice(0, 3).map(f => `<span class="tag">${f}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* 猫咪列表渲染 - 渲染猫咪卡片列表，支持筛选 */
function renderAllCats(containerId = 'catsGrid', filter = 'all') {
  const container = document.getElementById(containerId);
  const emptyState = document.getElementById('emptyState');
  if (!container) return;

  updateAllCatsAvailability();
  
  let cats = CatCafeData.cats;

  if (filter === 'available') {
    cats = cats.filter(cat => cat.available);
  } else if (filter === 'male') {
    cats = cats.filter(cat => cat.gender === '公');
  } else if (filter === 'female') {
    cats = cats.filter(cat => cat.gender === '母');
  }

  if (cats.length === 0) {
    container.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  container.style.display = 'grid';
  if (emptyState) emptyState.style.display = 'none';

  container.innerHTML = cats.map(cat => `
    <div class="card">
      <img src="${getImgPath(cat.image)}" alt="${cat.name}" class="card-img">
      <div class="card-body">
        <h3 class="card-title">${cat.name}</h3>
        <p class="card-text">${cat.breed}</p>
        <div class="tag-group">
          <span class="tag">${cat.age}岁</span>
          <span class="tag">${cat.gender}</span>
          <span class="tag">${cat.personality}</span>
        </div>
        <div class="card-actions">
          ${cat.available
            ? `<span class="badge badge-success">可预约</span>`
            : `<span class="badge badge-warning">已被预约</span>`
          }
          <button class="btn btn-sm" style="background: var(--primary-color); color: white; border: none;" onclick="showCatDetail(${cat.id})">查看详情</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderFeaturedServices() {
  const container = document.getElementById('featuredServices');
  if (!container) return;
  const services = CatCafeData.services.slice(0, 4);

  container.innerHTML = services.map(service => `
    <div class="card">
      <img src="${getImgPath(service.image)}" alt="${service.name}" class="card-img">
      <div class="card-body">
        <h3 class="card-title">${service.name}</h3>
        <p class="card-text">${service.description}</p>
        <div class="card-actions">
          <span class="card-price">
            ${service.price === 0 ? '免费' : '¥' + service.price}
          </span>
          <span class="badge badge-primary">${service.category}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const container = document.getElementById('testimonialsList');
  if (!container) return;
  
  const storedTestimonials = Utils.storage.get('testimonials') || [];
  const allTestimonials = [...storedTestimonials, ...CatCafeData.testimonials];
  const testimonials = allTestimonials.slice(0, 4);

  const typeStyles = {
    'consult': { bg: '#7A8B99', color: 'white' },
    'suggestion': { bg: '#A65A8A', color: 'white' },
    'complaint': { bg: '#E6A23C', color: '#333' },
    'praise': { bg: '#6B8E5A', color: 'white' },
    'other': { bg: '#9E9E9E', color: 'white' }
  };

  container.innerHTML = testimonials.map(t => {
    const type = t.type || 'other';
    const typeText = Utils.testimonial.getTypeText(type);
    const style = typeStyles[type] || typeStyles['other'];
    
    return `
    <div class="card testimonial-card">
      <div class="card-body">
        <span class="badge" style="background: ${style.bg}; color: ${style.color}; margin-bottom: 10px; display: inline-block;">${typeText}</span>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <img src="${getImgPath(t.avatar)}" alt="头像" class="avatar avatar-sm">
          <div>
            <div class="testimonial-author-name">${t.author}</div>
            <div class="testimonial-author-date">${t.date}</div>
          </div>
        </div>
      </div>
    </div>
  `}).join('');
}

function addTestimonial(testimonial) {
  const stored = Utils.storage.get('testimonials') || [];
  const newTestimonial = {
    id: Date.now(),
    text: testimonial.text,
    author: testimonial.author,
    avatar: testimonial.avatar || 'img/喵屿空间.png',
    date: Utils.date.formatDate(new Date()),
    type: testimonial.type || 'other'
  };
  stored.unshift(newTestimonial);
  Utils.storage.set('testimonials', stored);
  return newTestimonial;
}

window.renderFeaturedCats = renderFeaturedCats;
window.renderAllCats = renderAllCats;
window.renderFeaturedServices = renderFeaturedServices;
window.renderTestimonials = renderTestimonials;
window.addTestimonial = addTestimonial;
window.renderServicesByCategory = renderServicesByCategory;
window.renderServiceCards = renderServiceCards;
window.addToCart = addToCart;
window.updateCartCount = updateCartCount;
window.renderCart = renderCart;
window.scrollToCart = scrollToCart;
window.changeCartQuantity = changeCartQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.checkout = checkout;
window.initCatsPage = initCatsPage;
window.initServicesPage = initServicesPage;
window.initProfilePage = initProfilePage;
window.getOrders = getOrders;
window.getUserOrders = getUserOrders;
window.isSlotAvailable = isSlotAvailable;
window.getBookedSlots = getBookedSlots;
window.getAvailableCatsForSlot = getAvailableCatsForSlot;
window.confirmOrder = confirmOrder;
window.deleteOrder = deleteOrder;
window.loadUserProfile = loadUserProfile;
window.loadFavoriteCats = loadFavoriteCats;
window.loadStatistics = loadStatistics;

let currentCatId = null;

function showCatDetail(catId) {
  const cat = CatCafeData.cats.find(c => c.id === catId);
  if (!cat) return;

  currentCatId = catId;
  const modal = document.getElementById('catDetailModal');
  if (!modal) return;

  document.getElementById('modalCatName').textContent = cat.name;
  document.getElementById('modalCatContent').innerHTML = `
    <img src="${getImgPath(cat.image)}" alt="${cat.name}" style="width: 100%; height: 250px; object-fit: contain; border-radius: 8px; margin-bottom: 20px; background: var(--bg-warm);">
    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px;">
      <div>
        <div style="color: var(--text-light); font-size: 14px;">品种</div>
        <div style="font-weight: 600;">${cat.breed}</div>
      </div>
      <div>
        <div style="color: var(--text-light); font-size: 14px;">年龄</div>
        <div style="font-weight: 600;">${cat.age}岁</div>
      </div>
      <div>
        <div style="color: var(--text-light); font-size: 14px;">性别</div>
        <div style="font-weight: 600;">${cat.gender}</div>
      </div>
      <div>
        <div style="color: var(--text-light); font-size: 14px;">毛色</div>
        <div style="font-weight: 600;">${cat.color}</div>
      </div>
    </div>
    <div style="margin-bottom: 15px;">
      <div style="color: var(--text-light); font-size: 14px;">性格特点</div>
      <div style="font-weight: 600;">${cat.personality}</div>
    </div>
    <div>
      <div style="color: var(--text-light); font-size: 14px;">详细介绍</div>
      <p style="margin-top: 5px;">${cat.description}</p>
    </div>
  `;

  const bookBtn = document.getElementById('modalBookBtn');
  if (bookBtn) {
    if (cat.available) {
      bookBtn.href = `booking.html?catId=${cat.id}`;
      bookBtn.style.display = 'inline-block';
    } else {
      bookBtn.style.display = 'none';
    }
  }

  const favoriteBtn = document.getElementById('modalFavoriteBtn');
  if (favoriteBtn) {
    const user = Utils.user.getCurrentUser();
    const favoriteIds = user?.favoriteCats || [];
    const isFavorited = favoriteIds.includes(catId);
    if (isFavorited) {
      favoriteBtn.innerHTML = '♥ 已收藏';
      favoriteBtn.style.background = 'var(--primary)';
      favoriteBtn.style.color = 'white';
      favoriteBtn.style.borderColor = 'var(--primary)';
    } else {
      favoriteBtn.innerHTML = '♡ 收藏';
      favoriteBtn.style.background = '';
      favoriteBtn.style.color = '';
      favoriteBtn.style.borderColor = '';
    }
  }

  modal.classList.add('active');
}

function closeCatModal() {
  const modal = document.getElementById('catDetailModal');
  if (modal) modal.classList.remove('active');
}

function toggleFavorite() {
  const user = Utils.user.getCurrentUser();
  if (!user) {
    Utils.notification.warning('请先登录后再收藏');
    return;
  }

  if (!currentCatId) return;

  let favoriteIds = user.favoriteCats ? [...user.favoriteCats] : [];
  const index = favoriteIds.indexOf(currentCatId);
  
  if (index === -1) {
    favoriteIds.push(currentCatId);
    Utils.notification.success('收藏成功');
  } else {
    favoriteIds.splice(index, 1);
    Utils.notification.info('已取消收藏');
  }

  user.favoriteCats = favoriteIds;
  Utils.user.setCurrentUser(user);

  const favoriteBtn = document.getElementById('modalFavoriteBtn');
  if (favoriteBtn) {
    if (favoriteIds.includes(currentCatId)) {
      favoriteBtn.innerHTML = '♥ 已收藏';
      favoriteBtn.style.background = 'var(--primary)';
      favoriteBtn.style.color = 'white';
      favoriteBtn.style.borderColor = 'var(--primary)';
    } else {
      favoriteBtn.innerHTML = '♡ 收藏';
      favoriteBtn.style.background = '';
      favoriteBtn.style.color = '';
      favoriteBtn.style.borderColor = '';
    }
  }
}

function removeFavorite(catId) {
  const user = Utils.user.getCurrentUser();
  if (!user) {
    Utils.notification.warning('请先登录后再操作');
    return;
  }

  let favoriteIds = user.favoriteCats ? [...user.favoriteCats] : [];
  const index = favoriteIds.indexOf(catId);
  
  if (index !== -1) {
    favoriteIds.splice(index, 1);
    user.favoriteCats = favoriteIds;
    Utils.user.setCurrentUser(user);
    Utils.notification.info('已取消收藏');
    loadFavoriteCats();
  }
}

window.showCatDetail = showCatDetail;
window.closeCatModal = closeCatModal;
window.toggleFavorite = toggleFavorite;
window.removeFavorite = removeFavorite;
