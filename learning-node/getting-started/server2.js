
import { createServer } from 'node:http';

const PORT = process.env.PORT || 3000;

const users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Doe' },
    { id: 3, name: 'Jim Doe' }
];

const server = createServer((req, res) => {

    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/api/users' && req.method === 'GET') {

        res.statusCode = 200;
        res.end(JSON.stringify(users));

    } else if (
        req.url.match(/^\/api\/users\/([0-9]+)$/) &&
        req.method === 'GET'
    ) {

        const id = req.url.split('/')[3];
        const user = users.find(user => user.id === parseInt(id));

        if (user) {
            res.statusCode = 200;
            res.end(JSON.stringify(user));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: 'User not found'
            }));
        }

    } else if (req.url === '/api/users' && req.method === 'POST') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const newUser = JSON.parse(body);

                users.push(newUser);

                res.statusCode = 201;
                res.end(JSON.stringify(newUser));

            } catch (err) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: 'Invalid JSON'
                }));
            }
        });

    } else {

        res.statusCode = 404;
        res.end(JSON.stringify({
            message: 'Route not found'
        }));

    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
