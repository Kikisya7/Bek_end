/**
 * Створіть ланцюжок обробки даних користувача:
 * 1. Конвертувати name у верхній регістр
 * 2. Додати поле isAdult (age >= 18)
 * 3. Додати поле nameLength
 *
 * @param {{name: string, age: number}} user
 * @returns {Promise<{name: string, age: number, isAdult: boolean, nameLength: number}>}
 */
function processUser(user) {
    return Promise.resolve(user)
        .then(function(u) {
            // Конвертуємо ім'я у верхній регістр
            u.name = u.name.toUpperCase();
            return u;
        })
        .then(function(u) {
            // Додаємо поле isAdult
            u.isAdult = u.age >= 18;
            return u;
        })
        .then(function(u) {
            // Додаємо довжину імені
            u.nameLength = u.name.replace(/\s+/g, '').length; // без пробілів
            return u;
        });
}

// Перевірка:
processUser({ name: 'john doe', age: 25 })
    .then(result => console.log('Тест 7.2:', result));