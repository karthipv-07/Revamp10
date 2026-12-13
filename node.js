const http = require('http');

const server = http.createServer((req, res) => {
	res.write("Hello from basic node app");
	res.end();
});

server.listen(3000);
