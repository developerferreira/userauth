import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3000;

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

app.post('/registrar', async (req, res) => {
    const { username, displayName, email, password } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
        return res.status(400).json({ message: 'Esse usuário ou email já existe.' });
    }

    await User.create({ username, displayName, email, password });
    return res.status(200).json({ message: 'Usuário registrado com sucesso.' });
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password }).select('-password');
    if (!user) {
        return res.status(400).json({ message: 'Email ou senha incorretos.' });
    }

    return res.status(200).json({ message: 'Login realizado com sucesso.', user });
});

app.get('/home', async (req, res) => {
    const users = await User.find();
    return res.json(users.find(user => user.username));
});

app.get('/delete-account/:id', async (req, res) => {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Conta excluída com sucesso.' });
});

startServer();