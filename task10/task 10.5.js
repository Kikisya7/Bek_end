/**
 * Спробуйте отримати дані з кількох джерел
 * Поверніть перше успішне
 */
// Симуляція ненадійного джерела
function unreliableSource(name, delay, shouldFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error(`${name} failed`));
            } else {
                resolve({ source: name, data: 'Success!' });
            }
        }, delay);
    });
}

/**
 * Спробуйте отримати дані з кількох джерел
 * Поверніть перше успішне
 */
function getDataFromAnySource() {
    const sourceA = unreliableSource('Source A', 300, true);
    const sourceB = unreliableSource('Source B', 500, false);
    const sourceC = unreliableSource('Source C', 200, true);

    // Використовуємо Promise.any() щоб повернути перше успішне
    return Promise.any([sourceA, sourceB, sourceC])
        .catch(() => {
            // Якщо всі джерела впали
            return Promise.reject(new Error('Всі джерела не вдалися'));
        });
}

// Перевірка:
getDataFromAnySource()
    .then(result => console.log('Тест 10.4:', result))
    .catch(err => console.log('Помилка:', err.message));