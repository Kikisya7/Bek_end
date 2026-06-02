/**
 * Створіть проміс, який симулює авторизацію користувача
 * - Якщо username та password не порожні - resolve з об'єктом користувача
 * - Якщо username порожній - reject з 'Імʼя користувача обовʼязкове'
 * - Якщо password порожній - reject з 'Пароль обовʼязковий'
 * - Якщо password коротший за 6 символів - reject з 'Пароль занадто короткий'
 *
 * @param {string} username
 * @param {string} password
 * @returns {Promise<{username: string, authenticated: boolean}, string>}
 */
function authenticateUser(username, password) {
    return new Promise((resolve, reject) => {
        if (!username) {
            reject('Імʼя користувача обовʼязкове');
        } else if (!password) {
            reject('Пароль обовʼязковий');
        } else if (password.length < 6) {
            reject('Пароль занадто короткий');
        } else {
            resolve({
                username: username,
                authenticated: true
            });
        }
    });
}

// Перевірка:
authenticateUser('john', 'password123')
    .then(user => console.log('Тест 1.4 (успіх):', user))
    .catch(err => console.log('Помилка:', err));

authenticateUser('', 'password123')
    .then(user => console.log('Не повинно виконатися'))
    .catch(err => console.log('Тест 1.4 (немає username):', err));

authenticateUser('john', '12345')
    .then(user => console.log('Не повинно виконатися'))
    .catch(err => console.log('Тест 1.4 (короткий пароль):', err));