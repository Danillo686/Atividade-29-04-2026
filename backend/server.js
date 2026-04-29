const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Corrigido para 'filmes' e IDs únicos
let filmes = [
    { id: 1, titulo: "Vingadores", diretor: "Marcio", ano: 2012, nota: 8, genero: "Ação" },
    { id: 2, titulo: "Kung Fu Panda", diretor: "Jubileu", ano: 2002, nota: 10, genero: "Ação" },
    { id: 3, titulo: "Overflow", diretor: "Josh", ano: 2010, nota: 7, genero: "Romance" },
    { id: 4, titulo: "Jurassic World", diretor: "Eu", ano: 2009, nota: 6, genero: "Dinossauro" },
];

/* ROTAS */

// Listar todos
app.get('/filmes', (req, res) => {
    setTimeout(() => {
        res.json(filmes);
    }, 800);
});

// Buscar por ID
app.get('/filmes/:id', (req, res) => {
    const id = Number(req.params.id);
    const filme = filmes.find((f) => f.id === id);
    if (!filme) {
        return res.status(404).json({ erro: "Filme não encontrado!" });
    }
    res.json(filme);
});

// Criar novo
app.post("/filmes", (req, res) => {
    const { titulo, diretor, ano, nota, genero } = req.body;
    if (!titulo || !diretor) {
        return res.status(400).json({ erro: "Titulo e diretor são obrigatórios" });
    }
    const novo = {
        id: filmes.length > 0 ? filmes[filmes.length - 1].id + 1 : 1, // Gera ID sequencial
        titulo,
        diretor,
        ano: Number(ano) || null,
        nota: Number(nota) || null,
        genero: genero || "Sem genero"
    };
    filmes.push(novo);
    res.status(201).json(novo);
});

// Atualizar (Corrigido o caminho e as atribuições)
app.put("/filmes/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = filmes.findIndex((f) => f.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: "Filme não encontrado!" });
    }

    const { titulo, diretor, ano, nota, genero } = req.body;

    if (titulo) filmes[index].titulo = titulo;
    if (diretor) filmes[index].diretor = diretor;
    if (ano) filmes[index].ano = Number(ano);
    if (nota) filmes[index].nota = Number(nota);
    if (genero) filmes[index].genero = genero;

    res.json(filmes[index]);
});

// Deletar (Corrigido findIndex)
app.delete('/filmes/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = filmes.findIndex((f) => f.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: "Filme não encontrado!" });
    }

    const removido = filmes.splice(index, 1)[0];
    res.json({ mensagem: "Filme removido", filme: removido });
});

app.listen(PORT, () => {
    console.log(`\n Servidor rodando em http://localhost:${PORT}`);
    console.log(`Endpoints disponiveis: GET /filmes, POST /filmes, PUT /filmes/:id, DELETE /filmes/:id`);
});