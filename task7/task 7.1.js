/**
 * Створіть ланцюжок промісів:
 * 1. Починається з числа 5
 * 2. Множить на 2
 * 3. Додає 10
 * 4. Конвертує в рядок
 */
function simpleChain() {
    return Promise.resolve(5)
        .then(function(num) {
            return num * 2; // множимо на 2
        })
        .then(function(num) {
            return num + 10; // додаємо 10
        })
        .then(function(num) {
            return String(num); // конвертуємо в рядок
        });
}

// Перевірка:
simpleChain()
    .then(result => console.log('Тест 7.1:', result)); // Очікується: "20"