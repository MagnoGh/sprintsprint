import type { VercelRequest, VercelResponse } from '@vercel/node';

// Sistema de reconhecimento e conquistas
const badges = [
  {
    id: 1,
    name: "Primeira Postagem",
    description: "Fez sua primeira postagem na plataforma",
    icon: "📝",
    category: "Engajamento",
    rarity: "comum"
  },
  {
    id: 2,
    name: "Influenciadora",
    description: "Alcançou 1000 curtidas em um único post",
    icon: "⭐",
    category: "Popularidade",
    rarity: "raro"
  },
  {
    id: 3,
    name: "Embaixadora do Futebol",
    description: "Participou de 10 comunidades diferentes",
    icon: "🏆",
    category: "Comunidade",
    rarity: "épico"
  },
  {
    id: 4,
    name: "Torcedora Fiel",
    description: "Seguindo a plataforma por mais de 6 meses",
    icon: "💜",
    category: "Lealdade",
    rarity: "raro"
  },
  {
    id: 5,
    name: "Atleta Verificada",
    description: "Perfil verificado como jogadora profissional",
    icon: "✓",
    category: "Credibilidade",
    rarity: "lendário"
  }
];

// Conquistas dos usuários
const userBadges = new Map<string, Set<number>>();

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    switch (req.method) {
      case 'GET':
        const { userId } = req.query;
        
        if (userId) {
          // Retornar badges do usuário
          const userBadgeIds = userBadges.get(userId as string) || new Set();
          const userBadgeList = badges.filter(b => userBadgeIds.has(b.id));
          return res.status(200).json(userBadgeList);
        }
        
        // Retornar todos os badges disponíveis
        return res.status(200).json(badges);

      case 'POST':
        // Conceder badge a usuário
        const { userId: grantUserId, badgeId } = req.body;
        
        if (!grantUserId || !badgeId) {
          return res.status(400).json({ error: 'userId e badgeId são obrigatórios' });
        }

        if (!userBadges.has(grantUserId)) {
          userBadges.set(grantUserId, new Set());
        }
        
        userBadges.get(grantUserId)!.add(badgeId);
        const badge = badges.find(b => b.id === badgeId);
        
        return res.status(200).json({ 
          message: 'Badge concedido com sucesso',
          badge 
        });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de badges:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
