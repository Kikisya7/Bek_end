const { Transform } = require('stream');

class ColorStream extends Transform {
    constructor(keywords) {
        super();
        this.keywords = keywords;

        this.colors = {
            red: "\x1b[31m",
            green: "\x1b[32m",
            yellow: "\x1b[33m",
            blue: "\x1b[34m",
            reset: "\x1b[0m"
        };
    }

    _transform(chunk, encoding, callback) {
        let text = chunk.toString();

        // подсветка слов
        for (let word in this.keywords) {
            const color = this.colors[this.keywords[word]];
            text = text.split(word).join(color + word + this.colors.reset);
        }

        // числа всегда жёлтые
        text = text.replace(/\d+/g, (num) => {
            return this.colors.yellow + num + this.colors.reset;
        });

        console.log(text);
        callback();
    }
}

// ключевые слова и цвета
const keywords = {
    error: "red",
    success: "green",
    warning: "blue"
};

process.stdin.pipe(new ColorStream(keywords));