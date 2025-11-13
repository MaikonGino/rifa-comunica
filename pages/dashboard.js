import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useState } from 'react';

// Importações do Servidor
import { sql } from '@vercel/postgres';
import jwt from 'jsonwebtoken';
import { parse } from 'cookie';

// --- NOSSOS COMPONENTES ---
import AdminDashboard from '../components/AdminDashboard';
import WinnerModal from '../components/WinnerModal';

// --- PÁGINA DO DASHBOARD ---
export default function DashboardPage({ isLoggedIn, nomesDaRifa }) {
    const router = useRouter();
    const [winnerModalOpen, setWinnerModalOpen] = useState(false);

    // Se não estiver logado, não renderiza nada (o redirect já tratou)
    if (!isLoggedIn) {
        return null;
    }

    // Função de Logout
    const handleLogout = async () => {
        try {
            await fetch('/api/logout', { method: 'POST' });
            router.push('/'); // Ao sair, manda para a Home
            router.reload();
        } catch (err) { console.error('Erro ao fazer logout', err); }
    };

    return (
        <div className="min-h-screen font-sans bg-gray-50">
            <Head>
                <title>Dashboard | Rifa Comunica</title>
            </Head>

            {/* Modal de Anunciar Ganhador */}
            {winnerModalOpen && (
                <WinnerModal
                    nomesDaRifa={nomesDaRifa}
                    onClose={() => setWinnerModalOpen(false)}
                />
            )}

            <div className="container p-4 mx-auto max-w-7xl">

                {/* --- CABEÇALHO ATUALIZADO (ÂMBAR) --- */}
                <div className="flex items-center justify-between p-4 mb-6 bg-white rounded-lg shadow">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Dashboard de Relatórios
                    </h1>
                    <Link href="/" className="px-4 py-2 font-semibold text-white bg-amber-600 rounded-md hover:bg-amber-700">
                        &larr; Voltar para Vendas
                    </Link>
                </div>

                {/* O Dashboard de Admin */}
                <main className="p-6 bg-white rounded-lg shadow-md">
                    <AdminDashboard
                        nomesDaRifa={nomesDaRifa}
                        handleLogout={handleLogout}
                        onAnnounceWinnerClick={() => setWinnerModalOpen(true)}
                    />
                </main>
            </div>
        </div>
    );
}


// --- getServerSideProps (Completo e com Proteção) ---
export async function getServerSideProps(context) {
    let isLoggedIn = false;

    // 1. Verifica Login
    try {
        const cookies = parse(context.req.headers.cookie || '');
        const token = cookies.auth_token;
        if (token) {
            jwt.verify(token, process.env.JWT_SECRET);
            isLoggedIn = true;
        }
    } catch (error) { isLoggedIn = false; }

    // 2. LÓGICA DE PROTEÇÃO
    if (!isLoggedIn) {
        // Se não estiver logado, manda de volta para a Home.
        return {
            redirect: {
                destination: '/',
                permanent: false,
            },
        };
    }

    // 3. Se ESTÁ logado, busca os nomes e renderiza a página
    let nomesDaRifa = [];
    try {
        const { rows } = await sql`SELECT * FROM rifa_nomes ORDER BY nome_cartela ASC`;
        nomesDaRifa = rows;
    } catch (error) { console.error("Erro ao buscar nomes do banco:", error); }

    return {
        props: {
            isLoggedIn: true, // Sabemos que está logado se chegou aqui
            nomesDaRifa: nomesDaRifa,
        },
    };
}