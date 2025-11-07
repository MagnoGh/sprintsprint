import type { VercelRequest, VercelResponse } from '@vercel/node';

// Simulação de membros (userId -> Set de communityIds)
const memberships = new Map<string, Set<number>>();

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;
  const communityId = Number(id);
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'userId é obrigatório' });
  }

  try {
    switch (req.method) {
      case 'POST':
        // Entrar na comunidade
        if (!memberships.has(userId)) {
          memberships.set(userId, new Set());
        }
        memberships.get(userId)!.add(communityId);
        return res.status(200).json({ 
          message: 'Entrou na comunidade com sucesso',
          isJoined: true 
        });

      case 'DELETE':
        // Sair da comunidade
        if (memberships.has(userId)) {
          memberships.get(userId)!.delete(communityId);
        }
        return res.status(200).json({ 
          message: 'Saiu da comunidade com sucesso',
          isJoined: false 
        });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de membros:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
