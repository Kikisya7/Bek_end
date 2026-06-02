/**
 * Завантажити дані з кількох API
 * Повертає об'єкт з успішними результатами та помилками
 */
// Симуляція запиту до API
function fetchAPI(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (url.includes('broken')) {
                reject(new Error(`API ${url} is down`));
            } else {
                resolve({ url, data: `Data from ${url}` });
            }
        }, Math.random() * 300);
    });
}

/**
 * Завантажити дані з кількох API
 * Повертає об'єкт з успішними результатами та помилками
 */
async function fetchMultipleAPIs(urls) {
    // Створюємо масив промісів для всіх URL
    const promises = urls.map(url => fetchAPI(url));

    // Чекаємо, поки всі проміси завершаться (успіх або помилка)
    const results = await Promise.allSettled(promises);

    // Розділяємо успішні та неуспішні результати
    const successful = [];
    const failed = [];

    results.forEach(r => {
        if (r.status === 'fulfilled') {
            successful.push(r.value);
        } else {
            failed.push(r.reason);
            console.log('Помилка:', r.reason.message); // лог помилки
        }
    });

    return { successful, failed };
}

// Перевірка:
const apis = [
    'https://api1.com/data',
    'https://api2-broken.com/data',
    'https://api3.com/data',
    'https://api4-broken.com/data',
    'https://api5.com/data'
];

fetchMultipleAPIs(apis)
    .then(result => {
        console.log('Тест 11.3:');
        console.log('  Successful:', result.successful.length);
        console.log('  Failed:', result.failed.length);
    });