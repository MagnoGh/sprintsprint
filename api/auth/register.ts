import type { VercelRequest, VercelResponse } from '@vercel/node';

// Em produção: usar banco de dados
const users: any[] = [];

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
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, senha e nome são obrigatórios' });
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Email inválido' });
    }

    // Verificar se email já existe
    if (users.some(u => u.email === email)) {
      return res.status(409).json({ error: 'Email já cadastrado' });
    }

    // Criar novo usuário
    const newUser = {
      id: users.length + 1,
      email,
      password, // Em produção: usar bcrypt para hash
      name,
      role: 'user',
      verified: false,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Em produção: gerar JWT token
    const token = `mock-token-${newUser.id}-${Date.now()}`;

    return res.status(201).json({
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        verified: newUser.verified
      }
    });
  } catch (error) {
    console.error('Erro no registro:', error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
