class RetryQueue {
    constructor(maxRetries = 3) {
        this.queue = [];
        this.maxRetries = maxRetries;
        this.processing = false;
    }

    /**
     * Додаємо задачу в чергу
     * @param {Function} promiseFactory - функція, яка повертає проміс
     * @param {number} retries - поточна кількість спроб
     */
    add(promiseFactory, retries = 0) {
        this.queue.push({ promiseFactory, retries });

        if (!this.processing) this.process();
    }

    async process() {
        this.processing = true;

        while (this.queue.length > 0) {
            const task = this.queue.shift();

            try {
                const result = await task.promiseFactory();++
                console.log('  Завдання виконано успішно:', result);
            } catch (err) {
                if (task.retries < this.maxRetries) {
                    console.log(`  Спроба ${task.retries + 1} через помилку: ${err.message}`);
                    // Додаємо задачу назад у чергу з інкрементом retries
                    this.queue.unshift({ promiseFactory: task.promiseFactory, retries: task.retries + 1 });
                } else {
                    console.log(`  Досягнуто максимум спроб. Завдання не виконано: ${err.message}`);
                }
            }
        }

        this.processing = false;
    }
}

// Перевірка:
const queue5 = new RetryQueue(3);
let attempt = 0;

queue5.add(() => {
    attempt++;
    console.log(`  Спроба виконання ${attempt}`);
    if (attempt < 3) {
        return Promise.reject(new Error('Помилка'));
    }
    return Promise.resolve('Успіх!');
});

console.log('Тест 21.5: Черга з автоматичним повтором (retry)');