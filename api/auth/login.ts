import type { VercelRequest, VercelResponse } from '@vercel/node';

// Usuários mock (em produção usar banco de dados com senhas hash)
const users = [
  {
    id: 1,
    email: "admin@mainstreet.com",
    password: "admin123", // Em produção: usar bcrypt
    name: "Admin MainStreet",
    role: "admin",
    verified: true
  },
  {
    id: 2,
    email: "user@example.com",
    password: "user123",
    name: "Usuária Teste",
    role: "user",
    verified: false
  }
];

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios' });
    }

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Em produção: gerar JWT token
    const token = `mock-token-${user.id}-${Date.now()}`;

    return res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        verified: user.verified
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
