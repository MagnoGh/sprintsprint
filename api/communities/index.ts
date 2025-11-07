import type { VercelRequest, VercelResponse } from '@vercel/node';

// Simulação de comunidades
let communities = [
  {
    id: 1,
    name: "Futebol Feminino SP",
    description: "Comunidade para discutir e acompanhar o futebol feminino paulista",
    members: 2345,
    avatar: "⚽",
    category: "Regional",
    isJoined: false,
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    name: "Torcida Corinthians Feminino",
    description: "Espaço oficial da torcida do Corinthians Feminino",
    members: 8932,
    avatar: "🖤",
    category: "Times",
    isJoined: true,
    createdAt: "2023-08-20"
  },
  {
    id: 3,
    name: "Igualdade no Futebol",
    description: "Discussões sobre igualdade de gênero no esporte",
    members: 5621,
    avatar: "⚖️",
    category: "Causas",
    isJoined: false,
    createdAt: "2024-03-10"
  }
];

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    switch (req.method) {
      case 'GET':
        const { category } = req.query;
        let filteredCommunities = communities;
        
        if (category) {
          filteredCommunities = communities.filter(c => c.category === category);
        }
        
        return res.status(200).json(filteredCommunities);

      case 'POST':
        // Criar nova comunidade
        const newCommunity = {
          id: communities.length + 1,
          ...req.body,
          members: 0,
          isJoined: false,
          createdAt: new Date().toISOString().split('T')[0]
        };
        communities.push(newCommunity);
        return res.status(201).json(newCommunity);

      case 'PUT':
        // Atualizar comunidade
        const { id: updateId } = req.query;
        const communityIndex = communities.findIndex(c => c.id === Number(updateId));
        if (communityIndex === -1) {
          return res.status(404).json({ error: 'Comunidade não encontrada' });
        }
        communities[communityIndex] = { ...communities[communityIndex], ...req.body };
        return res.status(200).json(communities[communityIndex]);

      case 'DELETE':
        const { id: deleteId } = req.query;
        communities = communities.filter(c => c.id !== Number(deleteId));
        return res.status(200).json({ message: 'Comunidade deletada com sucesso' });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de comunidades:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
