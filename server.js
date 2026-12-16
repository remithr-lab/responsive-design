
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/register', (req, res) => {
    const { name, email, course } = req.body;

    res.send(`
        <h1>Registration Successful!</h1>
        <p>Welcome, ${name}!</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
        <a href="/">Go Back</a>
    `);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
