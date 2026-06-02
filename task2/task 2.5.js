/**
 * Створіть функцію для конвертації callback-based функції в проміс
 *
 * @param {any} value
 * @returns {Promise<string>}
 */
function callbackToPromise(value) {

    return new Promise(function(resolve, reject) {

        function callback(error, result) {
            if (error) {
                reject(error);
            } else {
                resolve(result);
            }
        }

        // Імітація асинхронної роботи
        setTimeout(function() {
            callback(null, 'Оброблено: ' + value);
        }, 100);

    });

}

// Перевірка:
callbackToPromise('test')
    .then(result => console.log('Тест 2.5:', result));