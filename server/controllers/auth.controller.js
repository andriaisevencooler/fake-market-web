const path = require('path');
const {ReadFile, WriteFile} = require('../utils/utils.js');

const FILE_PATH = path.join(__dirname, '../databases/users.json');

const register = (req, res) => {
    const {username, email, password} = req.body;

    if (!username || !password) {
        return res.status(400).json({message: 'Username and password are required'});
    }

    const users = ReadFile(FILE_PATH);
    const existing = users.find(u => u.username === username || u.email === email);

    if (existing) {
        return res.status(400).json({message: 'Username or email already exists'});
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password
    }

    users.push(newUser);
    WriteFile(FILE_PATH, users);
    return res.status(201).json({message: 'User registered successfully'});
}

const login = (req, res) => {
    const {email, password} = req.body;
    if (!email || !password) {
        return res.status(400).json({message: 'Email and password are required'});
    }

    const users = ReadFile(FILE_PATH);
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({message: 'Invalid email or password'});
    }

    return res.status(200).json({message: 'Login successful', user: {...user, password: undefined}});
}

module.exports = { register, login };