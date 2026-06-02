/**
 * Створіть функцію, яка перевіряє вік користувача
 * - age < 0: reject 'Невірний вік'
 * - age < 18: reject 'Занадто молодий'
 * - age >= 18 та age < 65: resolve {age, category: 'дорослий'}
 * - age >= 65: resolve {age, category: 'пенсіонер'}
 *
 * @param {number} age
 * @returns {Promise<{age: number, category: string}, string>}
 */
function checkAge(age) {
    return new Promise(function(resolve, reject) {

        if (age < 0) {
            reject('Невірний вік');
        }
        else if (age < 18) {
            reject('Занадто молодий');
        }
        else if (age < 65) {
            resolve({ age: age, category: 'дорослий' });
        }
        else {
            resolve({ age: age, category: 'пенсіонер' });
        }

    });
}

// Перевірка
checkAge(25)
    .then(result => console.log('Результат:', result))
    .catch(error => console.log('Помилка:', error));

checkAge(70)
    .then(result => console.log('Результат:', result))
    .catch(error => console.log('Помилка:', error));

checkAge(15)
    .then(result => console.log('Результат:', result))
    .catch(error => console.log('Помилка:', error));

checkAge(-5)
    .then(result => console.log('Результат:', result))
    .catch(error => console.log('Помилка:', error));