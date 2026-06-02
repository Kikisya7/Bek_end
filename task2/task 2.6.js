/**
 * Створіть функцію, яка конвертує масив значень в масив промісів
 * Кожен проміс має резолвитися з відповідним значенням
 *
 * @param {any[]} values
 * @returns {Promise<any>[]}
 */
function valuesToPromises(values) {
    // Для кожного значення створюємо Promise, який одразу резолвиться
    return values.map(function(value) {
        return Promise.resolve(value);
    });
}

// Перевірка:
const promises = valuesToPromises([1, 2, 3]);
Promise.all(promises)
    .then(results => console.log('Тест 2.6:', results));