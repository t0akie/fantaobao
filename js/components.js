// Vue 组件定义

// 商品卡片组件
const ProductCard = {
    props: ['product'],
    template: `
        <div class="product-card">
            <img :src="product.image" :alt="product.name" class="product-image">
            <button class="favorite-btn" :class="{ active: product.isFavorited }" @click.stop="$emit('toggle-favorite', product)">
                <i class="fas" :class="product.isFavorited ? 'fa-heart' : 'fa-heart'"></i>
            </button>
            <div class="product-info">
                <h3 class="product-name">{{ product.name }}</h3>
                <p class="product-price">¥{{ product.price }}</p>
                <p class="product-original-price" v-if="product.originalPrice">¥{{ product.originalPrice }}</p>
                <p class="product-sales">已售{{ product.sales }}件</p>
                <p class="product-rating" v-if="product.rating">
                    <span v-for="n in 5" :key="n">
                        <i class="fas fa-star" :class="{ 'active': n <= product.rating }"></i>
                    </span>
                    ({{ product.reviewCount }}评价)
                </p>
            </div>
        </div>
    `
};

// 分类项组件
const CategoryItem = {
    props: ['category'],
    template: `
        <div class="category-item">
            <div class="category-icon">
                <i :class="category.icon"></i>
            </div>
            <div class="category-name">{{ category.name }}</div>
        </div>
    `
};

// 购物车商品项组件
const CartItem = {
    props: ['item'],
    template: `
        <div class="cart-item">
            <img :src="item.image" :alt="item.name" class="cart-item-image">
            <div class="cart-item-details">
                <h3 class="cart-item-name">{{ item.name }}</h3>
                <p class="cart-item-price">¥{{ item.price }}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" @click="$emit('decrease-quantity', item)">-</button>
                    <input type="text" class="quantity-input" :value="item.quantity" readonly>
                    <button class="quantity-btn" @click="$emit('increase-quantity', item)">+</button>
                </div>
                <button class="remove-item" @click="$emit('remove-item', item)">删除</button>
            </div>
        </div>
    `
};

// 订单项组件
const OrderItem = {
    props: ['order'],
    template: `
        <div class="order-item">
            <div class="order-header">
                <span>订单号: {{ order.id }}</span>
                <span>日期: {{ order.date }}</span>
                <span>总价: ¥{{ order.total }}</span>
                <span>状态: {{ order.status }}</span>
            </div>
            <div class="order-products">
                <div class="order-product" v-for="product in order.products" :key="product.id">
                    <img :src="product.image" :alt="product.name" class="order-product-image">
                    <p class="order-product-name">{{ product.name }}</p>
                </div>
            </div>
        </div>
    `
};