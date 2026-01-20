import express from 'express';
//create express app
const app = express();

//define the port
const PORT = 3000;
//define the root path
app.get('/', (req, res) => {
    res.send('Hola, Mundo!')
});

//start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});