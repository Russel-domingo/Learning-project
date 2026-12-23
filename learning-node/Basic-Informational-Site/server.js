import http from 'node:http';
import fs from 'fs/promises'
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 8000;

const server = http.createServer( async (req, res) => {
    // res.writeHead(200, {'Content-Type': 'text/html'})
    // res.end('<h1>Hello World!</h1>');

    try {
        let filePath;
        if (req.url === '/') {
            filePath = path.join(__dirname, 'public', 'index.html');
        } else if (req.url === '/about') {
            filePath = path.join(__dirname, 'public', 'about.html');
        } else if (req.url === '/contact-me') {
            filePath = path.join(__dirname, 'public', 'contact-me.html');
        } else {
            filePath = path.join(__dirname, 'public', '404.html');
        }
        const data = await fs.readFile(filePath);

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(data);
    } catch (error) {
        console.log(error);

        res.writeHead(500, {
            'Content-Type': 'text/plain'
        });

        res.end('Internal Server Error');
    }
    

});

server.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
})