import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await mongoose.connect(process.env.URI, { autoIndex: true });
        console.log('Conectado ao MongoDB com sucesso.');

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Erro ao conectar ao MongoDB:', err);
        process.exit(1);
    }
}

function checkToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Acesso negado.' });
    }

    try {
        const secret = process.env.SECRET

        const decoded =jwt.verify(token, secret);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(400).json({ message: 'Token inválido.' });
    }
}

app.post('/registrar', async (req, res) => {
    const { username, displayName, email, password } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
        return res.status(400).json({ message: 'Esse usuário ou email já existe.' });
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({ username, displayName, email, password: hashedPassword });
    return res.status(200).json({ message: 'Usuário registrado com sucesso.' });
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
        return res.status(400).json({ message: 'Usuário não encontrado.' });
    }

    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
        return res.status(400).json({ message: 'Senha incorreta.' });
    }

    try {
        const secret = process.env.SECRET
        const token = jwt.sign({
            id: user._id,
            username: user.username,
            displayName: user.displayName,
            email: user.email
        }, secret, { expiresIn: '1h' });

        return res.status(200).json({ message: 'Login realizado com sucesso.', token, user: { id: user._id, username: user.username, displayName: user.displayName, email: user.email } });
    } catch (err) {
        return res.status(500).json({ message: 'Ocorreu um erro, tente novamente mais tarde.' });
        console.error('Erro ao gerar token:', err);
    }

});

app.get('/home', checkToken, async (req, res) => {
    const users = await User.find();
    return res.json(users.find(user => user.username));
});

app.get('/me', checkToken, async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    
    return res.json(user);
});

app.delete('/delete-account', checkToken, async (req, res) => {
    await User.findByIdAndDelete(req.user.id);
    return res.status(200).json({ message: 'Conta excluída com sucesso.' });
});

startServer();