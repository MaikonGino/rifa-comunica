import { sql } from '@vercel/postgres';
import jwt from 'jsonwebtoken';
import { parse } from 'cookie';

export default async function handler(req, res) {
    // 1. Apenas aceitamos método POST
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

        // Se o token for inválido, o jwt.verify vai disparar um erro
        jwt.verify(token, process.env.JWT_SECRET);

    } catch (error) {
        return res.status(401).json({ message: 'Não autorizado: Token inválido' });
    }

    // 3. Se chegamos aqui, o admin está logado. Vamos processar a venda.
    try {
        const {
            name_id, // O ID do nome da rifa (ex: 5)
            cliente_nome,
            cliente_telefone,
            vendedor,
            pagamento
        } = req.body;

        // 4. Validação dos dados (crucial)
        if (!name_id || !cliente_nome || !cliente_telefone || !vendedor || !pagamento) {
            return res.status(400).json({ message: 'Todos os campos são obrigatórios' });
        }

        // 5. Atualiza o banco de dados
        await sql`
      UPDATE rifa_nomes
      SET 
        status = 'vendido',
        cliente_nome = ${cliente_nome},
        cliente_telefone = ${cliente_telefone},
        vendedor = ${vendedor},
        pagamento = ${pagamento}
      WHERE 
        id = ${name_id} 
        AND status = 'disponivel' -- Segurança extra: só vende se estiver disponível
    `;

        return res.status(200).json({ message: 'Venda registrada com sucesso!' });

    } catch (error) {
        console.error('Erro ao registrar venda:', error);
        return res.status(500).json({ message: 'Erro interno do servidor ao vender' });
    }
}