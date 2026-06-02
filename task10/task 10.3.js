/**
 * Отримайте дані від найшвидшого сервера
 *
 * @returns {Promise<{server: string, data: string, responseTime: number}>}
 */
// Симуляція запитів до різних серверів
function fetchFromServer(serverName, delay) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                server: serverName,
                data: `Data from ${serverName}`,
                responseTime: delay
            });
        }, delay);
    });
}

/**
 * Отримайте дані від найшвидшого сервера
 *
 * @returns {Promise<{server: string, data: string, responseTime: number}>}
 */
function fetchFromFastestServer() {
    const serverA = fetchFromServer('Server A', 1000);
    const serverB = fetchFromServer('Server B', 500);
    const serverC = fetchFromServer('Server C', 800);

    return Promise.race([serverA, serverB, serverC]);
}

// Перевірка:
fetchFromFastestServer()
    .then(result => console.log('Тест 10.3:', result));