import { serialize } from 'cookie';

export default async function handler(req, res) {
    // 1. Pega o cookie 'auth_token'
    const tokenCookie = req.cookies.auth_token;

    // 2. Se não tem cookie, não precisa fazer nada
    if (!tokenCookie) {
        return res.status(200).json({ message: 'Não estava logado' });
    }

    // 3. A MÁGICA: "Destrói" o cookie
    // Criamos um novo cookie com o mesmo nome,
    // mas com maxAge: -1 (que diz ao navegador: "apague isso agora")
    const cookie = serialize('auth_token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        maxAge: -1, // Expira o cookie
        path: '/',
    });

    // 4. Envia o cookie "destruído" para o navegador
    res.setHeader('Set-Cookie', cookie);
    return res.status(200).json({ message: 'Logout bem-sucedido' });
}