import type { VercelRequest, VercelResponse } from '@vercel/node';

// Simulação de dados (em produção, usar banco de dados)
const likes = new Map<number, Set<string>>();

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;
  const postId = Number(id);
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'userId é obrigatório' });
  }

  try {
    switch (req.method) {
      case 'POST':
        // Adicionar like
        if (!likes.has(postId)) {
          likes.set(postId, new Set());
        }
        likes.get(postId)!.add(userId);
        return res.status(200).json({ 
          likes: likes.get(postId)!.size,
          liked: true 
        });

      case 'DELETE':
        // Remover like
        if (likes.has(postId)) {
          likes.get(postId)!.delete(userId);
        }
        return res.status(200).json({ 
          likes: likes.get(postId)?.size || 0,
          liked: false 
        });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de likes:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
