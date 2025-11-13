import { sql } from '@vercel/postgres';
import jwt from 'jsonwebtoken';
import { parse } from 'cookie';

export default async function handler(req, res) {
    // 1. Apenas aceitamos método POST (para segurança)
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    // 2. VERIFICAÇÃO DE SEGURANÇA: O admin está logado?
    try {
        const cookies = parse(req.headers.cookie || '');
        const token = cookies.auth_token;
        if (!token) {
            return res.status(401).json({ message: 'Não autorizado: Sem token' });
        }
        jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({ message: 'Não autorizado: Token inválido' });
    }

    // 3. Admin está logado. Vamos processar a reversão.
    try {
        const { name_id } = req.body; // Só precisamos do ID do nome

        if (!name_id) {
            return res.status(400).json({ message: 'ID do nome é obrigatório' });
        }

        // 4. Atualiza o banco de dados, limpando os campos
        await sql`
      UPDATE rifa_nomes
      SET 
        status = 'disponivel',
        cliente_nome = NULL,
        cliente_telefone = NULL,
        vendedor = NULL,
        pagamento = NULL
      WHERE 
        id = ${name_id}
    `;

        return res.status(200).json({ message: 'Venda revertida com sucesso!' });

    } catch (error) {
        console.error('Erro ao reverter venda:', error);
        return res.status(500).json({ message: 'Erro interno do servidor ao reverter' });
    }
}