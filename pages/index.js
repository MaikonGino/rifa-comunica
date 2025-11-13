import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Image from 'next/image';

// Importações do Servidor
import { sql } from '@vercel/postgres';
import jwt from 'jsonwebtoken';
import { parse } from 'cookie';

// --- NOSSOS COMPONENTES ---
import LoginModal from '../components/LoginModal';
import RaffleGrid from '../components/RaffleGrid';
import SaleModal from '../components/SaleModal';
import RevertModal from '../components/RevertModal';
import RevertWinnerModal from '../components/RevertWinnerModal';
import WinnerBanner from '../components/WinnerBanner';

// --- PÁGINA PRINCIPAL (HOME DE VENDAS) ---
export default function Home({ isLoggedIn, nomesDaRifa, ganhador }) {
    const router = useRouter();

    // Modais
    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [saleName, setSaleName] = useState(null);
    const [revertName, setRevertName] = useState(null);
    const [revertWinnerName, setRevertWinnerName] = useState(null);

    // Estado para a Busca
    const [termoDeBusca, setTermoDeBusca] = useState('');

    // Funções dos modais
    const handleSaleClick = (nome) => setSaleName(nome);
    const handleRevertClick = (nome) => setRevertName(nome);
    const handleRevertWinnerClick = (nome) => setRevertWinnerName(nome);

    // Função de Logout
    const handleLogout = async () => {
        try {
            await fetch('/api/logout', { method: 'POST' });
            router.reload();
        } catch (err) { console.error('Erro ao fazer logout', err); }
    };

    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Head>
                <title>Rifa da Comunica</title>
                <meta name="description" content="Kit Churrasco - Agência Comunica" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            {/* Todos os modais */}
            {loginModalOpen && <LoginModal setIsModalOpen={setLoginModalOpen} />}
            {saleName && <SaleModal nome={saleName} onClose={() => setSaleName(null)} />}
            {revertName && <RevertModal nome={revertName} onClose={() => setRevertName(null)} />}
            {revertWinnerName && <RevertWinnerModal nome={revertWinnerName} onClose={() => setRevertWinnerName(null)} />}

            <div className="container flex-grow p-4 mx-auto max-w-7xl">
                <main className="p-6 bg-white rounded-lg shadow-md">

                    <WinnerBanner ganhador={ganhador} />

                    {/* --- SEÇÃO DE CONTEÚDO (ARTE E TÍTULO) --- */}
                    {/* Esta seção agora é visível para TODOS */}
                    <section className="max-w-3xl mx-auto text-center">

                        {/* A ARTE (Visível para todos) */}
                        <div className="w-full h-64 mb-8 bg-gray-200 rounded-lg shadow-inner">
              <span className="flex items-center justify-center h-full text-gray-500">
                (Aqui entra a ARTE da rifa)
              </span>
                        </div>

                        {/* TÍTULO (Visível para todos) */}
                        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                            Reunião entre amigos é sempre bom, com churrasco fica melhor ainda!!!
                        </h1>
                        <p className="mt-4 text-lg text-gray-700">
                            Ajude a agência COMUNICA a ampliar o seu projeto, participando da nossa rifa e concorrendo a um Kit Churrasco.
                        </p>

                        {/* --- CARD DE PRÊMIO/REGRAS (SÓ PARA DESLOGADOS) --- */}
                        {!isLoggedIn && (
                            <div className="w-full p-6 mx-auto mt-8 text-left border border-gray-200 rounded-lg shadow-sm">

                                <h2 className="text-3xl font-bold text-center text-gray-900">Prêmio</h2>
                                <ul className="mt-4 space-y-2 list-none">
                                    <li className="flex items-center justify-center text-lg text-gray-700">
                                        <span className="mr-2">🥩</span> 1kg de picanha
                                    </li>
                                    <li className="flex items-center justify-center text-lg text-gray-700">
                                        <span className="mr-2">🍖</span> 1kg de linguiça
                                    </li>
                                    <li className="flex items-center justify-center text-lg text-gray-700">
                                        <span className="mr-2">🍗</span> 1kg de asa
                                    </li>
                                    <li className="flex items-center justify-center text-lg text-gray-700">
                                        <span className="mr-2">🔥</span> 1 Carvão de 2kg
                                    </li>
                                </ul>

                                <hr className="my-6" />

                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900">Regras</h3>
                                    <p className="mt-2 text-gray-700">Escolha seu nome e confirme com um dos membros da agência.</p>
                                    <div className="p-4 mt-4 text-red-800 bg-red-100 border-l-4 border-red-500 rounded-md">
                                        <p className="font-semibold">Importante: <span>
                      sua escolha só será concluída após o pagamento e confirmação de um dos membros.
                    </span></p>
                                    </div>
                                    <div className="mt-6 text-center">
                                        <p className="text-lg text-gray-800">
                                            <strong>Revelação da rifa:</strong> 17/12/25
                                        </p>
                                        <p className="mt-2 text-4xl font-extrabold text-green-600">
                                            Somenteeeeee R$ 10,00
                                        </p>
                                    </div>
                                </div>

                                <hr className="my-6" />

                                <div className="text-center">
                                    <p className="text-sm font-semibold text-gray-600 uppercase">Apoio:</p>
                                    <Image
                                        src="/logo-acougue.jpeg"
                                        alt="Logo Açougue Baiano"
                                        width={150}
                                        height={50}
                                        className="inline-block mt-2"
                                    />
                                </div>
                            </div>
                        )}
                        {/* --- FIM DO CARD CONDICIONAL --- */}
                    </section>

                    {/* Divisor (SÓ PARA DESLOGADOS) */}
                    {!isLoggedIn && (
                        <hr className="my-12" />
                    )}

                    {/* O Painel de Admin (SÓ PARA LOGADOS) */}
                    {isLoggedIn && (
                        <div className="flex flex-col items-center justify-between gap-4 p-4 mt-8 rounded-md md:flex-row bg-amber-50 border border-amber-200">
                            <h2 className="text-xl font-bold text-amber-800">
                                Modo de Venda Ativado
                            </h2>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/dashboard" className="px-4 py-2 font-semibold text-white bg-amber-600 rounded-md shadow-md hover:bg-amber-700">
                                    Ir para Dashboard ➔
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 font-semibold text-white bg-red-600 rounded-md shadow-md hover:bg-red-700"
                                >
                                    Sair
                                </button>
                            </div>
                        </div>
                    )}

                    {/* A Barra de Busca (Visível para todos) */}
                    <div className="mt-8">
                        <label htmlFor="search" className="block text-sm font-medium text-gray-900">
                            Buscar nome na rifa:
                        </label>
                        <input
                            type="text"
                            id="search"
                            value={termoDeBusca}
                            onChange={(e) => setTermoDeBusca(e.target.value)}
                            placeholder="Digite um nome (ex: Maria)"
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"
                        />
                    </div>

                    {/* A Grade (Visível para todos) */}
                    <RaffleGrid
                        nomesDaRifa={nomesDaRifa}
                        isLoggedIn={isLoggedIn}
                        onSaleClick={isLoggedIn ? handleSaleClick : () => {}}
                        onRevertClick={isLoggedIn ? handleRevertClick : () => {}}
                        onRevertWinnerClick={isLoggedIn ? handleRevertWinnerClick : () => {}}
                        termoDeBusca={termoDeBusca}
                    />
                </main>
            </div>

            {/* O Footer (corrigido para mobile) */}
            <footer className="w-full p-4 mt-8 text-center text-white bg-black">
                <div className="container flex flex-col items-center justify-center gap-4 mx-auto md:flex-row md:justify-between">
                    <p className="text-sm">
                        Agência Comunica 2025
                    </p>
                    {!isLoggedIn && (
                        <button
                            className="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-800 rounded-full border border-gray-600 hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
                            onClick={() => setLoginModalOpen(true)}
                        >
                            Gerenciar Rifa
                        </button>
                    )}
                </div>
            </footer>
        </div>
    );
}


// --- getServerSideProps (Completo) ---
export async function getServerSideProps(context) {
    let isLoggedIn = false;
    let nomesDaRifa = [];
    let ganhador = null;

    // 1. Verifica Login
    try {
        const cookies = parse(context.req.headers.cookie || '');
        const token = cookies.auth_token;
        if (token) {
            jwt.verify(token, process.env.JWT_SECRET);
            isLoggedIn = true;
        }
    } catch (error) { isLoggedIn = false; }

    // 2. Busca os Nomes (e o Ganhador)
    try {
        const { rows } = await sql`SELECT * FROM rifa_nomes ORDER BY nome_cartela ASC`;
        nomesDaRifa = rows;
        const possivelGanhador = rows.find(nome => nome.is_ganhador === true);
        if (possivelGanhador) {
            ganhador = possivelGanhador;
        }
    } catch (error) { console.error("Erro ao buscar nomes do banco:", error); }

    // 3. Retorna todos os dados
    return {
        props: {
            isLoggedIn: isLoggedIn,
            nomesDaRifa: nomesDaRifa,
            ganhador: ganhador,
        },
    };
}