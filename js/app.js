// Vue 应用主文件
const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            cartActive: false,
            productModalActive: false,
            showOrderHistory: false,
            showNotification: false,
            notificationMessage: '',
            searchKeyword: '',
            user: null,
            showLogin: false,
            activeCategory: 'all',
            sortBy: 'default',
            priceRange: {
                min: null,
                max: null
            },
            showFavoritesOnly: false,
            displayedCount: 10,
            selectedProduct: null,
            categories: mockData.categories,
            products: mockData.products,
            cartItems: [],
            orderHistory: mockData.orderHistory
        }
    },
    computed: {
        filteredProducts() {
            let filtered = this.products;
            
            // 分类筛选
            if (this.activeCategory !== 'all') {
                filtered = filtered.filter(product => product.category === this.activeCategory);
            }
            
            // 搜索筛选
            if (this.searchKeyword) {
                const keyword = this.searchKeyword.toLowerCase();
                filtered = filtered.filter(product => 
                    product.name.toLowerCase().includes(keyword) ||
                    (product.description && product.description.toLowerCase().includes(keyword))
                );
            }
            
            // 价格筛选
            if (this.priceRange.min !== null && this.priceRange.min !== '') {
                filtered = filtered.filter(product => product.price >= this.priceRange.min);
            }
            if (this.priceRange.max !== null && this.priceRange.max !== '') {
                filtered = filtered.filter(product => product.price <= this.priceRange.max);
            }
            
            // 收藏筛选
            if (this.showFavoritesOnly) {
                filtered = filtered.filter(product => product.isFavorited);
            }
            
            // 排序
            if (this.sortBy === 'price_asc') {
                filtered = filtered.sort((a, b) => a.price - b.price);
            } else if (this.sortBy === 'price_desc') {
                filtered = filtered.sort((a, b) => b.price - a.price);
            } else if (this.sortBy === 'sales_desc') {
                filtered = filtered.sort((a, b) => b.sales - a.sales);
            }
            
            return filtered;
        },
        displayedProducts() {
            return this.filteredProducts.slice(0, this.displayedCount);
        },
        hasMoreProducts() {
            return this.displayedCount < this.filteredProducts.length;
        },
        currentSectionTitle() {
            if (this.showFavoritesOnly) return '我的收藏';
            if (this.searchKeyword) return `搜索 "${this.searchKeyword}" 的结果`;
            if (this.activeCategory !== 'all') {
                const category = this.categories.find(c => c.id === this.activeCategory);
                return category ? category.name : '商品列表';
            }
            return '热门推荐';
        },
        cartTotalItems() {
            return this.cartItems.reduce((total, item) => total + item.quantity, 0);
        },
        cartTotalPrice() {
            return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
        }
    },
    methods: {
        setActiveCategory(categoryId) {
            this.activeCategory = categoryId;
            this.displayedCount = 10;
        },
        searchProducts() {
            this.displayedCount = 10;
        },
        applyFilters() {
            this.displayedCount = 10;
        },
        loadMoreProducts() {
            this.displayedCount += 10;
        },
        toggleCart() {
            this.cartActive = !this.cartActive;
        },
        showProductDetail(product) {
            this.selectedProduct = product;
            this.productModalActive = true;
        },
        closeProductModal() {
            this.productModalActive = false;
            this.selectedProduct = null;
        },
        toggleFavorite(product) {
            product.isFavorited = !product.isFavorited;
            this.showNotificationMessage(
                product.isFavorited ? 
                `${product.name} 已添加到收藏` : 
                `${product.name} 已从收藏移除`
            );
            
            // 保存到本地存储
            this.saveFavorites();
        },
        toggleFavorites() {
            this.showFavoritesOnly = !this.showFavoritesOnly;
            this.displayedCount = 10;
        },
        addToCart(product) {
            const existingItem = this.cartItems.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                this.cartItems.push({
                    ...product,
                    quantity: 1
                });
            }
            
            this.showNotificationMessage(`${product.name} 已添加到购物车！`);
        },
        removeFromCart(item) {
            this.cartItems = this.cartItems.filter(cartItem => cartItem.id !== item.id);
            this.showNotificationMessage(`${item.name} 已从购物车移除`);
        },
        increaseQuantity(item) {
            item.quantity++;
        },
        decreaseQuantity(item) {
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                this.removeFromCart(item);
            }
        },
        checkout() {
            if (this.cartItems.length > 0) {
                // 创建新订单
                const newOrder = {
                    id: 'ORD' + Date.now(),
                    date: new Date().toISOString().split('T')[0],
                    total: this.cartTotalPrice,
                    status: '待发货',
                    products: this.cartItems.map(item => ({
                        id: item.id,
                        name: item.name,
                        image: item.image
                    }))
                };
                
                this.orderHistory.unshift(newOrder);
                this.showNotificationMessage(`订单提交成功！总金额：¥${this.cartTotalPrice}`);
                this.cartItems = [];
                this.cartActive = false;
            }
        },
        showNotificationMessage(message) {
            this.notificationMessage = message;
            this.showNotification = true;
            
            setTimeout(() => {
                this.showNotification = false;
            }, 2000);
        },
        saveFavorites() {
            const favorites = this.products
                .filter(product => product.isFavorited)
                .map(product => product.id);
            localStorage.setItem('favorites', JSON.stringify(favorites));
        },
        loadFavorites() {
            const savedFavorites = localStorage.getItem('favorites');
            if (savedFavorites) {
                const favoriteIds = JSON.parse(savedFavorites);
                this.products.forEach(product => {
                    product.isFavorited = favoriteIds.includes(product.id);
                });
            }
        }
    },
    mounted() {
        // 从本地存储加载购物车数据
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cartItems = JSON.parse(savedCart);
        }
        
        // 加载收藏数据
        this.loadFavorites();
        
        // 模拟用户登录
        setTimeout(() => {
            this.user = { name: '淘宝用户', level: 'VIP5' };
        }, 1000);
    },
    watch: {
        cartItems: {
            handler(newCart) {
                // 保存购物车数据到本地存储
                localStorage.setItem('cart', JSON.stringify(newCart));
            },
            deep: true
        }
    }
});

// 注册组件（如果需要）
// app.component('product-card', ProductCard);

// 挂载应用
app.mount('#app');