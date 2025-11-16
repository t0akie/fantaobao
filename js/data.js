// 模拟数据
const mockData = {
    categories: [
        { id: 'all', name: '全部', icon: 'fas fa-th-large' },
        { id: 'electronics', name: '电子产品', icon: 'fas fa-mobile-alt' },
        { id: 'clothing', name: '服装', icon: 'fas fa-tshirt' },
        { id: 'books', name: '图书', icon: 'fas fa-book' },
        { id: 'home', name: '家居', icon: 'fas fa-home' },
        { id: 'sports', name: '运动', icon: 'fas fa-running' },
        { id: 'beauty', name: '美妆', icon: 'fas fa-palette' },
        { id: 'food', name: '食品', icon: 'fas fa-utensils' },
        { id: 'toys', name: '玩具', icon: 'fas fa-gamepad' },
        { id: 'other', name: '其他', icon: 'fas fa-ellipsis-h' }
    ],
    
    products: [
        {
            id: 1,
            name: '2025新款冬季加厚羽绒服女中长款',
            price: 399,
            originalPrice: 899,
            sales: 12563,
            category: 'clothing',
            rating: 4.5,
            reviewCount: 342,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '2025新款冬季加厚羽绒服，保暖性能极佳，中长款设计更显身材。采用高品质羽绒填充，轻盈保暖不臃肿。',
            details: [
                '材质: 90%白鸭绒，10%聚酯纤维',
                '填充量: 200g',
                '款式: 中长款',
                '颜色: 黑色/白色/米色'
            ],
            reviews: [
                {
                    id: 1,
                    user: '用户12345',
                    rating: 5,
                    content: '衣服质量很好，保暖效果很棒，这个冬天不怕冷了！',
                    date: '2025-11-05'
                },
                {
                    id: 2,
                    user: '购物达人',
                    rating: 4,
                    content: '款式不错，就是稍微有点重，总体来说很满意。',
                    date: '2025-11-03'
                }
            ]
        },
        {
            id: 2,
            name: 'Apple iPhone 17 Pro Max 5G手机',
            price: 8999,
            originalPrice: 9999,
            sales: 8562,
            category: 'electronics',
            rating: 4.8,
            reviewCount: 1256,
            isFavorited: true,
            image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: 'Apple iPhone 17 Pro Max，搭载A16仿生芯片，4800万像素主摄像头，灵动岛设计，全天候显示。',
            details: [
                '屏幕: 6.7英寸超视网膜XDR显示屏',
                '芯片: A16仿生芯片',
                '摄像头: 4800万像素主摄',
                '存储: 128GB/256GB/512GB/1TB'
            ],
            reviews: [
                {
                    id: 1,
                    user: '果粉一枚',
                    rating: 5,
                    content: '一直用苹果，这次升级很满意，拍照效果太棒了！',
                    date: '2025-11-08'
                }
            ]
        },
        {
            id: 3,
            name: '索尼PS5游戏主机 光驱版',
            price: 3899,
            originalPrice: 4299,
            sales: 4521,
            category: 'electronics',
            rating: 4.7,
            reviewCount: 892,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '索尼PlayStation 5游戏主机，支持4K游戏，超高速SSD，沉浸式游戏体验。',
            details: [
                '类型: 游戏主机',
                '存储: 825GB SSD',
                '支持分辨率: 4K/120fps',
                '包含: 主机、手柄、线材'
            ]
        },
        {
            id: 4,
            name: '戴森吹风机HD08 负离子护发',
            price: 2990,
            originalPrice: 3190,
            sales: 3215,
            category: 'electronics',
            rating: 4.6,
            reviewCount: 567,
            isFavorited: true,
            image: 'https://images.unsplash.com/photo-1522338148002-0d83d7eefb4d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '戴森Supersonic吹风机HD08，负离子技术减少静电，智能温控保护头发，快速干发不伤发。'
        },
        {
            id: 5,
            name: 'SK-II神仙水护肤精华露230ml',
            price: 1540,
            originalPrice: 1890,
            sales: 8563,
            category: 'beauty',
            rating: 4.9,
            reviewCount: 2341,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: 'SK-II护肤精华露，蕴含90%以上PITERA™精华，改善肌肤状态，提亮肤色，保湿滋润。'
        },
        {
            id: 6,
            name: '无线蓝牙耳机 高音质降噪',
            price: 299,
            sales: 12563,
            category: 'electronics',
            rating: 4.3,
            reviewCount: 892,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '无线蓝牙耳机，主动降噪技术，高音质表现，长时间佩戴舒适，续航时间长。'
        },
        {
            id: 7,
            name: '运动跑鞋 轻便透气',
            price: 599,
            sales: 8562,
            category: 'sports',
            rating: 4.4,
            reviewCount: 567,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '专业运动跑鞋，轻便透气设计，缓震效果好，适合各种跑步场景。'
        },
        {
            id: 8,
            name: '轻薄笔记本电脑 15寸',
            price: 6999,
            sales: 4521,
            category: 'electronics',
            rating: 4.7,
            reviewCount: 1234,
            isFavorited: true,
            image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '轻薄便携笔记本电脑，15寸高清屏幕，高性能处理器，适合办公和娱乐。'
        },
        {
            id: 9,
            name: '智能手表 多功能运动',
            price: 1299,
            sales: 3215,
            category: 'electronics',
            rating: 4.5,
            reviewCount: 789,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '多功能智能手表，支持运动监测、心率检测、消息提醒，续航时间长。'
        },
        {
            id: 10,
            name: '便携式蓝牙音箱',
            price: 499,
            sales: 8563,
            category: 'electronics',
            rating: 4.2,
            reviewCount: 456,
            isFavorited: false,
            image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            description: '便携式蓝牙音箱，360度环绕音效，防水设计，适合户外使用。'
        }
    ],
    
    orderHistory: [
        {
            id: '20251108001',
            date: '2025-11-08',
            total: 1298,
            status: '已完成',
            products: [
                { id: 6, name: '无线蓝牙耳机', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' },
                { id: 10, name: '便携式蓝牙音箱', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
            ]
        },
        {
            id: '20251105001',
            date: '2025-11-05',
            total: 399,
            status: '已完成',
            products: [
                { id: 1, name: '2025新款冬季加厚羽绒服', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }
            ]
        }
    ]
};