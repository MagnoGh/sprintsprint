import type { VercelRequest, VercelResponse } from '@vercel/node';

// Simulação de dados (em produção, usar banco de dados)
let posts = [
  {
    id: 1,
    user: "Marta Silva",
    avatar: "⚽",
    time: "2h",
    type: "player",
    verified: true,
    content: "Que jogo incrível hoje! 🔥 Muito orgulho dessa vitória!",
    likes: 145,
    comments: 32,
    shares: 12
  },
  {
    id: 2,
    user: "Corinthians Feminino",
    avatar: "🏆",
    time: "4h",
    type: "organization",
    verified: true,
    content: "Confirmado! Jogo contra Palmeiras será no sábado às 16h. Estádio lotado! 🖤🤍",
    likes: 203,
    comments: 48,
    shares: 34
  }
];

export default function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    switch (req.method) {
      case 'GET':
        // Listar todos os posts
        return res.status(200).json(posts);

      case 'POST':
        // Criar novo post
        const newPost = {
          id: posts.length + 1,
          ...req.body,
          time: 'agora',
          likes: 0,
          comments: 0,
          shares: 0
        };
        posts.unshift(newPost);
        return res.status(201).json(newPost);

      case 'PUT':
        // Atualizar post
        const { id: updateId } = req.query;
        const postIndex = posts.findIndex(p => p.id === Number(updateId));
        if (postIndex === -1) {
          return res.status(404).json({ error: 'Post não encontrado' });
        }
        posts[postIndex] = { ...posts[postIndex], ...req.body };
        return res.status(200).json(posts[postIndex]);

      case 'DELETE':
        // Deletar post
        const { id: deleteId } = req.query;
        posts = posts.filter(p => p.id !== Number(deleteId));
        return res.status(200).json({ message: 'Post deletado com sucesso' });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de posts:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
