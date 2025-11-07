import type { VercelRequest, VercelResponse } from '@vercel/node';

// Eventos e desafios
let events = [
  {
    id: 1,
    name: "Campeonato Feminino SP",
    description: "Torneio regional de futebol feminino",
    type: "tournament",
    date: "2024-09-20",
    location: "Pacaembu, SP",
    participants: 145,
    maxParticipants: 200,
    status: "upcoming",
    organizer: "CBF",
    prize: "R$ 50.000",
    isJoined: false
  },
  {
    id: 2,
    name: "Desafio 100 Dribles",
    description: "Complete 100 dribles em uma semana",
    type: "challenge",
    date: "2024-09-15",
    location: "Online",
    participants: 892,
    maxParticipants: null,
    status: "active",
    organizer: "MainStreet",
    prize: "Badge exclusivo",
    isJoined: true
  },
  {
    id: 3,
    name: "Workshop: Igualdade no Esporte",
    description: "Discussão sobre equidade de gênero no futebol",
    type: "workshop",
    date: "2024-09-25",
    location: "São Paulo, SP",
    participants: 67,
    maxParticipants: 100,
    status: "upcoming",
    organizer: "ONU Mulheres",
    prize: null,
    isJoined: false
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
        const { type, status } = req.query;
        let filteredEvents = events;
        
        if (type) {
          filteredEvents = filteredEvents.filter(e => e.type === type);
        }
        
        if (status) {
          filteredEvents = filteredEvents.filter(e => e.status === status);
        }
        
        return res.status(200).json(filteredEvents);

      case 'POST':
        // Criar novo evento
        const newEvent = {
          id: events.length + 1,
          ...req.body,
          participants: 0,
          status: 'upcoming',
          isJoined: false
        };
        events.push(newEvent);
        return res.status(201).json(newEvent);

      case 'PUT':
        // Atualizar evento
        const { id: updateId } = req.query;
        const eventIndex = events.findIndex(e => e.id === Number(updateId));
        if (eventIndex === -1) {
          return res.status(404).json({ error: 'Evento não encontrado' });
        }
        events[eventIndex] = { ...events[eventIndex], ...req.body };
        return res.status(200).json(events[eventIndex]);

      case 'DELETE':
        const { id: deleteId } = req.query;
        events = events.filter(e => e.id !== Number(deleteId));
        return res.status(200).json({ message: 'Evento deletado com sucesso' });

      default:
        return res.status(405).json({ error: 'Método não permitido' });
    }
  } catch (error) {
    console.error('Erro na API de eventos:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
