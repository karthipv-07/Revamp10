const express = require('express');
const dotenv = require('dotenv');

const env_value = process.argv[2] || 'development';
dotenv.config({ path: `.env.${env_value}` });

const app = express();

const PORT = process.env.PORT;
const APP = process.env.APP;

function log(message) {
	const time = new Date().toISOString();
	console.log(`[${time}] [${env_value}] ${message}`);
}

app.get('/', (req,res) => {
	res.send('Hello Express from ' + APP);
	log("Application called");
});

app.get('/health', (req,res) => {
	res.status(200).json({ status: "UP" });
	log("Health check called");
});

app.listen(PORT, () => {
	log("Server is running on port " + PORT);
});
