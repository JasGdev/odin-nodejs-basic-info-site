const express = require("express");
const path = require("path")
const { error } = require("node:console");
const app = express();


app.get("/", (req,res) => res.status(200).sendFile(path.join(__dirname, '/index.html')))
app.get("/about", (req,res) => res.status(200).sendFile(path.join(__dirname, '/about.html')))
app.get("/contact-me", (req,res) => res.status(200).sendFile(path.join(__dirname, '/contact-me.html')))
app.get("/{*path}", (req,res) => {
	res.status(404).sendFile(path.join(__dirname, '/404.html'))
})

app.listen(8080, (error => {
	if (error) {
		throw error
	}
	console.log('launched')
}))









// import http, { Server } from 'node:http';
// import fs from 'node:fs';

// const server = http.createServer((req, res) => {
// 	switch (req.url) {
// 		case '/':
// 			fs.readFile('index.html', (err, data) => {
// 				res.writeHead(200, { 'Content-Type': 'text/html' });
// 				res.end(data);
// 			});
//             break
//         case '/about':
//             fs.readFile('about.html', (err, data) => {
// 				res.writeHead(200, { 'Content-Type': 'text/html' });
// 				res.end(data);
// 			});
//             break
//         case '/contact-me':
//             fs.readFile('contact-me.html', (err, data) => {
// 				res.writeHead(200, { 'Content-Type': 'text/html' });
// 				res.end(data);
// 			});
//             break
//         default:
//             fs.readFile('404.html', (err, data) => {
// 				res.writeHead(404, { 'Content-Type': 'text/html' });
// 				res.end(data);
// 			});
//             break


// 	}
// });


// server.listen(8080);

