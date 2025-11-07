import type { VercelRequest, VercelResponse } from '@vercel/node';

// Simulação de stories (expiram em 24h)
let stories = [
  {
    id: 1,
    userId: 1,
    userName: "Marta Silva",
    userAvatar: "⚽",
    verified: true,
    mediaUrl: "https://placeholder.com/story1.jpg",
    mediaType: "image",
    timestamp: new Date().toISOString(),
    views: 234,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  }
];

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Filtrar stories expirados
    stories = stories.filter(s => new Date(s.expiresAt) > new Date());

    switch (req.method) {
      case 'GET':
        // Agrupar stories por usuário
        const groupedStories = stories.reduce((acc, story) => {
          if (!acc[story.userId]) {
            acc[story.userId] = {
              userId: story.userId,
              userName: story.userName,
              userAvatar: story.userAvatar,
              verified: story.verified,
              stories: []
            };
          }
          acc[story.userId].stories.push(story);
          return acc;
        }, {} as any);

        return res.status(200).json(Object.values(groupedStories));

      case 'POST':
        // Criar novo story
        const newStory = {
          id: stories.length + 1,
          ...req.body,
          timestamp: new Date().toISOString(),
          views: 0,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        };
        stories.push(newStory);
        return res.status(201).json(newStory);

      case 'DELETE':
        const { id } = req.query;
        stories = stories.filter(s => s.id !== Number(id));
        return res.status(200).json({ message: 'Story deletado com sucesso' });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de stories:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
