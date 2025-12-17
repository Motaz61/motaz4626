
class LocalStorageManager {
    constructor() {
        this.storageKey = 'carPartsUserData';
        this.init();
    }

    init() {
        // تحديث سنة حقوق النشر تلقائياً
        this.updateCopyrightYear();
        
        // تحميل البيانات عند فتح الصفحة
        this.loadUserData();
        
        // إضافة مستمعي الأحداث
        this.addEventListeners();
        
        // التحقق من حالة تسجيل الدخول
        this.checkLoginStatus();
    }

    // تحديث سنة حقوق النشر
    updateCopyrightYear() {
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    // حفظ بيانات المستخدم
    saveUserData() {
        const userData = {
            fullname: document.getElementById('fullname').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
            remember: document.getElementById('remember').checked,
            lastLogin: new Date().toISOString(),
            isLoggedIn: true
        };

        try {
            localStorage.setItem(this.storageKey, JSON.stringify(userData));
            this.showNotification('تم حفظ بيانات المستخدم بنجاح!', 'success');
            this.updateStorageStatus('تم حفظ البيانات بنجاح');
            this.updateUIAfterLogin(userData.fullname);
            return true;
        } catch (error) {
            this.showNotification('حدث خطأ أثناء حفظ البيانات', 'error');
            return false;
        }
    }

    // تحميل بيانات المستخدم
    loadUserData() {
        try {
            const savedData = localStorage.getItem(this.storageKey);
            if (savedData) {
                const userData = JSON.parse(savedData);
                
                // ملء حقول النموذج
                document.getElementById('fullname').value = userData.fullname || '';
                document.getElementById('email').value = userData.email || '';
                document.getElementById('password').value = userData.password || '';
                document.getElementById('remember').checked = userData.remember || false;
                
                this.updateStorageStatus('تم تحميل البيانات المحفوظة');
                
                // إذا كان المستخدم مسجلاً دخولاً
                if (userData.isLoggedIn && userData.fullname) {
                    this.updateUIAfterLogin(userData.fullname);
                }
                
                return userData;
            }
        } catch (error) {
            this.showNotification('حدث خطأ أثناء تحميل البيانات', 'error');
        }
        return null;
    }

    // حذف بيانات المستخدم
    clearUserData() {
        try {
            localStorage.removeItem(this.storageKey);
            this.showNotification('تم حذف بيانات المستخدم بنجاح', 'success');
            this.updateStorageStatus('لم يتم حفظ بيانات بعد');
            this.resetLoginForm();
            return true;
        } catch (error) {
            this.showNotification('حدث خطأ أثناء حذف البيانات', 'error');
            return false;
        }
    }

    // تحديث حالة التخزين
    updateStorageStatus(message) {
        const statusElement = document.getElementById('status-text');
        if (statusElement) {
            statusElement.textContent = message;
            
            // تحديث الأيقونة بناءً على الحالة
            const icon = document.querySelector('.storage-status i');
            if (icon && message.includes('تم')) {
                icon.style.color = '#2ecc71';
            } else {
                icon.style.color = '#3498DB';
            }
        }
    }

    // تحديث واجهة المستخدم بعد تسجيل الدخول
    updateUIAfterLogin(userName) {
        // تحديث زر تسجيل الدخول في القائمة
        const userDisplay = document.getElementById('user-name-display');
        const footerUserDisplay = document.getElementById('footer-user-name');
        const loginBtn = document.querySelector('.login-btn-nav');
        const loginBtnText = document.getElementById('login-btn-text');
        const loginSubtitle = document.getElementById('login-subtitle');
        
        if (userDisplay) userDisplay.textContent =` مرحباً ${userName}`;
        if (footerUserDisplay) footerUserDisplay.textContent =` مرحباً ${userName}`;
        if (loginBtn) loginBtn.classList.add('user-logged-in');
        if (loginBtnText) loginBtnText.textContent = 'تسجيل الخروج';
        if (loginSubtitle) loginSubtitle.textContent =` مرحباً بك ${userName}`;
    }

    // إعادة تعيين نموذج تسجيل الدخول
    resetLoginForm() {
        // إعادة تعيين الحقول
        document.getElementById('fullname').value = '';
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
        document.getElementById('remember').checked = false;
        
        // إعادة تعيين الواجهة
        const userDisplay = document.getElementById('user-name-display');
        const footerUserDisplay = document.getElementById('footer-user-name');
        const loginBtn = document.querySelector('.login-btn-nav');
        const loginBtnText = document.getElementById('login-btn-text');
        const loginSubtitle = document.getElementById('login-subtitle');
        
        if (userDisplay) userDisplay.textContent = 'تسجيل الدخول';
        if (footerUserDisplay) footerUserDisplay.textContent = 'تسجيل الدخول';
        if (loginBtn) loginBtn.classList.remove('user-logged-in');
        if (loginBtnText) loginBtnText.textContent = 'تسجيل الدخول';
        if (loginSubtitle) loginSubtitle.textContent = 'قم بتسجيل الدخول للوصول إلى حسابك';
    }

    // التحقق من حالة تسجيل الدخول
    checkLoginStatus() {
        const savedData = localStorage.getItem(this.storageKey);
        if (savedData) {
            try {
                const userData = JSON.parse(savedData);
                if (userData.isLoggedIn && userData.fullname) {
                    this.updateUIAfterLogin(userData.fullname);
                }
            } catch (error) {
                console.error('Error parsing user data:', error);
            }
        }
    }

    // تسجيل الدخول/الخروج
    toggleLogin() {
        const savedData = localStorage.getItem(this.storageKey);
        const loginBtn = document.querySelector('.login-btn-nav');
        
        if (savedData && loginBtn.classList.contains('user-logged-in')) {
            // تسجيل الخروج
            try {
                const userData = JSON.parse(savedData);
                userData.isLoggedIn = false;
                localStorage.setItem(this.storageKey, JSON.stringify(userData));
                this.resetLoginForm();
                this.showNotification('تم تسجيل الخروج بنجاح', 'success');
            } catch (error) {
                this.showNotification('حدث خطأ أثناء تسجيل الخروج', 'error');
            }
        } else {
            // تسجيل الدخول
            this.saveUserData();
        }
    }

    // إضافة مستمعي الأحداث
    addEventListeners() {
        // زر حفظ البيانات
        const saveBtn = document.getElementById('save-data');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveUserData());
        }

        // زر تحميل البيانات
        const loadBtn = document.getElementById('load-data');
        if (loadBtn) {
            loadBtn.addEventListener('click', () => {
                const data = this.loadUserData();
                if (data) {
                    this.showNotification('تم تحميل البيانات المحفوظة', 'success');
                }
            });
        }

        // زر حذف البيانات
        const clearBtn = document.getElementById('clear-data');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearUserData());
        }

        // نموذج تسجيل الدخول
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.toggleLogin();
            });
        }

        // زر تسجيل الدخول في القائمة
        const loginNavBtn = document.querySelector('.login-btn-nav');
        if (loginNavBtn) {
            loginNavBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleLogin();
                
                // التمرير السلس إلى قسم تسجيل الدخول
                const loginSection = document.getElementById('login');
                if (loginSection && !loginNavBtn.classList.contains('user-logged-in')) {
                    window.scrollTo({
                        top: loginSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }

    // عرض الإشعارات
    showNotification(message, type = 'info') {
        // إزالة أي إشعارات سابقة
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // إنشاء الإشعار الجديد
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-exclamation-circle';
        
        notification.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        // عرض الإشعار
        setTimeout(() => notification.classList.add('show'), 100);

        // إخفاء الإشعار بعد 3 ثوانٍ
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
}

// ===== Tab Management =====
class TabManager {
    constructor() {
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        this.init();
    }

    init() {
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn));
        });
    }

    switchTab(selectedBtn) {
        // إزالة النشاط من جميع الأزرار والمحتويات
        this.tabBtns.forEach(b => b.classList.remove('active'));
        this.tabContents.forEach(c => c.classList.remove('active'));
        
        // إضافة النشاط للزر والمحتوى المحدد
        selectedBtn.classList.add('active');
        const tabId = selectedBtn.getAttribute('data-tab') + '-content';
        document.getElementById(tabId).classList.add('active');
    }
}

// ===== Smooth Scrolling =====
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ===== Mobile Navigation =====
class MobileNavigation {
    constructor() {
        this.navToggle = document.querySelector('.nav-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.init();
    }

    init() {
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.toggleMenu());
        }

        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
        this.navToggle.classList.toggle('active');
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.navToggle.classList.remove('active');
    }
}

// ===== Cart Simulation =====
class CartSimulator {
    constructor() {
        this.cartCount = 0;
        this.init();
    }

    init() {
        // زيادة عداد السلة عند النقر على "اطب الآن"
        document.querySelectorAll('.product-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.addToCart();
            });
        });
    }

    addToCart() {
        this.cartCount++;
        // يمكن حفظ عدد المنتجات في localStorage
        localStorage.setItem('cartCount', this.cartCount.toString());
        
        // إظهار إشعار
        this.showNotification('تمت إضافة المنتج إلى السلة بنجاح!', 'success');
    }

    showNotification(message, type) {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-exclamation-circle';
        
        notification.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        // عرض الإشعار
        setTimeout(() => notification.classList.add('show'), 100);

        // إخفاء الإشعار بعد 3 ثوانٍ
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
}

// ===== Initialize Everything When DOM is Loaded =====
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة كل الميزات
    const localStorageManager = new LocalStorageManager();
    const tabManager = new TabManager();
    const smoothScroll = new SmoothScroll();
    const mobileNavigation = new MobileNavigation();
    const cartSimulator = new CartSimulator();

    // تحديث حالة التخزين عند تحميل الصفحة
    const savedData = localStorage.getItem('carPartsUserData');
    const statusElement = document.getElementById('status-text');
    if (statusElement) {
        if (savedData) {
            statusElement.textContent = 'يوجد بيانات محفوظة';
        } else {
            statusElement.textContent = 'لم يتم حفظ بيانات بعد';
        }
    }

    console.log('تم تحميل موقع قطع غيار السيارات بنجاح!');
});