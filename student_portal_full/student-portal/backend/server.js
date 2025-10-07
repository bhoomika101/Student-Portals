const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let users = [];
let students = [];

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    const exists = users.find(u => u.username === username);
    if (exists) return res.status(400).json({ message: 'User already exists' });
    users.push({ username, password });
    res.json({ message: 'Signup successful' });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ message: 'Login successful' });
});

app.post('/student', (req, res) => {
    students.push(req.body);
    res.json({ message: 'Student data added successfully' });
});

app.get('/students', (req, res) => {
    res.json(students);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT));
