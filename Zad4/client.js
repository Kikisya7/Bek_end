const http = require('http');
const fs = require('fs');
const zlib = require('zlib');

const file = fs.createReadStream('Zad4.txt');
const gzip = zlib.createGzip();

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/',
    method: 'POST',
    headers: {
        'Content-Encoding': 'gzip'
    }
};

const req = http.request(options, (res) => {
    res.on('data', (chunk) => {
        console.log(chunk.toString());
    });
});

file.pipe(gzip).pipe(req);

