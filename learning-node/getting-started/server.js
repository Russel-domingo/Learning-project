
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
    try {
        if (req.method !== 'GET') {
            res.writeHead(405, {
                'Content-Type': 'text/plain'
            });
            return res.end('Method Not Allowed');
        }

        let filePath;

        if (req.url === '/') {
            filePath = path.join(__dirname, 'public', 'index.html');
        } else if (req.url === '/about') {
            filePath = path.join(__dirname, 'public', 'about.html');
        } else {
            res.writeHead(404, {
                'Content-Type': 'text/plain'
            });
            return res.end('Page Not Found');
        }

        const data = await fs.readFile(filePath);

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(data);

    } catch (err) {
        console.error(err);

        res.writeHead(500, {
            'Content-Type': 'text/plain'
        });

        res.end('Internal Server Error');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
