import Head from 'next/head';
import { useState, useEffect } from 'react';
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

    // Efeito de Scroll
    useEffect(() => {
        if (isLoggedIn) {
            const adminPanel = document.getElementById('admin-panel');
            if (adminPanel) {
                adminPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [isLoggedIn]);

    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Head>
                <title>Rifa da Comunica</title>
                <meta name="description" content="Kit Churrasco - Agência Comunica" />
                <link rel="icon" href="/logocomunica.png" />
                <meta property="og:title" content="Rifa Kit Churrasco | Agência Comunica" />
                <meta property="og:description" content="Ajude a agência COMUNICA e concorra a um Kit Churrasco!" />
                <meta property="og:image" content="comunicapremios.vercel.app/logocomunica.png" />
                <meta property="og:url" content="comunicapremios.vercel.app" />
                <meta property="og:type" content="website" />
            </Head>

            {/* Todos os modais */}
            {loginModalOpen && <LoginModal setIsModalOpen={setLoginModalOpen} />}
            {saleName && <SaleModal nome={saleName} onClose={() => setSaleName(null)} />}
            {revertName && <RevertModal nome={revertName} onClose={() => setRevertName(null)} />}
            {revertWinnerName && <RevertWinnerModal nome={revertWinnerName} onClose={() => setRevertWinnerName(null)} />}

            <div className="container flex-grow p-4 mx-auto max-w-7xl">
                <main className="p-6 bg-white rounded-lg shadow-md">

                    <WinnerBanner ganhador={ganhador} />

                    <section className="max-w-3xl mx-auto text-center">

                        {/* --- ARTE DA RIFA (Bordas Arredondadas e Brilho Neon) --- */}
                        <div
                            className="w-full h-auto mb-8 overflow-hidden rounded-lg shadow-inner"
                            style={{
                                borderRadius: '12px', // Arredondamento explícito
                                boxShadow: '0 0 15px 5px rgba(255, 105, 180, 0.7), 0 0 30px 10px rgba(138, 43, 226, 0.5)' // Rosa e Roxo
                            }}
                        >
                            <Image
                                src="/agencia.png"
                                alt="Arte da Rifa Comunica"
                                width={1200}
                                height={675}
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                }}
                                priority
                            />
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl text-left">
                            Reunião entre amigos é sempre bom, com churrasco fica melhor ainda!!!
                        </h1>
                        <p className="mt-4 text-lg text-gray-700 text-left">
                            Ajude a agência COMUNICA a ampliar o seu projeto, participando da nossa rifa e concorrendo a um Kit Churrasco.
                        </p>

                        {/* Card de Prêmio/Regras (SÓ PARA DESLOGADOS) */}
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
                                    {/* --- LOGO DO AÇOUGUE (Maior, Arredondado e Brilho Neon) --- */}
                                    <div
                                        className="inline-block mt-2"
                                        style={{
                                            borderRadius: '12px', // Arredondamento explícito para o container
                                            boxShadow: '0 0 10px 3px rgba(255, 0, 0, 0.7), 0 0 20px 7px rgba(255, 0, 0, 0.5)'// Amarelo e Laranja
                                        }}
                                    >
                                        <Image
                                            src="/logo-acougue.jpeg"
                                            alt="Logo Açougue Baiano"
                                            width={400} // <-- MAIOR
                                            height={400} // <-- MAIOR
                                            style={{
                                                width: 'auto',
                                                height: '200px', // Limita a altura para não ficar gigante no mobile
                                                borderRadius: '8px' // Arredondamento da imagem em si
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                    </section>

                    {!isLoggedIn && (
                        <hr className="my-12" />
                    )}

                    {/* O Painel de Admin (SÓ PARA LOGADOS) */}
                    {isLoggedIn && (
                        <div
                            id="admin-panel"
                            className="flex flex-col items-center justify-between gap-4 p-4 mt-8 rounded-md md:flex-row bg-amber-50 border border-amber-200"
                        >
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