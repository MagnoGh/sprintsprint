import type { VercelRequest, VercelResponse } from '@vercel/node';

// Participantes de eventos
const eventParticipants = new Map<number, Set<string>>();

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { id } = req.query;
  const eventId = Number(id);
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'userId é obrigatório' });
  }

  try {
    switch (req.method) {
      case 'POST':
        // Participar do evento
        if (!eventParticipants.has(eventId)) {
          eventParticipants.set(eventId, new Set());
        }
        eventParticipants.get(eventId)!.add(userId);
        return res.status(200).json({ 
          message: 'Participação confirmada',
          participants: eventParticipants.get(eventId)!.size,
          isJoined: true 
        });

      case 'DELETE':
        // Cancelar participação
        if (eventParticipants.has(eventId)) {
          eventParticipants.get(eventId)!.delete(userId);
        }
        return res.status(200).json({ 
          message: 'Participação cancelada',
          participants: eventParticipants.get(eventId)?.size || 0,
          isJoined: false 
        });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de participação:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
