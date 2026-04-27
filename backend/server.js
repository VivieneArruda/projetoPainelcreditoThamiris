const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let solicitacoes = [
  {
    id: 1,
    cliente: 'Backend Real',
    documento: '000.000.000-00',
    valor: 9000,
    status: 'pendente',
    dataSolicitacao: '2026-04-01T10:00:00'
  }
];

app.get('/solicitacoes', (req, res) => {
  res.json(solicitacoes);
});

app.post('/solicitacoes', (req, res) => {
  const nova = { id: Date.now(), ...req.body };
  solicitacoes.push(nova);
  res.status(201).json(nova);
});

app.put('/solicitacoes/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = solicitacoes.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Não encontrada' });
  }

  solicitacoes[index] = req.body;

  res.json(solicitacoes[index]);
});

app.listen(3001, () => {
  console.log('API rodando em http://localhost:3001');
});