const { Transform } = require('stream');

class UpperCaseStream extends Transform {
    _transform(chunk, encoding, callback) {
        let text = chunk.toString();
        let result = '';

        for (let char of text) {
            if (/[0-9]/.test(char)) {
                result += char; // числа НЕ меняем
            } else {
                result += char.toUpperCase();
            }
        }

        console.log(result);
        callback();
    }
}

process.stdin.pipe(new UpperCaseStream());