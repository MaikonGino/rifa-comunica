import jwt from 'jsonwebtoken';
import { serialize } from 'cookie';

// Pegamos SÓ A SENHA e o SEGREDO do .env.local
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;

// Tempo de validade do login (3 dias)
const TOKEN_MAX_AGE = 60 * 60 * 24 * 3;

export default async function handler(req, res) {
    // 1. Só aceitamos requisições do tipo POST
    if (req.method !== 'POST') {
        res.setHeader('Allow', ['POST']);
        return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
    }

    try {
        // 2. Pegamos SÓ A SENHA do corpo da requisição
        const { password } = req.body;

        // 3. Verificamos se a senha bate com o .env.local
        const senhaValida = password === ADMIN_PASSWORD;

        if (!senhaValida) {
            // Se a senha estiver errada, damos uma resposta genérica
            return res.status(401).json({ message: 'Senha inválida' });
        }

        // 4. Se deu tudo certo, criamos o Token (JWT)
        // O token é uma "credencial" segura que prova que o usuário está logado.
        const token = jwt.sign(
            { loggedIn: true }, // O conteúdo do token (só diz que ele está logado)
            JWT_SECRET,
            { expiresIn: TOKEN_MAX_AGE }
        );

        // 5. Criamos o cookie seguro
        const cookie = serialize('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development',
            maxAge: TOKEN_MAX_AGE,
            path: '/',
        });

        // 6. Enviamos o cookie para o navegador do admin
        res.setHeader('Set-Cookie', cookie);

        // 7. Enviamos a resposta de sucesso
        return res.status(200).json({ message: 'Login bem-sucedido!' });

    } catch (error) {
        console.error('Erro na API de login:', error);
        return res.status(500).json({ message: 'Erro interno do servidor' });
    }
}