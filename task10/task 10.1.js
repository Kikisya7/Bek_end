/**
 * Створіть функцію, яка повертає найшвидшу відповідь
 *
 * @param {number[]} delays - Масив затримок в мілісекундах
 * @returns {Promise<number>} - Найменша затримка
 */
function getFastestResponse(delays) {
    // Створюємо масив промісів
    const promises = delays.map(delay =>
        new Promise(resolve => setTimeout(() => resolve(delay), delay))
    );

    // Повертаємо найшвидший проміс
    return Promise.race(promises);
}

// Перевірка:
getFastestResponse([1000, 500, 2000, 300])
    .then(result => console.log('Тест 10.1:', result)); // Очікується: 300