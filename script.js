// 在 script.js 顶部添加这个函数
function formatPrice(price) {
    // 确保 price 是数字
    if (typeof price === 'string') {
        // 如果已经是字符串，移除所有非数字字符
        price = parseFloat(price.replace(/[^\d.]/g, '')) || 0;
    }
    // 返回格式化后的价格（不带卢布符号）
    return price.toFixed(0);
}

// 语言配置
const languageTexts = {
    zh: {
        // 餐厅信息
        restaurantName: "ХАНГИ 蒙古冰煮羊",
        address: "符拉迪沃斯托克 Лазо 8（一层）",
        phone: "+79244559999 (微信/TG/WhatsApp)",
        hours: "12:00-24:00",
        
        // 会员中心
        memberCenter: '会员中心',
        registerMember: '注册会员',
        queryMember: '查询会员',
        name: '姓名',
        namePlaceholder: '请输入姓名',
        phone: '电话',
        phonePlaceholder: '请输入10位数字',
        phoneHint: '请输入10位数字 (例如: 9244559999)',
        birthday: '生日',
        birthdayPlaceholder: '例如: 12122021',
        birthdayHint: '请输入日期，格式：日日月月年年年年 (例如: 12122021)',
        registerButton: '立即注册',
        memberBenefits: '会员特权',
        benefit1: '注册即送 100积分',
        benefit2: '消费100卢布 = 1积分',
        benefit3: '生日当天可获赠 特色菜品一份',
        benefit4: '生日月消费 双倍积分',
        benefit5: '推荐好友注册双方各得 50积分',
        
        // 分类
        categories: {
            '必点': '必点',
            '草原菌蔬': '草原菌蔬',
            '原野涮品': '原野涮品',
            '大口吃肉': '大口吃肉',
            '蒙古烧烤': '蒙古烧烤',
            '凉菜': '凉菜',
            '牧民主食': '牧民主食',
            '草原甜品/饮品': '草原甜品/饮品',
            '酒水': '酒水'
        },
        // 分类描述
        categoryDesc: {
            '必点': '蒙古特色必点菜品',
            '草原菌蔬': '新鲜蔬菜和菌菇',
            '原野涮品': '特色涮煮食材',
            '大口吃肉': '肉类精选',
            '蒙古烧烤': '蒙古特色烧烤',
            '凉菜': '开胃凉菜',
            '牧民主食': '主食面点',
            '草原甜品/饮品': '甜品饮品',
            '酒水': '各种酒水饮料'
        },
        
        // 菜品
        sauceOptions: {
            'original': '原味',
            'mild': '微辣',
            'spicy': '辣'
        },
        
        // 按钮文字
        addToCart: '加入购物车',
        checkout: '立即下单',
        cart: '购物车',
        cartTitle: '购物车',
        placeOrder: '确认下单',
        total: '总计',
        tax: '已包含所有税费',
        noteLabel: '特殊口味备注:',
        
        // 成功信息
        orderSuccess: '点餐成功！',
        orderNumber: '订单号',
        preparing: '请稍等，厨师正在为您准备美食',
        memberTitle: '注册会员享好礼',
        memberDesc: '生日当月可获赠特色菜品一份！',
        register: '立即注册',
        continue: '继续点餐',
        
        // 提示
        orderSubmitted: '订单提交成功！',
        selectQuantity: '请先选择数量',
        addedToCart: '已添加到购物车',
    },

    ru: {
        // 餐厅信息
        restaurantName: "ХАНГИ Баранина на льду",
        address: "Владивосток, Лазо 8 (1 этаж)",
        contactPhone: "+79244559999 (WeChat/TG/WhatsApp)", // ✅ 加上这一行
        hours: "12:00-24:00",
        
        // 会员中心
        memberCenter: 'Участники',
        registerMember: 'Регистрация',
        queryMember: 'Поиск участника',
        name: 'Имя',
        namePlaceholder: 'Введите имя',
        phone: 'Телефон',
        phonePlaceholder: 'Введите 10 цифр',
        phoneHint: 'Введите 10 цифр (например: 9244559999)',
        birthday: 'Дата рождения',
        birthdayPlaceholder: 'Например: 12122021',
        birthdayHint: 'Введите дату в формате: ДДММГГГГ (например: 12122021)',
        registerButton: 'Зарегистрироваться',
        memberBenefits: 'Привилегии участника',
        benefit1: 'При регистрации получаете 100 баллов',
        benefit2: '100 рублей покупки = 1 балл',
        benefit3: 'В день рождения получаете фирменное блюдо',
        benefit4: 'В месяц дня рождения двойные баллы',
        benefit5: 'Рекомендуйте друзей и получите 50 баллов каждый',
        
        // 分类
        categories: {
            '必点': 'Обязательные',
            '草原菌蔬': 'Овощи и грибы',
            '原野涮品': 'Для бульона',
            '大口吃肉': 'Мясо',
            '蒙古烧烤': 'Монгольский гриль',
            '凉菜': 'Холодные закуски',
            '牧民主食': 'Гарниры',
            '草原甜品/饮品': 'Десерты и напитки',
            '酒水': 'Напитки'
        },
        // 分类描述
        categoryDesc: {
            '必点': 'Обязательные блюда',
            '草原菌蔬': 'Свежие овощи и грибы',
            '原野涮品': 'Для бульона',
            '大口吃肉': 'Мясные блюда',
            '蒙古烧烤': 'Монгольский гриль',
            '凉菜': 'Холодные закуски',
            '牧民主食': 'Гарниры',
            '草原甜品/饮品': 'Десерты и напитки',
            '酒水': 'Алкогольные и безалкогольные напитки'
        },
        
        // 菜品
        sauceOptions: {
            'original': 'Оригинальный',
            'mild': 'Слабый',
            'spicy': 'Острый'
        },
        
        // 按钮文字
        addToCart: 'В корзину',
        checkout: 'Оформить',
        cart: 'Корзина',
        cartTitle: 'Корзина',
        placeOrder: 'Подтвердить',
        total: 'Всего',
        tax: 'Налоги включены',
        noteLabel: 'Особые пожелания:',
        
        // 成功信息
        orderSuccess: 'Заказ принят!',
        orderNumber: 'Номер заказа',
        preparing: 'Повар готовит ваш заказ',
        memberTitle: 'Стать участником',
        memberDesc: 'В месяц дня рождения получите подарок!',
        register: 'Зарегистрироваться',
        continue: 'Продолжить',
        
        // 提示
        orderSubmitted: 'Заказ успешно отправлен!',
        selectQuantity: 'Выберите количество',
        addedToCart: 'Добавлено в корзину',
    }
};

// 菜品数据
const menuItems = [
    // 必点
    { id: 1, number: "锅底", name: "锅底", russian: "Основа для бульона", price: 680, category: "必点", description: "传统蒙古冰煮羊锅底", image: "https://pic1.imgdb.cn/item/69c39652aba521af10c82f1a.jpg", isSauce: false },
    { id: 2, number: "手切", name: "手切草原鲜羊肉（200克每人）", russian: "Молодая баранина с пастбищ (200 г/чел.)", price: 750, category: "必点", description: "精选草原新鲜羊肉", image: "https://pic1.imgdb.cn/item/69b57dba36d55e5b86ff1b90.jpg", isSauce: false },
    { id: 3, number: "蘸料", name: "蘸料", russian: "Соус", price: 150, category: "必点", description: "秘制蒙古蘸料", image: "https://pic1.imgdb.cn/item/69b57ed036d55e5b86ff1ccc.jpg", isSauce: true },
    
    // 草原菌蔬
    { id: 4, number: "1", name: "生菜130克", russian: "Салат латук, 130 г", price: 180, category: "草原菌蔬", description: "新鲜生菜", image: "https://pic1.imgdb.cn/item/69a809f6e2b0164ce37aa2dd.jpg", isSauce: false },
    { id: 5, number: "2", name: "香菜150克", russian: "Кинза, 150 г", price: 190, category: "草原菌蔬", description: "新鲜香菜", image: "https://pic1.imgdb.cn/item/69a80a8be2b0164ce37aa2fd.jpg", isSauce: false },
    { id: 6, number: "3", name: "菠菜200克", russian: "Шпинат, 200 г", price: 250, category: "草原菌蔬", description: "新鲜菠菜", image: "https://pic1.imgdb.cn/item/69a809ece2b0164ce37aa2da.jpg", isSauce: false },
    { id: 7, number: "4", name: "大白菜220克", russian: "Капуста пекинская, 220 г", price: 250, category: "草原菌蔬", description: "新鲜大白菜", image: "https://pic1.imgdb.cn/item/69a80b9ae2b0164ce37aa349.jpg", isSauce: false },
    { id: 8, number: "5", name: "娃娃菜220克", russian: "Пекинская капуста мини, 220 г", price: 250, category: "草原菌蔬", description: "嫩娃娃菜", image: "https://pic1.imgdb.cn/item/69a80a84e2b0164ce37aa2fa.jpg", isSauce: false },
    { id: 9, number: "6", name: "油麦菜200克", russian: "Листовая горчица, 200 г", price: 270, category: "草原菌蔬", description: "新鲜油麦菜", image: "https://pic1.imgdb.cn/item/69a80a97e2b0164ce37aa300.jpg", isSauce: false },
    { id: 10, number: "7", name: "茼蒿220克", russian: "Хризантема овощная, 220 г", price: 280, category: "草原菌蔬", description: "新鲜茼蒿", image: "https://pic1.imgdb.cn/item/69a80b4be2b0164ce37aa32d.jpg", isSauce: false },
    { id: 11, number: "62", name: "冬瓜250克", russian: "Китайская тыква 250 г", price: 280, category: "草原菌蔬", description: "新鲜冬瓜", image: "https://pic1.imgdb.cn/item/69bbcddc658eb5ba3dfa7f21.jpg", isSauce: false },
    { id: 12, number: "8", name: "青菜拼盘小份240克", russian: "Маленькая овощная ассорти, 200 г", price: 380, category: "草原菌蔬", description: "蔬菜拼盘小份", image: "https://pic1.imgdb.cn/item/69c396d2aba521af10c8305b.jpg", isSauce: false },
    { id: 13, number: "9", name: "青菜拼盘大份400克", russian: "Большая овощная ассорти, 400 г", price: 620, category: "草原菌蔬", description: "蔬菜拼盘大份", image: "https://pic1.imgdb.cn/item/69a80cc6e2b0164ce37aa4c4.png", isSauce: false },
    { id: 14, number: "10", name: "木耳150克", russian: "Древесные грибы, 150 г", price: 280, category: "草原菌蔬", description: "新鲜木耳", image: "https://pic1.imgdb.cn/item/69a80fe7e2b0164ce37aa7ca.jpg", isSauce: false },
    { id: 15, number: "11", name: "杏鲍菇200克", russian: "Вешенка королевская, 200 г", price: 280, category: "草原菌蔬", description: "新鲜杏鲍菇", image: "https://pic1.imgdb.cn/item/69a80ff5e2b0164ce37aa7cf.jpg", isSauce: false },
    { id: 16, number: "12", name: "白玉菇150克", russian: "Белые грибы (вуйпи), 150 г", price: 280, category: "草原菌蔬", description: "新鲜白玉菇", image: "https://pic1.imgdb.cn/item/69a80fd8e2b0164ce37aa7c6.jpg", isSauce: false },
    { id: 17, number: "13", name: "香菇150克", russian: "Шиитаке, 150 г", price: 280, category: "草原菌蔬", description: "新鲜香菇", image: "https://pic1.imgdb.cn/item/69a80feee2b0164ce37aa7cc.jpg", isSauce: false },
    { id: 18, number: "14", name: "蟹味菇150克", russian: "Грибы крабовые, 150 г", price: 280, category: "草原菌蔬", description: "新鲜蟹味菇", image: "https://pic1.imgdb.cn/item/69a812efe2b0164ce37aa86e.png", isSauce: false },
    { id: 19, number: "15", name: "金针菇100克", russian: "Энокитаке, 100 г", price: 350, category: "草原菌蔬", description: "新鲜金针菇", image: "https://pic1.imgdb.cn/item/69a80fdfe2b0164ce37aa7c7.jpg", isSauce: false },
    { id: 20, number: "16", name: "菌类拼盘360克", russian: "Грибное ассорти, 360 г", price: 600, category: "草原菌蔬", description: "菌菇拼盘", image: "https://pic1.imgdb.cn/item/69a960b4a1838fcbddfc8fc0.png", isSauce: false },
    
    // 原野涮品
    { id: 21, number: "17", name: "墨鱼丸8个", russian: "Фрикадельки из кальмара (8 шт.)", price: 450, category: "原野涮品", description: "墨鱼丸", image: "https://pic1.imgdb.cn/item/69a813a8e2b0164ce37aa87c.jpg", isSauce: false },
    { id: 22, number: "18", name: "鱼籽包8个", russian: "Мешочки с икрой (8 шт.)", price: 450, category: "原野涮品", description: "鱼籽包", image: "https://pic1.imgdb.cn/item/69a813bde2b0164ce37aa880.jpg", isSauce: false },
    { id: 23, number: "19", name: "龙虾丸8个", russian: "Фрикадельки из омара (8 шт.)", price: 450, category: "原野涮品", description: "龙虾丸", image: "https://pic1.imgdb.cn/item/69a8139ce2b0164ce37aa87a.jpg", isSauce: false },
    { id: 24, number: "20", name: "撒尿牛丸8个", russian: "Фрикадельки 'Сочная говядина' (8 шт.)", price: 450, category: "原野涮品", description: "撒尿牛丸", image: "https://pic1.imgdb.cn/item/69a813b4e2b0164ce37aa87e.jpg", isSauce: false },
    { id: 25, number: "21", name: "亲亲肠8个", russian: "Сосиски 'Циньциньчан' (8 шт.)", price: 450, category: "原野涮品", description: "亲亲肠", image: "https://pic1.imgdb.cn/item/69a813aee2b0164ce37aa87d.jpg", isSauce: false },
    { id: 26, number: "22", name: "鱼豆腐8个", russian: "Рыбный тофу (8 шт.)", price: 450, category: "原野涮品", description: "鱼豆腐", image: "https://pic1.imgdb.cn/item/69a813b8e2b0164ce37aa87f.jpg", isSauce: false },
    { id: 27, number: "23", name: "包心鱼丸8个", russian: "Фрикадельки с начинкой (8 шт.)", price: 450, category: "原野涮品", description: "包心鱼丸", image: "https://pic1.imgdb.cn/item/69a81592e2b0164ce37aa8be.png", isSauce: false },
    { id: 28, number: "24", name: "丸子拼盘300克", russian: "Ассорти фрикаделек (300 г)", price: 880, category: "原野涮品", description: "丸子拼盘", image: "https://pic1.imgdb.cn/item/69a816f8e2b0164ce37aa8e4.png", isSauce: false },
    { id: 29, number: "25", name: "豆皮100克", russian: "Соевая кожица (100 г)", price: 180, category: "原野涮品", description: "豆皮", image: "https://pic1.imgdb.cn/item/69a95c06a1838fcbddfc8e85.png", isSauce: false },
    { id: 30, number: "26", name: "细粉丝150克", russian: "Тонкая лапша (150 г)", price: 180, category: "原野涮品", description: "细粉丝", image: "https://pic1.imgdb.cn/item/69a95936a1838fcbddfc87c9.png", isSauce: false },
    { id: 31, number: "27", name: "细面条200克", russian: "Домашняя яичая лапша, 200г", price: 180, category: "原野涮品", description: "细面条", image: "https://pic1.imgdb.cn/item/69a95da1a1838fcbddfc8f72.png", isSauce: false },
    { id: 32, number: "63", name: "方便面饼", russian: "Лапша быстрого приготовления", price: 180, category: "原野涮品", description: "方便面饼", image: "https://pic1.imgdb.cn/item/69bbce16658eb5ba3dfa7f34.jpg", isSauce: false },
    { id: 33, number: "28", name: "宽粉180克", russian: "Широкая лапша (180 г)", price: 180, category: "原野涮品", description: "宽粉", image: "https://pic1.imgdb.cn/item/69a9596fa1838fcbddfc87d8.png", isSauce: false },
    { id: 34, number: "29", name: "玉米300克", russian: "Кукуруза, 300 г", price: 220, category: "原野涮品", description: "玉米", image: "https://pic1.imgdb.cn/item/69a817bee2b0164ce37aa925.jpg", isSauce: false },
    { id: 35, number: "30", name: "腐竹250克", russian: "Юба (соевые палочки, 250 г)", price: 280, category: "原野涮品", description: "腐竹", image: "https://pic1.imgdb.cn/item/69a817ade2b0164ce37aa920.jpg", isSauce: false },
    { id: 36, number: "31", name: "竹笋230克", russian: "Бамбуковые побеги, 230 г", price: 300, category: "原野涮品", description: "竹笋", image: "https://pic1.imgdb.cn/item/69a817c4e2b0164ce37aa927.jpg", isSauce: false },
    { id: 37, number: "32", name: "蒙古豆腐180克", russian: "Монгольский тофу (180 г)", price: 350, category: "原野涮品", description: "蒙古豆腐", image: "https://pic1.imgdb.cn/item/69a9591ea1838fcbddfc87c6.png", isSauce: false },
    { id: 38, number: "64", name: "冻豆腐180克", russian: "Замороженный тофу 180 г", price: 350, category: "原野涮品", description: "冻豆腐", image: "https://pic1.imgdb.cn/item/69bbcdfc658eb5ba3dfa7f2a.jpg", isSauce: false },
    { id: 39, number: "33", name: "响铃卷125克", russian: "Хрустящие соевые рулетики, 125 г", price: 450, category: "原野涮品", description: "响铃卷", image: "https://pic1.imgdb.cn/item/69a95c1ca1838fcbddfc8edd.png", isSauce: false },
    { id: 40, number: "34", name: "午餐肉170克", russian: "Ветчина консервированная, 200 г", price: 450, category: "原野涮品", description: "午餐肉", image: "https://pic1.imgdb.cn/item/69a817b3e2b0164ce37aa922.jpg", isSauce: false },
    { id: 41, number: "65", name: "蟹棒150克", russian: "Крабовые палочки 150 г", price: 450, category: "原野涮品", description: "蟹棒", image: "https://pic1.imgdb.cn/item/69bbce45658eb5ba3dfa7f46.jpg", isSauce: false },
    
    // 大口吃肉
    { id: 42, number: "35", name: "羊肉卷200克", russian: "Рулетики из баранины. 200г", price: 650, category: "大口吃肉", description: "羊肉卷", image: "https://pic1.imgdb.cn/item/69a95db9a1838fcbddfc8f73.jpg", isSauce: false },
    { id: 43, number: "36", name: "手切羊肉200克", russian: "Рубленая баранина.200г", price: 650, category: "大口吃肉", description: "手切羊肉", image: "https://pic1.imgdb.cn/item/69a95dd4a1838fcbddfc8f75.jpg", isSauce: false },
    { id: 44, number: "37", name: "手打虾滑130克", russian: "Ручной работы креветочный фарш, 130 г", price: 600, category: "大口吃肉", description: "手打虾滑", image: "https://pic1.imgdb.cn/item/69a95f1ea1838fcbddfc8f84.png", isSauce: false },
    { id: 45, number: "38", name: "带骨羊肉卷225克", russian: "Рулетики из баранины с косточкой, 225 г", price: 650, category: "大口吃肉", description: "带骨羊肉卷", image: "https://pic1.imgdb.cn/item/69a961d8a1838fcbddfc8fdb.png", isSauce: false },
    { id: 46, number: "39", name: "羊排卷250克", russian: "Рулетики из бараньих рёбрышек, 250 г", price: 650, category: "大口吃肉", description: "羊排卷", image: "https://pic1.imgdb.cn/item/69a963eea1838fcbddfc903e.png", isSauce: false },
    
    // 蒙古烧烤
    { id: 47, number: "40", name: "面包片一串", russian: "Хлебные ломтики", price: 80, category: "蒙古烧烤", description: "烤面包片", image: "https://pic1.imgdb.cn/item/69a962daa1838fcbddfc9013.jpg", isSauce: false },
    { id: 48, number: "41", name: "韭菜1份", russian: "Лук душистый, 1 порция", price: 180, category: "蒙古烧烤", description: "烤韭菜", image: "https://pic1.imgdb.cn/item/69a96280a1838fcbddfc8ffc.jpg", isSauce: false },
    { id: 49, number: "42", name: "烤土豆片5个", russian: "Жареный картофель (ломтики), 5 шт.", price: 180, category: "蒙古烧烤", description: "烤土豆片", image: "https://pic1.imgdb.cn/item/69a9628da1838fcbddfc9003.jpg", isSauce: false },
    { id: 50, number: "66", name: "烤土豆块", russian: "Запеченный картофель", price: 180, category: "蒙古烧烤", description: "烤土豆块", image: "https://pic1.imgdb.cn/item/69bbce30658eb5ba3dfa7f3f.jpg", isSauce: false },
    { id: 51, number: "43", name: "鸡翅中2个", russian: "Куриные крылышки (середина), 2 шт.", price: 280, category: "蒙古烧烤", description: "烤鸡翅中", image: "https://pic1.imgdb.cn/item/69a96272a1838fcbddfc8ff9.jpg", isSauce: false },
    { id: 52, number: "44", name: "秘料烤鸡翅1串", russian: "Куриные крылышки с секретным соусом, 1 шт.", price: 260, category: "蒙古烧烤", description: "秘料烤鸡翅", image: "https://pic1.imgdb.cn/item/69a962d4a1838fcbddfc9011.jpg", isSauce: false },
    { id: 53, number: "45", name: "烤大虾2个", russian: "Жареные креветки, 2 шт.", price: 300, category: "蒙古烧烤", description: "烤大虾", image: "https://pic1.imgdb.cn/item/69a96285a1838fcbddfc8ffd.jpg", isSauce: false },
    { id: 54, number: "46", name: "豆角3串", russian: "Стручковая фасоль на шпажках, 3 шт.", price: 300, category: "蒙古烧烤", description: "烤豆角", image: "https://pic1.imgdb.cn/item/69a9626aa1838fcbddfc8ff8.jpg", isSauce: false },
    { id: 55, number: "47", name: "蒙古族传承羊排/公斤", russian: "Баранина на рёбрышках по-монгольски (за кг)", price: 1900, category: "蒙古烧烤", description: "蒙古羊排", image: "https://pic1.imgdb.cn/item/69a962e9a1838fcbddfc9016.jpg", isSauce: false },
    { id: 56, number: "48", name: "奔跑的五花肉5串", russian: "Шашлык из свиной грудинки, 5 шт.", price: 300, category: "蒙古烧烤", description: "烤五花肉", image: "https://pic1.imgdb.cn/item/69a962e1a1838fcbddfc9014.jpg", isSauce: false },
    { id: 57, number: "49", name: "羊肉串5串", russian: "Шашлык из баранины, 5 шт.", price: 350, category: "蒙古烧烤", description: "羊肉串", image: "https://pic1.imgdb.cn/item/69a962f1a1838fcbddfc9017.jpg", isSauce: false },
    { id: 58, number: "50", name: "菜卷3串", russian: "Овощные рулетики на шпажках, 3 шт.", price: 350, category: "蒙古烧烤", description: "菜卷", image: "https://pic1.imgdb.cn/item/69a96253a1838fcbddfc8ff2.jpg", isSauce: false },
    { id: 59, number: "51", name: "金针菇3串", russian: "Энокитаке на шпажках, 3 шт.", price: 380, category: "蒙古烧烤", description: "烤金针菇", image: "https://pic1.imgdb.cn/item/69a9627aa1838fcbddfc8ffa.jpg", isSauce: false },
    
    // 凉菜
    { id: 60, number: "52", name: "糖蒜两颗", russian: "Чеснок в сладком маринаде", price: 180, category: "凉菜", description: "糖蒜", image: "https://pic1.imgdb.cn/item/69a9675da1838fcbddfc90db.jpg", isSauce: false },
    { id: 61, number: "53", name: "醋泡花生米", russian: "Арахис в уксусном маринаде", price: 380, category: "凉菜", description: "醋泡花生米", image: "https://pic1.imgdb.cn/item/69a9670ca1838fcbddfc90cb.jpg", isSauce: false },
    { id: 62, number: "54", name: "柔情拍黄瓜", russian: "Нежный салат из огурцов", price: 400, category: "凉菜", description: "拍黄瓜", image: "https://pic1.imgdb.cn/item/69a96746a1838fcbddfc90da.jpg", isSauce: false },
    { id: 63, number: "55", name: "哈尔滨凉菜", russian: "Харбинский салат", price: 450, category: "凉菜", description: "哈尔滨凉菜", image: "https://pic1.imgdb.cn/item/69a96aa7a1838fcbddfc9159.png", isSauce: false },
    { id: 64, number: "56", name: "大拌菜", russian: "Большой овощной салат", price: 400, category: "凉菜", description: "大拌菜", image: "https://pic1.imgdb.cn/item/69a96732a1838fcbddfc90d0.jpg", isSauce: false },
    { id: 65, number: "57", name: "醋汁羔羊肚", russian: "Рубец ягнёнка в уксусном соусе", price: 450, category: "凉菜", description: "醋汁羔羊肚", image: "https://pic1.imgdb.cn/item/69a9671ca1838fcbddfc90cd.jpg", isSauce: false },
    { id: 66, number: "67", name: "蘸酱菜", russian: "Овощи с соусом", price: 350, category: "凉菜", description: "蘸酱菜", image: "https://pic1.imgdb.cn/item/69bbce5f658eb5ba3dfa7f59.jpg", isSauce: false },
    { id: 67, number: "68", name: "大力果仁菠菜", russian: "Шпинат с орехами", price: 300, category: "凉菜", description: "果仁菠菜", image: "https://pic1.imgdb.cn/item/69bbcdb6658eb5ba3dfa7f14.jpg", isSauce: false },
    
    // 牧民主食
    { id: 68, number: "58", name: "蒙古酸奶饼", russian: "Монгольская творожная лепёшка", price: 320, category: "牧民主食", description: "蒙古酸奶饼", image: "https://pic1.imgdb.cn/item/69a96ad2a1838fcbddfc915e.jpg", isSauce: false },
    { id: 69, number: "59", name: "茴香小油条", russian: "Маленькие хлебцы с фенхелем", price: 450, category: "牧民主食", description: "茴香小油条", image: "https://pic1.imgdb.cn/item/69a96ae4a1838fcbddfc9162.jpg", isSauce: false },
    { id: 70, number: "60", name: "小酥肉", russian: "Хрустящая свинина", price: 500, category: "牧民主食", description: "小酥肉", image: "https://pic1.imgdb.cn/item/69a96afba1838fcbddfc9165.jpg", isSauce: false },
    { id: 71, number: "61", name: "蒙古芝士奶酪饼", russian: "Монгольская сырная лепёшка", price: 630, category: "牧民主食", description: "蒙古芝士奶酪饼", image: "https://pic1.imgdb.cn/item/69a96ac1a1838fcbddfc915c.jpg", isSauce: false },
    
    // 草原甜品/饮品
    { id: 72, number: "67", name: "奶皮古法老酸奶（糖桂花 / 蜂蜜）", russian: "Традиционный густой йогурт с пенкой (с сиропом османтуса или мёдом)", price: 480, category: "草原甜品/饮品", description: "老酸奶", image: "https://pic1.imgdb.cn/item/69ace3ab4054872779ab7e08.jpg", isSauce: false },
    { id: 73, number: "68", name: "蒙古包造型酸奶烙", russian: "Йогуртовый пирог в форме юрты (монгольского жилища)", price: 580, category: "草原甜品/饮品", description: "酸奶烙", image: "https://pic1.imgdb.cn/item/69ace3644054872779ab7ddf.jpg", isSauce: false },
    { id: 74, number: "69", name: "奶皮子卷（蔓越莓、草莓、蓝莓）/块", russian: "Рулет из молочных пенок (с клюквой, клубникой, черникой) / шт", price: 580, category: "草原甜品/饮品", description: "奶皮子卷", image: "https://pic1.imgdb.cn/item/69ace3984054872779ab7dfd.jpg", isSauce: false },
    { id: 75, number: "70", name: "杭盖奶皮子奶茶锅（小份）", russian: "Молочный чай «Хангай» с пенкой: солёный, сладкий", price: 580, category: "草原甜品/饮品", description: "奶茶锅小份", image: "https://pic1.imgdb.cn/item/69ace3794054872779ab7dec.jpg", isSauce: false },
    { id: 76, number: "71", name: "杭盖奶皮子奶茶锅（大份）", russian: "Молочный чай «Хангай» с пенкой: солёный, сладкий", price: 980, category: "草原甜品/饮品", description: "奶茶锅大份", image: "https://pic1.imgdb.cn/item/69ace3794054872779ab7dec.jpg", isSauce: false },
    
    // 酒水
    { id: 77, number: "72", name: "青岛啤酒", russian: "Пиво Tsingtao", price: 250, category: "酒水", description: "青岛啤酒", image: "https://pic1.imgdb.cn/item/69c396f2aba521af10c830ab.png", isSauce: false },
    { id: 78, number: "73", name: "哈尔滨啤酒", russian: "Пиво Harbin", price: 250, category: "酒水", description: "哈尔滨啤酒", image: "https://pic1.imgdb.cn/item/69c39743aba521af10c8316e.jpg", isSauce: false },
    { id: 79, number: "74", name: "科罗娜", russian: "Corona Extra", price: 250, category: "酒水", description: "科罗娜", image: "https://pic1.imgdb.cn/item/69c39755aba521af10c83194.png", isSauce: false },
    { id: 80, number: "75", name: "百威", russian: "Budweiser", price: 250, category: "酒水", description: "百威", image: "https://pic1.imgdb.cn/item/69c39766aba521af10c831b3.png", isSauce: false },
    { id: 81, number: "76", name: "喜力", russian: "Heineken", price: 250, category: "酒水", description: "喜力", image: "https://pic1.imgdb.cn/item/69c399d5aba521af10c83759.jpg", isSauce: false },
    { id: 82, number: "77", name: "Kozel", russian: "Пиво Kozel", price: 250, category: "酒水", description: "Kozel啤酒", image: "https://pic1.imgdb.cn/item/69c3977baba521af10c831e5.png", isSauce: false },
    { id: 83, number: "78", name: "可口可乐", russian: "Coca-Cola", price: 180, category: "酒水", description: "可口可乐", image: "https://pic1.imgdb.cn/item/69c39793aba521af10c83218.jpg", isSauce: false },
    { id: 84, number: "79", name: "可口可乐零度", russian: "Coca-Cola Zero", price: 180, category: "酒水", description: "可口可乐零度", image: "https://pic1.imgdb.cn/item/69c3979faba521af10c8322e.jpg", isSauce: false },
    { id: 85, number: "80", name: "汽奶milks", russian: "Молочный напиток с газом", price: 180, category: "酒水", description: "汽奶", image: "https://pic1.imgdb.cn/item/69c397ababa521af10c83247.jpg", isSauce: false },
    { id: 86, number: "81", name: "俄罗斯果汁Добрый", russian: "Сок Добрый", price: 250, category: "酒水", description: "俄罗斯果汁", image: "https://pic1.imgdb.cn/item/69c397b8aba521af10c8326b.jpg", isSauce: false },
    { id: 87, number: "82", name: "俄罗斯果汁Любимый", russian: "Сок Любимый", price: 250, category: "酒水", description: "俄罗斯果汁", image: "https://pic1.imgdb.cn/item/69c39a02aba521af10c837c4.jpg", isSauce: false },
    { id: 88, number: "83", name: "绿茶", russian: "Зеленый чай", price: 180, category: "酒水", description: "绿茶", image: "https://pic1.imgdb.cn/item/69c397eaaba521af10c832e6.jpg", isSauce: false },
    { id: 89, number: "84", name: "红茶", russian: "Черный чай", price: 180, category: "酒水", description: "红茶", image: "https://pic1.imgdb.cn/item/69c397dbaba521af10c832c5.jpg", isSauce: false },
    { id: 90, number: "85", name: "格瓦斯Квас", russian: "Квас", price: 180, category: "酒水", description: "格瓦斯", image: "https://pic1.imgdb.cn/item/69c39c31aba521af10c83ca6.jpg", isSauce: false },
    { id: 91, number: "86", name: "矿泉水", russian: "Минеральная вода", price: 100, category: "酒水", description: "矿泉水", image: "https://pic1.imgdb.cn/item/69c39accaba521af10c83987.jpg", isSauce: false }
];

// 全局变量
let currentLang = 'ru'; // 默认设置为俄语
let cart = [];
let orderCounter = 1;
let itemQuantities = {};
let sauceSelections = {};
let isProcessingClick = false;
let memberData = JSON.parse(localStorage.getItem('hangi_members') || '[]');

// ========== 桌号功能 ==========
// 获取URL中的桌号参数
function getTableNumber() {
    const urlParams = new URLSearchParams(window.location.search);
    let tableNumber = urlParams.get('table');
    
    if (!tableNumber) {
        tableNumber = localStorage.getItem('hangi_current_table') || '自动分配';
    }
    
    // 保存到localStorage
    localStorage.setItem('hangi_current_table', tableNumber);
    
    return tableNumber;
}

// 页面加载时获取并显示桌号
document.addEventListener('DOMContentLoaded', function() {
    console.log('点餐系统初始化...');
    
    // 获取桌号
    const tableNumber = getTableNumber();
    
    // 显示欢迎消息
    showWelcomeMessage(tableNumber);
    
    // 检查该桌号是否有未完成订单
    checkExistingOrder(tableNumber);
    
    // 获取保存的语言设置
    const savedLang = localStorage.getItem('hangi_language') || 'ru';
    currentLang = savedLang;
    
    // 设置语言按钮激活状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === savedLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // 加载初始菜品
    loadMenuItems('必点');
    updateCartDisplay();
    
    // 设置事件监听
    setupEventListeners();
    // 会员中心事件监听
    setupMemberCenterEvents();
    
    // 初始化语言
    updateLanguage();
    
    console.log('点餐系统初始化完成！');
});

// 更新桌号显示
function updateTableDisplay(tableNumber) {
    // 更新页面标题
    document.title = `ХАНГИ 冰煮羊 | 桌号 ${tableNumber} 点餐`;
    
    // 尝试在页面顶部显示桌号
    let tableDisplay = document.getElementById('currentTable');
    if (!tableDisplay) {
        // 如果元素不存在，创建一个
        const header = document.querySelector('.restaurant-header');
        if (header) {
            tableDisplay = document.createElement('div');
            tableDisplay.id = 'currentTable';
            tableDisplay.style.cssText = `
                text-align: center;
                padding: 5px 0;
                background: rgba(0,0,0,0.1);
                color: white;
                font-size: 16px;
                font-weight: bold;
            `;
            header.appendChild(tableDisplay);
        }
    }
    
    if (tableDisplay) {
        const texts = languageTexts[currentLang];
        tableDisplay.textContent = currentLang === 'zh' 
            ? `当前桌号: ${tableNumber}` 
            : `Стол: ${tableNumber}`;
    }
}

// 检查是否存在该桌号的未完成订单
function checkExistingOrder(tableNumber) {
    const orders = JSON.parse(localStorage.getItem('hangi_orders') || '[]');
    const pendingOrders = orders.filter(order => 
        order.tableNumber == tableNumber && 
        (order.status === 'pending' || order.status === 'preparing')
    );
    
    if (pendingOrders.length > 0) {
        const lastOrder = pendingOrders[0];
        const confirmText = currentLang === 'zh' 
            ? `桌号 ${tableNumber} 有未完成的订单，是否查看？` 
            : `Стол ${tableNumber} имеет незавершенный заказ. Посмотреть?`;
        
        if (confirm(confirmText)) {
            // 可以在这里显示订单详情
            console.log('有未完成订单:', lastOrder);
        }
    }
}

// 显示欢迎消息
function showWelcomeMessage(tableNumber) {
    console.log(`欢迎桌号 ${tableNumber} 的顾客！`);
    
    // 添加CSS动画
    if (!document.querySelector('#welcomeStyle')) {
        const style = document.createElement('style');
        style.id = 'welcomeStyle';
        style.textContent = `
            @keyframes slideDown {
                from { 
                    opacity: 0; 
                    transform: translate(-50%, -20px); 
                }
                to { 
                    opacity: 1; 
                    transform: translate(-50%, 0); 
                }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    const messages = {
        zh: [`欢迎，桌号 ${tableNumber} 的贵宾！`, 'ХАНГИ 冰煮羊为您服务', '请慢慢挑选您喜欢的菜品'],
        ru: [`Добро пожаловать, стол ${tableNumber}!`, 'ХАНГИ Монгольская кухня', 'Выбирайте любимые блюда']
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #0c3b6a, #1a5a9a);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 2000;
        animation: slideDown 0.5s ease;
        text-align: center;
        max-width: 90%;
    `;
    
    notification.innerHTML = `
        <div style="font-size: 20px; font-weight: bold; margin-bottom: 8px;">
            ${messages[currentLang][0]}
        </div>
        <div style="font-size: 16px; opacity: 0.9;">
            ${messages[currentLang][1]}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // 3秒后自动消失
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// 加载菜品
function loadMenuItems(category) {
    const menuGrid = document.getElementById('menuGrid');
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    menuGrid.innerHTML = '';
    
    if (filteredItems.length === 0) {
        menuGrid.innerHTML = '<div class="empty-menu">暂无菜品</div>';
        return;
    }
    
    filteredItems.forEach(item => {
        const quantity = itemQuantities[item.id] || 0;
        const imageUrl = item.image || 'https://via.placeholder.com/300x300/0c3b6a/FFFFFF?text=ХАНГИ';
        
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        
        // 如果是蘸料，显示辣度选择
        let sauceHtml = '';
        if (item.isSauce) {
            const currentSelection = sauceSelections[item.id] || 'original';
            sauceHtml = `
                <div class="sauce-options">
                    <div class="sauce-option">
                        <input type="radio" id="sauce-${item.id}-original" name="sauce-${item.id}" 
                               value="original" ${currentSelection === 'original' ? 'checked' : ''}>
                        <label class="sauce-label" for="sauce-${item.id}-original">${languageTexts[currentLang].sauceOptions.original}</label>
                    </div>
                    <div class="sauce-option">
                        <input type="radio" id="sauce-${item.id}-mild" name="sauce-${item.id}" 
                               value="mild" ${currentSelection === 'mild' ? 'checked' : ''}>
                        <label class="sauce-label" for="sauce-${item.id}-mild">${languageTexts[currentLang].sauceOptions.mild}</label>
                    </div>
                    <div class="sauce-option">
                        <input type="radio" id="sauce-${item.id}-spicy" name="sauce-${item.id}" 
                               value="spicy" ${currentSelection === 'spicy' ? 'checked' : ''}>
                        <label class="sauce-label" for="sauce-${item.id}-spicy">${languageTexts[currentLang].sauceOptions.spicy}</label>
                    </div>
                </div>
            `;
        }
        
        menuItem.innerHTML = `
            <img src="${imageUrl}" alt="${item.name}" class="item-image" 
                 onerror="this.src='https://via.placeholder.com/300x300/0c3b6a/FFFFFF?text=ХАНГИ'">
            <div class="item-info">
                <div class="item-header">
                    <div class="item-name">
                        <div class="item-russian">${item.russian}</div>
                        <h4 class="item-chinese"><span class="item-number">${item.number}</span> ${item.name}</h4>
                    </div>
                    <div class="item-price">${formatPrice(item.price)} ₽</div>
                </div>
                <p class="item-desc">${item.description}</p>
                ${sauceHtml}
                <div class="item-controls">
                    <div class="quantity-controls">
                        <button class="qty-btn minus" data-id="${item.id}" ${quantity === 0 ? 'disabled' : ''}>-</button>
                        <span class="quantity" id="qty-${item.id}">${quantity}</span>
                        <button class="qty-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="add-btn" data-id="${item.id}">
                        ${languageTexts[currentLang].addToCart}
                    </button>
                </div>
            </div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
}

// 更新数量
function updateQuantity(itemId, change) {
    if (isProcessingClick) return;
    isProcessingClick = true;
    
    const currentQty = itemQuantities[itemId] || 0;
    const newQty = Math.max(0, currentQty + change);
    
    // 更新数量
    itemQuantities[itemId] = newQty;
    
    // 更新页面显示
    const qtyElement = document.getElementById(`qty-${itemId}`);
    if (qtyElement) {
        qtyElement.textContent = newQty;
    }
    
    // 更新减号按钮状态
    const minusBtn = document.querySelector(`.minus[data-id="${itemId}"]`);
    if (minusBtn) {
        minusBtn.disabled = newQty === 0;
    }
    
    // 更新购物车
    const item = menuItems.find(i => i.id === itemId);
    const existingIndex = cart.findIndex(cartItem => cartItem.id === itemId);
    
    if (newQty > 0) {
        if (existingIndex > -1) {
            cart[existingIndex].quantity = newQty;
            if (item.isSauce && sauceSelections[itemId]) {
                cart[existingIndex].sauceLevel = sauceSelections[itemId];
            }
        } else if (item) {
            const cartItem = {
                id: item.id,
                name: item.name,
                russian: item.russian,
                price: item.price,
                quantity: newQty,
                number: item.number
            };
            
            if (item.isSauce) {
                cartItem.sauceLevel = sauceSelections[itemId] || 'original';
                cartItem.displayName = `${item.name} (${languageTexts[currentLang].sauceOptions[cartItem.sauceLevel]})`;
            }
            
            cart.push(cartItem);
        }
    } else if (existingIndex > -1) {
        cart.splice(existingIndex, 1);
    }
    
    updateCartDisplay();
    
    setTimeout(() => {
        isProcessingClick = false;
    }, 100);
}

// 添加到购物车
function addToCart(itemId) {
    if (isProcessingClick) return;
    isProcessingClick = true;
    
    const item = menuItems.find(i => i.id === itemId);
    if (!item) {
        isProcessingClick = false;
        return;
    }
    
    // 获取当前数量
    let quantity = itemQuantities[itemId] || 0;
    
    // 如果数量是0，自动设为1
    if (quantity === 0) {
        quantity = 1;
        itemQuantities[itemId] = quantity;
        
        // 更新页面显示
        const qtyElement = document.getElementById(`qty-${itemId}`);
        if (qtyElement) {
            qtyElement.textContent = quantity;
        }
        
        // 启用减号按钮
        const minusBtn = document.querySelector(`.minus[data-id="${itemId}"]`);
        if (minusBtn) {
            minusBtn.disabled = false;
        }
    }
    
    // 检查是否已在购物车中
    const existingIndex = cart.findIndex(cartItem => cartItem.id === itemId);
    
    if (existingIndex > -1) {
        // 如果已存在，更新数量
        cart[existingIndex].quantity = quantity;
        if (item.isSauce && sauceSelections[itemId]) {
            cart[existingIndex].sauceLevel = sauceSelections[itemId];
            cart[existingIndex].displayName = `${item.name} (${languageTexts[currentLang].sauceOptions[sauceSelections[itemId]]})`;
        }
    } else {
        // 如果不存在，添加到购物车
        const cartItem = {
            id: item.id,
            name: item.name,
            russian: item.russian,
            price: item.price,
            quantity: quantity,
            number: item.number
        };
        
        if (item.isSauce) {
            cartItem.sauceLevel = sauceSelections[itemId] || 'original';
            cartItem.displayName = `${item.name} (${languageTexts[currentLang].sauceOptions[cartItem.sauceLevel]})`;
        }
        
        cart.push(cartItem);
    }
    
    // 显示添加成功提示
    const itemName = currentLang === 'zh' ? item.name : item.russian;
    showToast(`${languageTexts[currentLang].addedToCart}: ${itemName}`);
    
    // 更新购物车显示
    updateCartDisplay();
    
    setTimeout(() => {
        isProcessingClick = false;
    }, 100);
}

// 更新购物车显示
function updateCartDisplay() {
    const totalItems = Object.values(itemQuantities).reduce((sum, qty) => sum + qty, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // 更新购物车数量
    const cartCountElement = document.getElementById('cartCount');
    const previousCount = parseInt(cartCountElement.textContent) || 0;
    
    cartCountElement.textContent = totalItems;
    
    // 触发动画
    if (totalItems !== previousCount && totalItems > 0) {
        cartCountElement.classList.add('update');
        setTimeout(() => {
            cartCountElement.classList.remove('update');
        }, 500);
    }
    
    // 控制角标显示/隐藏
    if (totalItems === 0) {
        cartCountElement.style.opacity = '0';
        cartCountElement.style.transform = 'scale(0)';
    } else {
        cartCountElement.style.opacity = '1';
        cartCountElement.style.transform = 'scale(1)';
    }
    
    // 更新价格显示
    document.getElementById('cartTotal').textContent = formatPrice(total);
    document.getElementById('sidebarTotal').textContent = total;
    
    // 更新按钮状态
    const checkoutBtn = document.getElementById('checkoutBtn');
    const placeOrderBtn = document.getElementById('placeOrder');
    
    if (totalItems === 0) {
        checkoutBtn.disabled = true;
        placeOrderBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        placeOrderBtn.disabled = false;
    }
    
    // 更新购物车侧边栏
    updateCartSidebar();
}

// 更新购物车侧边栏
function updateCartSidebar() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart">${currentLang === 'zh' ? '购物车是空的' : 'Корзина пуста'}</div>`;
        return;
    }
    
    let html = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        
        // 【核心修改】：根据当前语言环境，动态判断使用俄语名字还是中文名字
        const baseName = currentLang === 'ru' ? item.russian : item.name;
        let finalName = baseName;
        
        // 处理含有“蘸料”等特殊口味后缀的情况，让后缀也能随语言切换
        if (item.sauceLevel) {
            const sauceText = languageTexts[currentLang].sauceOptions[item.sauceLevel];
            finalName = `${baseName} (${sauceText})`;
        }
        
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.number}. ${finalName}</div>
                    <div class="cart-item-price">${formatPrice(item.price)} ₽ × ${item.quantity}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
}

// 设置事件监听
function setupEventListeners() {
    // 分类切换
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // 更新活动分类
            document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // 更新当前分类显示
            document.getElementById('currentCategory').textContent = 
                languageTexts[currentLang].categories[category] || category;
            document.getElementById('categoryDesc').textContent = 
                languageTexts[currentLang].categoryDesc[category] || '';
            
            // 加载对应分类的菜品
            loadMenuItems(category);
        });
    });
    
    // 语言切换
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            console.log('切换语言到:', lang);
            currentLang = lang;
            
            // 保存语言设置
            localStorage.setItem('hangi_language', lang);
            
            // 更新按钮状态
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 更新整个界面语言
            updateLanguage();
        });
    });
    
    // 购物车切换
    document.getElementById('cartToggle').addEventListener('click', function() {
        document.getElementById('cartSidebar').classList.add('active');
    });
    
    document.getElementById('closeCart').addEventListener('click', function() {
        document.getElementById('cartSidebar').classList.remove('active');
    });
    
    // 菜单项事件代理
    document.getElementById('menuGrid').addEventListener('click', function(e) {
        const target = e.target;
        
        // 处理数量按钮
        if (target.classList.contains('minus') || target.classList.contains('plus')) {
            const itemId = parseInt(target.dataset.id);
            const change = target.classList.contains('minus') ? -1 : 1;
            updateQuantity(itemId, change);
        }
        
        // 处理添加到购物车按钮
        if (target.classList.contains('add-btn')) {
            const itemId = parseInt(target.dataset.id);
            addToCart(itemId);
            
            // 显示添加成功的反馈
            const texts = languageTexts[currentLang];
            showToast(texts.addedToCart);
        }
    });
    
    // 购物车侧边栏事件代理
    document.getElementById('cartItems').addEventListener('click', function(e) {
        const target = e.target;
        
        if (target.classList.contains('minus') || target.classList.contains('plus')) {
            const itemId = parseInt(target.dataset.id);
            const change = target.classList.contains('minus') ? -1 : 1;
            updateQuantity(itemId, change);
        }
    });
    
    // 蘸料选择变化
    document.getElementById('menuGrid').addEventListener('change', function(e) {
        if (e.target.type === 'radio' && e.target.name.startsWith('sauce-')) {
            const itemId = parseInt(e.target.name.split('-')[1]);
            const sauceLevel = e.target.value;
            sauceSelections[itemId] = sauceLevel;
            
            // 如果这个蘸料已经在购物车中，更新购物车中的显示名称
            const cartIndex = cart.findIndex(item => item.id === itemId);
            if (cartIndex > -1) {
                const item = menuItems.find(i => i.id === itemId);
                cart[cartIndex].sauceLevel = sauceLevel;
                cart[cartIndex].displayName = `${item.name} (${languageTexts[currentLang].sauceOptions[sauceLevel]})`;
                updateCartDisplay();
            }
        }
    });
    
    // 确认下单
    document.getElementById('placeOrder').addEventListener('click', function() {
    if (cart.length === 0) {
        const texts = languageTexts[currentLang];
        alert(texts.selectQuantity);
        return;
    }
        
        // 生成订单号
        const orderId = `#${orderCounter.toString().padStart(4, '0')}`;
        orderCounter++;

        // 获取桌号
        const tableNumber = getTableNumber();
        
        // 创建订单对象
        const newOrder = {
            id: orderId,
            tableNumber: tableNumber,
            items: [...cart], // 深拷贝购物车内容
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'pending',
            timestamp: new Date().toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'ru-RU'),
            note: document.getElementById('specialNote').value || '',
            memberPhone: '' // 可以后续添加会员关联
        };
        
        // 保存订单到 localStorage
        try {
            const existingOrders = JSON.parse(localStorage.getItem('hangi_orders') || '[]');
            existingOrders.push(newOrder);
            localStorage.setItem('hangi_orders', JSON.stringify(existingOrders));
            console.log('订单保存成功:', newOrder);
        } catch (error) {
            console.error('保存订单失败:', error);
            alert('订单保存失败，请重试');
            return;
        }
        // 更新订单号显示
        document.getElementById('orderId').textContent = orderId;
        
        // 显示成功弹窗
        document.getElementById('successModal').style.display = 'flex';
         
        // 清空购物车
        cart = [];
        itemQuantities = {};
        sauceSelections = {};
        
        // 清空备注
        document.getElementById('specialNote').value = '';

        // 更新显示
        updateCartDisplay();


        // 关闭购物车侧边栏
        document.getElementById('cartSidebar').classList.remove('active');
        
        // 重新加载当前菜品数量显示
        const activeCategory = document.querySelector('.category-item.active').dataset.category;
        loadMenuItems(activeCategory);
    });
    
    // 继续点餐按钮
    document.getElementById('continueOrder').addEventListener('click', function() {
        document.getElementById('successModal').style.display = 'none';
    });
    
    // 会员中心弹窗
    document.getElementById('memberCenterBtn').addEventListener('click', function() {
        document.getElementById('memberModal').style.display = 'flex';
    });
    
    document.getElementById('closeMember').addEventListener('click', function() {
        document.getElementById('memberModal').style.display = 'none';
    });
    
    // 会员标签页切换
    document.querySelectorAll('.member-tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            
            // 更新标签页按钮状态
            document.querySelectorAll('.member-tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应的标签页内容
            document.querySelectorAll('.member-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tab}-tab`).classList.add('active');
        });
    });
    
    // 会员注册表单提交
    document.getElementById('memberRegisterForm').addEventListener('submit', function(e) {
        e.preventDefault();
        registerMember();
    });
    
    // 查询会员按钮
    document.getElementById('queryMemberBtn').addEventListener('click', queryMember);
    
    // 历史记录弹窗关闭
    document.getElementById('closePointsHistory').addEventListener('click', function() {
        document.getElementById('pointsHistoryModal').style.display = 'none';
    });
    
    document.getElementById('closeRechargeHistory').addEventListener('click', function() {
        document.getElementById('rechargeHistoryModal').style.display = 'none';
    });
    
    // 注册成功弹窗关闭
    document.getElementById('closeRegisterSuccess').addEventListener('click', function() {
        document.getElementById('registerSuccessModal').style.display = 'none';
    });
    
    // 立即下单按钮
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cart.length === 0) {
            const texts = languageTexts[currentLang];
            alert(texts.selectQuantity);
            return;
        }
        
        document.getElementById('cartSidebar').classList.add('active');
    });
    
    // 点击弹窗外部关闭
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('member-modal')) {
            document.getElementById('memberModal').style.display = 'none';
        }
        if (e.target.classList.contains('success-modal')) {
            document.getElementById('successModal').style.display = 'none';
        }
        if (e.target.classList.contains('history-modal')) {
            e.target.style.display = 'none';
        }
        if (e.target.classList.contains('register-success-modal')) {
            e.target.style.display = 'none';
        }
    });
}

// 会员注册功能
function registerMember() {
    const name = document.getElementById('regName').value.trim();
    let phone = document.getElementById('regPhone').value.trim();
    const birthday = document.getElementById('regBirthday').value.trim();
    
    // 验证姓名
    if (!name) {
        const errorMsg = currentLang === 'zh' 
            ? '请输入姓名'
            : 'Пожалуйста, введите имя';
        alert(errorMsg);
        return;
    }
    
    // 验证电话
    if (!phone || phone.length !== 10 || !/^\d{10}$/.test(phone)) {
        const errorMsg = currentLang === 'zh' 
            ? '请输入10位数字电话号'
            : 'Пожалуйста, введите 10 цифр телефона';
        alert(errorMsg);
        return;
    }
    
    // 格式化电话
    const formattedPhone = `+7 (${phone.substring(0,3)}) ${phone.substring(3,6)}-${phone.substring(6,8)}-${phone.substring(8,10)}`;
    
    // 验证生日
    if (!birthday || birthday.length !== 8 || !/^\d{8}$/.test(birthday)) {
        const errorMsg = currentLang === 'zh' 
            ? '生日必须是8位数字 (格式: 日日月月年年年年)'
            : 'Дата рождения должна содержать 8 цифр (формат: ДДММГГГГ)';
        alert(errorMsg);
        return;
    }
    
    // 提取日、月、年
    const day = birthday.substring(0, 2);
    const month = birthday.substring(2, 4);
    const year = birthday.substring(4, 8);
    
    // 验证有效性
    const dayNum = parseInt(day, 10);
    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);
    
    if (monthNum < 1 || monthNum > 12) {
        const errorMsg = currentLang === 'zh' 
            ? '月份必须在1-12之间'
            : 'Месяц должен быть от 1 до 12';
        alert(errorMsg);
        return;
    }
    
    if (dayNum < 1 || dayNum > 31) {
        const errorMsg = currentLang === 'zh' 
            ? '日期必须在1-31之间'
            : 'День должен быть от 1 до 31';
        alert(errorMsg);
        return;
    }
    
    // 检查是否已注册
    const phoneDigits = phone;
    const existingMember = memberData.find(member => {
        const memberPhoneDigits = member.phone.replace(/\D/g, '').substring(1);
        return memberPhoneDigits === phoneDigits;
    });
    
    if (existingMember) {
        const errorMsg = currentLang === 'zh' 
            ? '该手机号已注册，请直接查询会员信息'
            : 'Этот телефон уже зарегистрирован. Пожалуйста, выполните поиск участника';
        alert(errorMsg);
        
        // 切换到查询标签页
        document.querySelector('.member-tab-btn[data-tab="query"]').click();
        document.getElementById('queryPhone').value = phone;
        setTimeout(() => queryMember(), 100);
        return;
    }
    
    // 格式化生日
    const formattedBirthday = `${day}-${month}-${year}`;
    
    // 创建会员对象
    const newMember = {
        id: Date.now(),
        name: name,
        phone: formattedPhone,
        birthday: formattedBirthday,
        points: 100,
        balance: 0,
        joinDate: new Date().toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'ru-RU'),
        pointsHistory: [{
            type: 'register',
            amount: 100,
            note: currentLang === 'zh' ? '注册赠送' : 'Регистрация',
            time: new Date().toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'ru-RU')
        }],
        rechargeHistory: [],
        lastOrderDate: null,
        totalOrders: 0,
        totalSpent: 0
    };
    
    // 保存会员数据
    memberData.push(newMember);
    localStorage.setItem('hangi_members', JSON.stringify(memberData));
    
    // 显示注册成功弹窗
    showRegisterSuccess({
        name: name,
        phone: formattedPhone,
        birthday: formattedBirthday,
        points: 100
    });
    
    // 清空表单
    document.getElementById('memberRegisterForm').reset();
}

// 查询会员
function queryMember() {
    let phone = document.getElementById('queryPhone').value.trim();
    
    if (!phone) {
        const errorMsg = currentLang === 'zh' 
            ? '请输入手机号'
            : 'Пожалуйста, введите телефон';
        alert(errorMsg);
        return;
    }
    
    // 处理电话号
    let phoneDigits = phone.replace(/\D/g, '');
    
    // 如果是10位数字，添加7
    if (phoneDigits.length === 10) {
        phoneDigits = '7' + phoneDigits;
    }
    
    // 如果是11位数字，格式化为标准格式
    if (phoneDigits.length === 11 && phoneDigits.startsWith('7')) {
        const formattedPhone = `+7 (${phoneDigits.substring(1,4)}) ${phoneDigits.substring(4,7)}-${phoneDigits.substring(7,9)}-${phoneDigits.substring(9,11)}`;
        
        // 查找会员
        const member = memberData.find(m => m.phone === formattedPhone);
        const infoDisplay = document.getElementById('memberInfoDisplay');
        
        if (!member) {
            infoDisplay.style.display = 'none';
            const errorMsg = currentLang === 'zh' 
                ? '未找到该手机号对应的会员'
                : 'Участник с таким телефоном не найден';
            alert(errorMsg);
            return;
        }
        
        // 显示会员信息
        document.getElementById('memberNameDisplay').textContent = member.name;
        document.getElementById('memberPhoneDisplay').textContent = member.phone;
        document.getElementById('memberBirthdayDisplay').textContent = member.birthday;
        document.getElementById('memberPointsDisplay').textContent = member.points || 0;
        document.getElementById('memberBalanceDisplay').textContent = `${member.balance || 0} ₽`;
        document.getElementById('memberJoinDate').textContent = member.joinDate;
        
        // 显示积分记录和充值记录按钮
        const viewPointsBtn = document.getElementById('viewPointsHistory');
        const viewRechargeBtn = document.getElementById('viewRechargeHistory');
        
        viewPointsBtn.onclick = () => showMemberPointsHistory(member.phone);
        viewRechargeBtn.onclick = () => showMemberRechargeHistory(member.phone);
        
        infoDisplay.style.display = 'block';
    } else {
        const errorMsg = currentLang === 'zh' 
            ? '请输入有效的电话号 (10位数字)'
            : 'Пожалуйста, введите корректный телефон (10 цифр)';
        alert(errorMsg);
    }
}

// 显示会员积分记录
function showMemberPointsHistory(phone) {
    const member = memberData.find(m => m.phone === phone);
    
    if (!member || !member.pointsHistory || member.pointsHistory.length === 0) {
        const historyList = document.getElementById('pointsHistoryList');
        historyList.innerHTML = currentLang === 'zh' 
            ? '<div style="text-align: center; padding: 40px; color: #666;">暂无积分记录</div>'
            : '<div style="text-align: center; padding: 40px; color: #666;">Нет истории баллов</div>';
    } else {
        let historyHtml = '';
        member.pointsHistory.forEach(record => {
            const actionText = currentLang === 'zh' 
                ? (record.type === 'register' ? '注册赠送' : 
                   record.type === 'order' ? '消费获得' : 
                   record.type === 'deduct' ? '积分扣除' : '其他')
                : (record.type === 'register' ? 'Регистрация' : 
                   record.type === 'order' ? 'Покупка' : 
                   record.type === 'deduct' ? 'Списание' : 'Другое');
            
            const amountSign = record.amount > 0 ? '+' : '';
            
            historyHtml += `
                <div class="history-item">
                    <div class="history-item-header">
                        <span class="history-amount">${actionText} ${amountSign}${record.amount} ${currentLang === 'zh' ? '积分' : 'баллов'}</span>
                        <span class="history-time">${record.time}</span>
                    </div>
                    <div class="history-note">${record.note || (currentLang === 'zh' ? '无备注' : 'Без заметки')}</div>
                </div>
            `;
        });
        
        document.getElementById('pointsHistoryList').innerHTML = historyHtml;
    }
    
    document.getElementById('pointsHistoryModal').style.display = 'flex';
}

// 显示会员充值记录
function showMemberRechargeHistory(phone) {
    const member = memberData.find(m => m.phone === phone);
    
    if (!member || !member.rechargeHistory || member.rechargeHistory.length === 0) {
        const historyList = document.getElementById('rechargeHistoryList');
        historyList.innerHTML = currentLang === 'zh' 
            ? '<div style="text-align: center; padding: 40px; color: #666;">暂无充值记录</div>'
            : '<div style="text-align: center; padding: 40px; color: #666;">Нет истории пополнений</div>';
    } else {
        let historyHtml = '';
        member.rechargeHistory.forEach(record => {
            historyHtml += `
                <div class="history-item">
                    <div class="history-item-header">
                        <span class="history-amount">${currentLang === 'zh' ? '充值' : 'Пополнение'} ${record.amount} ₽</span>
                        <span class="history-time">${record.time}</span>
                    </div>
                    <div class="history-note">${record.note || (currentLang === 'zh' ? '无备注' : 'Без заметки')}</div>
                </div>
            `;
        });
        
        document.getElementById('rechargeHistoryList').innerHTML = historyHtml;
    }
    
    document.getElementById('rechargeHistoryModal').style.display = 'flex';
}

// 显示注册成功弹窗
function showRegisterSuccess(memberData) {
    const modal = document.getElementById('registerSuccessModal');
    
    // 获取当前语言
    const isRussian = currentLang === 'ru';
    
    // 更新弹窗内容
    document.getElementById('registerSuccessTitle').textContent = isRussian ? 'Регистрация успешна!' : '注册成功！';
    document.getElementById('registerSuccessMessage').textContent = isRussian 
        ? 'Поздравляем, вы стали участником ХАНГИ!' 
        : '恭喜您成为ХАНГИ会员！';
    
    // 更新标签文字
    document.getElementById('successNameLabel').textContent = isRussian ? 'Имя: ' : '姓名：';
    document.getElementById('successPhoneLabel').textContent = isRussian ? 'Телефон: ' : '电话：';
    document.getElementById('successBirthdayLabel').textContent = isRussian ? 'Дата рождения: ' : '生日：';
    document.getElementById('successPointsLabel').textContent = isRussian ? 'Получено баллов: ' : '获得积分：';
    document.getElementById('birthdayGiftText').textContent = isRussian 
        ? 'В день рождения получаете фирменное блюдо!' 
        : '生日当天可获赠特色菜品一份！';
    document.getElementById('closeRegisterSuccess').textContent = isRussian ? 'OK' : '确认';
    
    // 更新会员信息
    document.getElementById('successMemberName').textContent = memberData.name;
    document.getElementById('successMemberPhone').textContent = memberData.phone;
    document.getElementById('successMemberBirthday').textContent = memberData.birthday;
    document.getElementById('successMemberPoints').textContent = memberData.points;
    
    // 显示弹窗
    modal.style.display = 'flex';
}

// 显示提示
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 12px 20px;
        border-radius: 5px;
        z-index: 1300;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
}

// 更新语言
function updateLanguage() {
    console.log('更新语言，当前语言:', currentLang);
    const isRussian = currentLang === 'ru';
    console.log('是否俄语:', isRussian);
    
    const texts = languageTexts[currentLang];
    console.log('会员中心文本:', texts.memberCenter);
    
    // 更新餐厅信息
    document.getElementById('restaurantName').textContent = texts.restaurantName;
    document.getElementById('addressText').textContent = texts.address;
    const phoneElement = document.getElementById('restaurantPhone');
    if (phoneElement) {
        phoneElement.textContent = texts.contactPhone || texts.phone; 
    }
    document.getElementById('hoursText').textContent = texts.hours;
    
    // 更新分类名称
    document.getElementById('catMust').textContent = texts.categories['必点'];
    document.getElementById('catVegetable').textContent = texts.categories['草原菌蔬'];
    document.getElementById('catHotpot').textContent = texts.categories['原野涮品'];
    document.getElementById('catMeat').textContent = texts.categories['大口吃肉'];
    document.getElementById('catBBQ').textContent = texts.categories['蒙古烧烤'];
    document.getElementById('catCold').textContent = texts.categories['凉菜'];
    document.getElementById('catStaple').textContent = texts.categories['牧民主食'];
    document.getElementById('catDrink').textContent = texts.categories['草原甜品/饮品'];
    document.getElementById('catAlcohol').textContent = texts.categories['酒水'];
    
    // 更新当前分类
    const activeCategory = document.querySelector('.category-item.active').dataset.category;
    document.getElementById('currentCategory').textContent = texts.categories[activeCategory] || activeCategory;
    document.getElementById('categoryDesc').textContent = texts.categoryDesc[activeCategory] || '';
    
    // 更新按钮文字
    document.getElementById('checkoutText').textContent = texts.checkout;
    document.getElementById('cartText').textContent = texts.cart;
    document.getElementById('cartTitle').textContent = texts.cartTitle;
    document.getElementById('placeOrderText').textContent = texts.placeOrder;
    document.getElementById('totalText').innerHTML = `${texts.total}: <span id="sidebarTotal">0</span> ₽`;
    document.getElementById('taxText').textContent = texts.tax;
    document.getElementById('noteLabel').textContent = texts.noteLabel;
    
    // 更新成功弹窗
    document.getElementById('successTitle').textContent = texts.orderSuccess;
    document.getElementById('orderNumText').innerHTML = 
        `${texts.orderNumber}: <span id="orderId">#0001</span>`;
    document.getElementById('waitText').textContent = texts.preparing;
    document.getElementById('memberTitle').textContent = texts.memberTitle;
    document.getElementById('memberDesc').textContent = texts.memberDesc;
    document.getElementById('memberBtn').textContent = texts.register;
    document.getElementById('continueOrder').textContent = texts.continue;
    
    // 更新添加按钮
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.textContent = texts.addToCart;
    });
    
    // 更新蘸料选项文字
    if (sauceSelections[3]) {
        document.querySelectorAll('.sauce-label').forEach(label => {
            const radio = label.previousElementSibling;
            if (radio && radio.name === 'sauce-3') {
                const value = radio.value;
                label.textContent = texts.sauceOptions[value];
            }
        });
    }
    
    // 重新加载当前分类的菜品以更新界面
    const activeCat = document.querySelector('.category-item.active').dataset.category;
    loadMenuItems(activeCat);
    
    // 更新购物车侧边栏
    updateCartSidebar();
    
    // ========== 会员中心语言更新 ==========
    console.log('开始更新会员中心语言...');
    
    // 1. 更新会员中心按钮文字
    const memberBtnText = document.getElementById('memberBtn') || 
                      document.getElementById('memberBtnText') || 
                      document.querySelector('.member-btn span');
    if (memberBtnText) {
        memberBtnText.textContent = texts.memberCenter;
        console.log('✅ 会员中心按钮更新为:', memberBtnText.textContent);
    } else {
        console.error('❌ 找不到会员中心按钮元素 memberBtn');
    }
    
    // 2. 更新会员特权标题
    const benefitsTitle = document.getElementById('benefitsTitle');
    if (benefitsTitle) {
        benefitsTitle.textContent = texts.memberBenefits;
        console.log('✅ 会员特权标题更新为:', benefitsTitle.textContent);
    } else {
        console.error('❌ 找不到会员特权标题元素 benefitsTitle');
    }
    
    // 3. 更新会员特权列表
    const benefits = {
        'benefit1': texts.benefit1,
        'benefit2': texts.benefit2,
        'benefit3': texts.benefit3,
        'benefit4': texts.benefit4,
        'benefit5': texts.benefit5
    };
    
    Object.keys(benefits).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.innerHTML = benefits[id].replace(/(\d+)/g, '<span class="highlight">$1</span>');
            console.log(`✅ ${id} 更新为:`, element.textContent);
        } else {
            console.error(`❌ 找不到元素 ${id}`);
        }
    });
    
    // 4. 更新会员中心弹窗标题
    const memberModalTitle = document.getElementById('memberModalTitle');
    if (memberModalTitle) {
        memberModalTitle.textContent = texts.memberCenter;
        console.log('✅ 会员中心弹窗标题更新为:', memberModalTitle.textContent);
    } else {
        console.error('❌ 找不到会员中心弹窗标题元素 memberModalTitle');
    }
    
    // 5. 更新标签页按钮
    const registerTabBtn = document.querySelector('.member-tab-btn[data-tab="register"]');
    const queryTabBtn = document.querySelector('.member-tab-btn[data-tab="query"]');
    
    if (registerTabBtn) {
        registerTabBtn.textContent = texts.registerMember;
        console.log('✅ 注册标签页按钮更新为:', registerTabBtn.textContent);
    } else {
        console.error('❌ 找不到注册标签页按钮');
    }
    
    if (queryTabBtn) {
        queryTabBtn.textContent = texts.queryMember;
        console.log('✅ 查询标签页按钮更新为:', queryTabBtn.textContent);
    } else {
        console.error('❌ 找不到查询标签页按钮');
    }
    
    // 6. 更新表单标签
    const formLabels = {
        'regNameLabel': texts.name + ':',
        'regPhoneLabel': texts.phone + ':',
        'regBirthdayLabel': texts.birthday + ':',
        'registerSubmit': texts.registerButton,
        'queryPhoneLabel': texts.phone + '查询:',
        'queryMemberBtn': texts.queryMember
    };
    
    Object.keys(formLabels).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = formLabels[id];
            console.log(`✅ ${id} 更新为:`, element.textContent);
        } else {
            console.warn(`⚠️ 找不到元素 ${id}，跳过更新`);
        }
    });
    
    // 7. 更新占位符
    const regNameInput = document.getElementById('regName');
    const regPhoneInput = document.getElementById('regPhone');
    const regBirthdayInput = document.getElementById('regBirthday');
    const queryPhoneInput = document.getElementById('queryPhone');
    
    if (regNameInput) {
        regNameInput.placeholder = texts.namePlaceholder;
        console.log('✅ 姓名占位符更新为:', regNameInput.placeholder);
    }
    if (regPhoneInput) {
        regPhoneInput.placeholder = texts.phonePlaceholder;
        console.log('✅ 电话占位符更新为:', regPhoneInput.placeholder);
    }
    if (regBirthdayInput) {
        regBirthdayInput.placeholder = texts.birthdayPlaceholder;
        console.log('✅ 生日占位符更新为:', regBirthdayInput.placeholder);
    }
    if (queryPhoneInput) {
        queryPhoneInput.placeholder = texts.phonePlaceholder;
        console.log('✅ 查询电话占位符更新为:', queryPhoneInput.placeholder);
    }
    
    // 8. 更新提示文字
    const phoneHint = document.getElementById('phoneHint');
    const birthdayHint = document.getElementById('birthdayHint');
    
    if (phoneHint) {
        phoneHint.textContent = texts.phoneHint;
        console.log('✅ 电话提示更新为:', phoneHint.textContent);
    }
    if (birthdayHint) {
        birthdayHint.textContent = texts.birthdayHint;
        console.log('✅ 生日提示更新为:', birthdayHint.textContent);
    }
    
    // 9. 更新会员信息显示标签
    const memberInfoLabels = {
        'detailPhone': texts.phone + ':',
        'detailBirthday': texts.birthday + ':',
        'detailPoints': (isRussian ? 'Баллы:' : '积分:'),
        'detailBalance': (isRussian ? 'Баланс:' : '余额:'),
        'detailJoinDate': (isRussian ? 'Дата регистрации:' : '注册时间:'),
        'viewPointsHistory': (isRussian ? 'История баллов' : '查看积分记录'),
        'viewRechargeHistory': (isRussian ? 'История пополнений' : '查看充值记录'),
        'pointsHistoryTitle': (isRussian ? 'История баллов' : '积分记录'),
        'rechargeHistoryTitle': (isRussian ? 'История пополнений' : '充值记录')
    };
    
    Object.keys(memberInfoLabels).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = memberInfoLabels[id];
        }
    });
    
    // 10. 更新成功弹窗的会员相关文本
    const successTitle = document.getElementById('registerSuccessTitle');
    const successMessage = document.getElementById('registerSuccessMessage');
    const successNameLabel = document.getElementById('successNameLabel');
    const successPhoneLabel = document.getElementById('successPhoneLabel');
    const successBirthdayLabel = document.getElementById('successBirthdayLabel');
    const successPointsLabel = document.getElementById('successPointsLabel');
    const birthdayGiftText = document.getElementById('birthdayGiftText');
    
    if (successTitle) successTitle.textContent = isRussian ? 'Регистрация успешна!' : '注册成功！';
    if (successMessage) successMessage.textContent = isRussian 
        ? 'Поздравляем, вы стали участником ХАНГИ!' 
        : '恭喜您成为ХАНГИ会员！';
    if (successNameLabel) successNameLabel.textContent = isRussian ? 'Имя: ' : '姓名：';
    if (successPhoneLabel) successPhoneLabel.textContent = isRussian ? 'Телефон: ' : '电话：';
    if (successBirthdayLabel) successBirthdayLabel.textContent = isRussian ? 'Дата рождения: ' : '生日：';
    if (successPointsLabel) successPointsLabel.textContent = isRussian ? 'Получено баллов: ' : '获得积分：';
    if (birthdayGiftText) birthdayGiftText.textContent = isRussian 
        ? 'В день рождения получаете фирменное блюдо!' 
        : '生日当天可获赠特色菜品一份！';
    
    console.log('✅ 会员中心语言更新完成！');
}

// 设置会员中心事件监听
function setupMemberCenterEvents() {
    // 会员中心按钮点击事件
    const memberCenterBtn = document.getElementById('memberCenterBtn');
    if (memberCenterBtn) {
        memberCenterBtn.addEventListener('click', function() {
            console.log('打开会员中心');
            const memberModal = document.getElementById('memberModal');
            if (memberModal) {
                memberModal.style.display = 'flex';
                
                // 重置表单
                const registerForm = document.getElementById('memberRegisterForm');
                if (registerForm) {
                    registerForm.reset();
                }
                
                // 隐藏查询结果
                const infoDisplay = document.getElementById('memberInfoDisplay');
                if (infoDisplay) {
                    infoDisplay.style.display = 'none';
                }
            }
        });
    }
    
    // 关闭会员中心
    const closeMemberBtn = document.getElementById('closeMember');
    if (closeMemberBtn) {
        closeMemberBtn.addEventListener('click', function() {
            const memberModal = document.getElementById('memberModal');
            if (memberModal) {
                memberModal.style.display = 'none';
            }
        });
    }
    
    // 点击弹窗外部关闭
    window.addEventListener('click', function(e) {
        const memberModal = document.getElementById('memberModal');
        if (memberModal && e.target === memberModal) {
            memberModal.style.display = 'none';
        }
    });
    
    // 会员标签页切换
    const memberTabBtns = document.querySelectorAll('.member-tab-btn');
    if (memberTabBtns.length > 0) {
        memberTabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tab = this.getAttribute('data-tab');
                
                // 更新按钮状态
                memberTabBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // 显示对应的标签页
                document.querySelectorAll('.member-tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                const targetTab = document.getElementById(tab + '-tab');
                if (targetTab) {
                    targetTab.classList.add('active');
                }
            });
        });
    }
    
    // 查询会员按钮
    const queryMemberBtn = document.getElementById('queryMemberBtn');
    if (queryMemberBtn) {
        queryMemberBtn.addEventListener('click', queryMember);
    }
    
    // 会员注册表单提交
    const registerForm = document.getElementById('memberRegisterForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            registerMember();
        });
    }
    
    // 注册成功弹窗关闭
    const closeRegisterSuccess = document.getElementById('closeRegisterSuccess');
    if (closeRegisterSuccess) {
        closeRegisterSuccess.addEventListener('click', function() {
            const modal = document.getElementById('registerSuccessModal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // 历史记录弹窗关闭
    const closePointsHistory = document.getElementById('closePointsHistory');
    if (closePointsHistory) {
        closePointsHistory.addEventListener('click', function() {
            const modal = document.getElementById('pointsHistoryModal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    const closeRechargeHistory = document.getElementById('closeRechargeHistory');
    if (closeRechargeHistory) {
        closeRechargeHistory.addEventListener('click', function() {
            const modal = document.getElementById('rechargeHistoryModal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // 点击历史记录弹窗外部关闭
    window.addEventListener('click', function(e) {
        const pointsModal = document.getElementById('pointsHistoryModal');
        const rechargeModal = document.getElementById('rechargeHistoryModal');
        const successModal = document.getElementById('registerSuccessModal');
        
        if (pointsModal && e.target === pointsModal) {
            pointsModal.style.display = 'none';
        }
        if (rechargeModal && e.target === rechargeModal) {
            rechargeModal.style.display = 'none';
        }
        if (successModal && e.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
    // 积分记录和充值记录按钮
    const viewPointsBtn = document.getElementById('viewPointsHistory');
    const viewRechargeBtn = document.getElementById('viewRechargeHistory');
    
    if (viewPointsBtn) {
        viewPointsBtn.addEventListener('click', function() {
            const phone = document.getElementById('queryPhone').value;
            if (phone) {
                showMemberPointsHistory(phone);
            } else {
                const errorMsg = currentLang === 'zh' 
                    ? '请先查询会员信息'
                    : 'Сначала найдите участника';
                alert(errorMsg);
            }
        });
    }
    
    if (viewRechargeBtn) {
        viewRechargeBtn.addEventListener('click', function() {
            const phone = document.getElementById('queryPhone').value;
            if (phone) {
                showMemberRechargeHistory(phone);
            } else {
                const errorMsg = currentLang === 'zh' 
                    ? '请先查询会员信息'
                    : 'Сначала найдите участника';
                alert(errorMsg);
            }
        });
    }
}

// 会员注册功能
function registerMember() {
    const name = document.getElementById('regName').value.trim();
    let phone = document.getElementById('regPhone').value.trim();
    const birthday = document.getElementById('regBirthday').value.trim();
    
    // 验证姓名
    if (!name) {
        const errorMsg = currentLang === 'zh' 
            ? '请输入姓名'
            : 'Пожалуйста, введите имя';
        alert(errorMsg);
        return;
    }
    
    // 验证电话
    if (!phone || phone.length !== 10 || !/^\d{10}$/.test(phone)) {
        const errorMsg = currentLang === 'zh' 
            ? '请输入10位数字电话号'
            : 'Пожалуйста, введите 10 цифр телефона';
        alert(errorMsg);
        return;
    }
    
    // 格式化电话
    const formattedPhone = `+7 (${phone.substring(0,3)}) ${phone.substring(3,6)}-${phone.substring(6,8)}-${phone.substring(8,10)}`;
    
    // 验证生日
    if (!birthday || birthday.length !== 8 || !/^\d{8}$/.test(birthday)) {
        const errorMsg = currentLang === 'zh' 
            ? '生日必须是8位数字 (格式: 日日月月年年年年)'
            : 'Дата рождения должна содержать 8 цифр (формат: ДДММГГГГ)';
        alert(errorMsg);
        return;
    }
    
    // 提取日、月、年
    const day = birthday.substring(0, 2);
    const month = birthday.substring(2, 4);
    const year = birthday.substring(4, 8);
    
    // 验证有效性
    const dayNum = parseInt(day, 10);
    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);
    
    if (monthNum < 1 || monthNum > 12) {
        const errorMsg = currentLang === 'zh' 
            ? '月份必须在1-12之间'
            : 'Месяц должен быть от 1 до 12';
        alert(errorMsg);
        return;
    }
    
    if (dayNum < 1 || dayNum > 31) {
        const errorMsg = currentLang === 'zh' 
            ? '日期必须在1-31之间'
            : 'День должен быть от 1 до 31';
        alert(errorMsg);
        return;
    }
    
    // 检查是否已注册
    const phoneDigits = phone;
    const existingMember = memberData.find(member => {
        const memberPhoneDigits = member.phone.replace(/\D/g, '').substring(1);
        return memberPhoneDigits === phoneDigits;
    });
    
    if (existingMember) {
        const errorMsg = currentLang === 'zh' 
            ? '该手机号已注册，请直接查询会员信息'
            : 'Этот телефон уже зарегистрирован. Пожалуйста, выполните поиск участника';
        alert(errorMsg);
        
        // 切换到查询标签页
        document.querySelector('.member-tab-btn[data-tab="query"]').click();
        document.getElementById('queryPhone').value = phone;
        setTimeout(() => queryMember(), 100);
        return;
    }
    
    // 格式化生日
    const formattedBirthday = `${day.padStart(2, '0')}-${month.padStart(2, '0')}-${year}`;
    
    // 创建会员对象
    const newMember = {
        id: Date.now(),
        name: name,
        phone: formattedPhone,
        birthday: formattedBirthday,
        points: 100,
        balance: 0,
        joinDate: new Date().toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'ru-RU'),
        pointsHistory: [{
            type: 'register',
            amount: 100,
            note: currentLang === 'zh' ? '注册赠送' : 'Регистрация',
            time: new Date().toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'ru-RU')
        }],
        rechargeHistory: [],
        lastOrderDate: null,
        totalOrders: 0,
        totalSpent: 0
    };
    
    // 保存会员数据
    memberData.push(newMember);
    localStorage.setItem('hangi_members', JSON.stringify(memberData));
    
    console.log('✅ 新会员注册成功:', newMember);
    
    // 显示注册成功弹窗
    showRegisterSuccess({
        name: name,
        phone: formattedPhone,
        birthday: formattedBirthday,
        points: 100
    });
    
    // 清空表单
    document.getElementById('memberRegisterForm').reset();
}

// 查询会员
function queryMember() {
    let phone = document.getElementById('queryPhone').value.trim();
    
    if (!phone) {
        const errorMsg = currentLang === 'zh' 
            ? '请输入手机号'
            : 'Пожалуйста, введите телефон';
        alert(errorMsg);
        return;
    }
    
    // 处理电话号
    let phoneDigits = phone.replace(/\D/g, '');
    
    // 如果是10位数字，添加7
    if (phoneDigits.length === 10) {
        phoneDigits = '7' + phoneDigits;
    }
    
    // 如果是11位数字，格式化为标准格式
    if (phoneDigits.length === 11 && phoneDigits.startsWith('7')) {
        const formattedPhone = `+7 (${phoneDigits.substring(1,4)}) ${phoneDigits.substring(4,7)}-${phoneDigits.substring(7,9)}-${phoneDigits.substring(9,11)}`;
        
        // 查找会员
        const member = memberData.find(m => m.phone === formattedPhone);
        const infoDisplay = document.getElementById('memberInfoDisplay');
        
        if (!member) {
            if (infoDisplay) {
                infoDisplay.style.display = 'none';
            }
            const errorMsg = currentLang === 'zh' 
                ? '未找到该手机号对应的会员'
                : 'Участник с таким телефоном не найден';
            alert(errorMsg);
            return;
        }
        
        // 显示会员信息
        document.getElementById('memberNameDisplay').textContent = member.name;
        document.getElementById('memberPhoneDisplay').textContent = member.phone;
        document.getElementById('memberBirthdayDisplay').textContent = member.birthday;
        document.getElementById('memberPointsDisplay').textContent = member.points || 0;
        document.getElementById('memberBalanceDisplay').textContent = `${member.balance || 0} ₽`;
        document.getElementById('memberJoinDate').textContent = member.joinDate;
        
        if (infoDisplay) {
            infoDisplay.style.display = 'block';
        }
        
        console.log('✅ 查询到会员信息:', member);
    } else {
        const errorMsg = currentLang === 'zh' 
            ? '请输入有效的电话号 (10位数字)'
            : 'Пожалуйста, введите корректный телефон (10 цифр)';
        alert(errorMsg);
    }
}

// 显示注册成功弹窗
function showRegisterSuccess(memberData) {
    const modal = document.getElementById('registerSuccessModal');
    if (!modal) {
        console.error('注册成功弹窗未找到');
        return;
    }
    
    // 获取当前语言
    const isRussian = currentLang === 'ru';
    
    // 更新会员信息显示
    document.getElementById('successMemberName').textContent = memberData.name;
    document.getElementById('successMemberPhone').textContent = memberData.phone;
    document.getElementById('successMemberBirthday').textContent = memberData.birthday;
    document.getElementById('successMemberPoints').textContent = memberData.points;
    
    // 更新按钮文字
    const closeBtn = document.getElementById('closeRegisterSuccess');
    if (closeBtn) {
        closeBtn.textContent = isRussian ? 'OK' : '确认';
    }
    
    // 显示弹窗
    modal.style.display = 'flex';
    
    console.log('✅ 显示注册成功弹窗');
}

// 显示会员积分记录
function showMemberPointsHistory(phone) {
    const member = memberData.find(m => m.phone === phone);
    
    if (!member || !member.pointsHistory || member.pointsHistory.length === 0) {
        const historyList = document.getElementById('pointsHistoryList');
        if (historyList) {
            historyList.innerHTML = currentLang === 'zh' 
                ? '<div style="text-align: center; padding: 40px; color: #666;">暂无积分记录</div>'
                : '<div style="text-align: center; padding: 40px; color: #666;">Нет истории баллов</div>';
        }
    } else {
        let historyHtml = '';
        member.pointsHistory.forEach(record => {
            const actionText = currentLang === 'zh' 
                ? (record.type === 'register' ? '注册赠送' : 
                   record.type === 'order' ? '消费获得' : 
                   record.type === 'deduct' ? '积分扣除' : '其他')
                : (record.type === 'register' ? 'Регистрация' : 
                   record.type === 'order' ? 'Покупка' : 
                   record.type === 'deduct' ? 'Списание' : 'Другое');
            
            const amountSign = record.amount > 0 ? '+' : '';
            
            historyHtml += `
                <div class="history-item">
                    <div class="history-item-header">
                        <span class="history-amount">${actionText} ${amountSign}${record.amount} ${currentLang === 'zh' ? '积分' : 'баллов'}</span>
                        <span class="history-time">${record.time}</span>
                    </div>
                    <div class="history-note">${record.note || (currentLang === 'zh' ? '无备注' : 'Без заметки')}</div>
                </div>
            `;
        });
        
        const pointsHistoryList = document.getElementById('pointsHistoryList');
        if (pointsHistoryList) {
            pointsHistoryList.innerHTML = historyHtml;
        }
    }
    
    const modal = document.getElementById('pointsHistoryModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// 显示会员充值记录
function showMemberRechargeHistory(phone) {
    const member = memberData.find(m => m.phone === phone);
    
    if (!member || !member.rechargeHistory || member.rechargeHistory.length === 0) {
        const historyList = document.getElementById('rechargeHistoryList');
        if (historyList) {
            historyList.innerHTML = currentLang === 'zh' 
                ? '<div style="text-align: center; padding: 40px; color: #666;">暂无充值记录</div>'
                : '<div style="text-align: center; padding: 40px; color: #666;">Нет истории пополнений</div>';
        }
    } else {
        let historyHtml = '';
        member.rechargeHistory.forEach(record => {
            historyHtml += `
                <div class="history-item">
                    <div class="history-item-header">
                        <span class="history-amount">${currentLang === 'zh' ? '充值' : 'Пополнение'} ${record.amount} ₽</span>
                        <span class="history-time">${record.time}</span>
                    </div>
                    <div class="history-note">${record.note || (currentLang === 'zh' ? '无备注' : 'Без заметки')}</div>
                </div>
            `;
        });
        
        const rechargeHistoryList = document.getElementById('rechargeHistoryList');
        if (rechargeHistoryList) {
            rechargeHistoryList.innerHTML = historyHtml;
        }
    }
    
    const modal = document.getElementById('rechargeHistoryModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// 添加CSS动画样式
if (!document.querySelector('#toastStyle')) {
    const style = document.createElement('style');
    style.id = 'toastStyle';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .toast { animation: slideIn 0.3s ease; }
        
        /* 购物车角标动画 */
        .cart-badge.update {
            animation: bounce 0.5s ease;
        }
        @keyframes bounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.3); }
        }
    `;
    document.head.appendChild(style);
}

console.log('✅ script.js 文件加载完成！');