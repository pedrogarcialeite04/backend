require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const rsvpRoutes = require('./routes/rsvpRoutes');

// 1. Conectar ao Banco
connectDB();

const app = express();

// 2. Middlewares de Segurança e JSON
// Permite que seu frontend (127.0.0.1 ou localhost) acesse a API
app.use(cors({ origin: '*' })); 
app.use(express.json());

// 3. Log de Requisições (Para Debug)
app.use((req, res, next) => {
    console.log(`📡 [REQUEST] ${req.method} ${req.url}`);
    next();
});

// 4. Definição das Rotas
// Isso significa que todas as rotas em rsvpRoutes começarão com /api/rsvp
app.use('/api/rsvp', rsvpRoutes);

// 5. Rota de Teste da Raiz
app.get('/', (req, res) => {
    res.status(200).send('✅ API do Casamento está Online e Funcionando!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
});