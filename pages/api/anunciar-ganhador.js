import { sql } from '@vercel/postgres';
import jwt from 'jsonwebtoken';
import { parse } from 'cookie';

export default async function handler(req, res) {
    // 1. Apenas POST
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    // 2. VERIFICAÇÃO DE SEGURANÇA (Admin logado?)
    try {
        const cookies = parse(req.headers.cookie || '');
        const token = cookies.auth_token;
        if (!token) {
            return res.status(401).json({ message: 'Não autorizado' });
        }
        jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido' });
    }

    // 3. Admin está logado. Vamos marcar o ganhador.
    try {
        const { name_id } = req.body; // ID do nome ganhador

        if (!name_id) {
            return res.status(400).json({ message: 'ID do nome é obrigatório' });
        }

        // 4. Atualiza o banco, marcando o ganhador
        await sql`
      UPDATE rifa_nomes
      SET is_ganhador = true
      WHERE id = ${name_id}
    `;

        return res.status(200).json({ message: 'Ganhador anunciado com sucesso!' });

    } catch (error) {
        console.error('Erro ao anunciar ganhador:', error);
        return res.status(500).json({ message: 'Erro interno do servidor' });
    }
}