const http = require('http');
const fs = require('fs');
const zlib = require('zlib');

const server = http.createServer((req, res) => {

    if (req.method === 'POST') {

        const file = fs.createWriteStream('received_Zad4.txt');
        const gunzip = zlib.createGunzip();

        req.pipe(gunzip).pipe(file);

        req.on('end', () => {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('File received and decompressed');
        });

    } else {
        res.writeHead(405);
        res.end('Only POST allowed');
    }
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
