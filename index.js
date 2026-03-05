import http, { Server } from 'node:http';
import fs from 'node:fs';

const server = http.createServer((req, res) => {
	switch (req.url) {
		case '/':
			fs.readFile('index.html', (err, data) => {
				res.writeHead(200, { 'Content-Type': 'text/html' });
				res.end(data);
			});
            break
        case '/about':
            fs.readFile('about.html', (err, data) => {
				res.writeHead(200, { 'Content-Type': 'text/html' });
				res.end(data);
			});
            break
        case '/contact-me':
            fs.readFile('contact-me.html', (err, data) => {
				res.writeHead(200, { 'Content-Type': 'text/html' });
				res.end(data);
			});
            break
        default:
            fs.readFile('404.html', (err, data) => {
				res.writeHead(404, { 'Content-Type': 'text/html' });
				res.end(data);
			});
            break


	}
});


server.listen(8080);

