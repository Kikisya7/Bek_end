/**
 * Функція оформлення замовлення
 * 1. Отримати продукт за ID
 * 2. Перевірити наявність на складі
 * 3. Обчислити вартість
 * 4. Обробити всі можливі помилки
 */
// Масив продуктів
const products = {
    101: { id: 101, name: 'Laptop', price: 1000, stock: 5 },
    102: { id: 102, name: 'Mouse', price: 25, stock: 50 },
    103: { id: 103, name: 'Keyboard', price: 75, stock: 0 }
};

// Функція отримання продукту
function getProduct(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = products[productId];
            if (product) resolve(product);
            else reject(new Error('Product not found'));
        }, 100);
    });
}

// Перевірка на наявність на складі
function checkStock(product) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (product.stock > 0) resolve(product);
            else reject(new Error('Out of stock'));
        }, 100);
    });
}

// Обчислення вартості замовлення
function calculateTotal(product, quantity) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                product: product.name,
                quantity: quantity,
                unitPrice: product.price,
                total: product.price * quantity
            });
        }, 100);
    });
}

// Функція оформлення замовлення
function placeOrder(productId, quantity) {
    return getProduct(productId)
        .then(product => checkStock(product))
        .then(product => calculateTotal(product, quantity))
        .catch(error => {
            let msg;
            if (error.message === 'Product not found') msg = 'Продукт не знайдено';
            else if (error.message === 'Out of stock') msg = 'Немає на складі';
            else msg = 'Помилка';
            return { error: msg };
        });
}

// Перевірка:
placeOrder(101, 2).then(result => console.log('Тест 7.5a:', result));
placeOrder(103, 1).then(result => console.log('Тест 7.5b:', result));
placeOrder(999, 1).then(result => console.log('Тест 7.5c:', result));