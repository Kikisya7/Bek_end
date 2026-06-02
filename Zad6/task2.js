const { Transform } = require('stream');

class StatsStream extends Transform {
    _transform(chunk, encoding, callback) {
        const text = chunk.toString();

        const chars = text.length;
        const words = text.trim().split(/\s+/).filter(Boolean).length;

        console.log("TEXT:", text);
        console.log("CHARS:", chars);
        console.log("WORDS:", words);

        callback();
    }
}

process.stdin.pipe(new StatsStream());