// 5. Basic Express App
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;

// Middleware to parse JSON
app.use(express.json());

// GET / -> Return "Hello from Express!"
app.get('/', (req, res) => {
    res.send('Hello from Express!');
});

// GET /users -> Return user data from users.json file
app.get('/users', (req, res) => {
    fs.readFile(path.join(__dirname, 'users.json'), 'utf-8', (err, data) => {
        if (err) {
            res.status(500).json({ error: 'Error reading users file' });
        } else {
            try {
                const users = JSON.parse(data);
                res.json(users);
            } catch (parseErr) {
                res.status(500).json({ error: 'Error parsing users data' });
            }
        }
    });
});

// POST /users -> Accept new user data and append it to the file
app.post('/users', (req, res) => {
    const newUser = req.body;

    // Read existing users
    fs.readFile(path.join(__dirname, 'users.json'), 'utf-8', (err, data) => {
        if (err) {
            res.status(500).json({ error: 'Error reading users file' });
            return;
        }

        try {
            const users = JSON.parse(data);

            // Add ID to new user
            newUser.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

            // Add new user to array
            users.push(newUser);

            // Write back to file
            fs.writeFile(path.join(__dirname, 'users.json'), JSON.stringify(users, null, 2), (writeErr) => {
                if (writeErr) {
                    res.status(500).json({ error: 'Error writing to users file' });
                } else {
                    res.status(201).json({ message: 'User created successfully', user: newUser });
                }
            });
        } catch (parseErr) {
            res.status(500).json({ error: 'Error parsing users data' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('GET / - Hello message');
    console.log('GET /users - Get all users');
    console.log('POST /users - Add new user');
});
