class PriorityQueue {
    constructor() {
        this.queue = [];
        this.processing = false;
    }

    /**
     * @param {Function} promiseFactory - функция, возвращающая проміс
     * @param {number} priority - Вищий номер = вищий пріоритет
     */
    add(promiseFactory, priority = 0) {
        // Добавляем задачу в очередь
        this.queue.push({ promiseFactory, priority });

        // Сортируем по убыванию приоритета
        this.queue.sort((a, b) => b.priority - a.priority);

        // Запускаем обработку, если ещё не идёт
        if (!this.processing) this.process();
    }

    async process() {
        this.processing = true;

        while (this.queue.length > 0) {
            const { promiseFactory } = this.queue.shift(); // берём первый элемент
            try {
                await promiseFactory(); // выполняем
            } catch (err) {
                console.log('Помилка:', err);
            }
        }

        this.processing = false;
    }
}

// Перевірка:
const queue2 = new PriorityQueue();

queue2.add(() => Promise.resolve(console.log('  Priority 1')), 1);
queue2.add(() => Promise.resolve(console.log('  Priority 5')), 5);
queue2.add(() => Promise.resolve(console.log('  Priority 3')), 3);

console.log('Тест 21.2: Виконання за пріоритетом:');
// Очікується порядок: Priority 5 → Priority 3 → Priority 1