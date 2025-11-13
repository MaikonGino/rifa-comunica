import Link from 'next/link';

// Lista de Vendedores
const VENDEDORES = [
    'Ana Laura', 'Dhebora', 'Júlia', 'Luís',
    'Maikon', 'Marcos', 'Matheus', 'Tainara'
];

// Função de Frases Motivacionais
function getFraseMotivacional(vendidos) {
    if (vendidos === 100) return "🎉 MISSÃO CUMPRIDA! VENDEMOS TUDO! 🎉";
    if (vendidos >= 71) return "Reta final, time! 🎯 Estamos quase lá. Vamos com tudo!";
    if (vendidos >= 51) return "Passamos da metade! 🏃‍♀️ O ritmo está ótimo. Falta pouco!";
    if (vendidos === 50) return "Metade do caminho! 🥳 Já vendemos 50 nomes!";
    if (vendidos >= 1) return "Excelente começo, time! 💪 Cada nome vendido nos aproxima.";
    return "A jornada começa! 🚀 Vamos vender o primeiro nome!";
}

// --- Componente Principal do Dashboard ---
export default function AdminDashboard({ nomesDaRifa, handleLogout, onAnnounceWinnerClick }) {

    // --- 1. Cálculo das Estatísticas ---
    const totalNomes = nomesDaRifa.length;
    const vendidos = nomesDaRifa.filter(n => n.status === 'vendido');
    const totalVendidos = vendidos.length;

    const totalPix = vendidos.filter(n => n.pagamento === 'pix').length * 10;
    const totalDinheiro = vendidos.filter(n => n.pagamento === 'dinheiro').length * 10;

    const progressoPercent = (totalNomes > 0) ? (totalVendidos / totalNomes) * 100 : 0;
    const fraseMotivacional = getFraseMotivacional(totalVendidos);

    // --- 2. Cálculo do Relatório por Vendedor ---
    const vendasPorVendedor = VENDEDORES.reduce((acc, vendedor) => {
        acc[vendedor] = { total: 0, pix: 0, dinheiro: 0 };
        return acc;
    }, {});

    vendidos.forEach(venda => {
        if (vendasPorVendedor[venda.vendedor]) {
            vendasPorVendedor[venda.vendedor].total++;
            if (venda.pagamento === 'pix') {
                vendasPorVendedor[venda.vendedor].pix++;
            } else {
                vendasPorVendedor[venda.vendedor].dinheiro++;
            }
        }
    });

    // --- 3. Renderização (O HTML) ---
    return (
        <div className="p-6 mt-6 bg-white border border-gray-200 rounded-lg shadow-lg">

            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                <h2 className="text-3xl font-bold text-gray-800">
                    Painel de Controle
                </h2>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={onAnnounceWinnerClick}
                        className="px-4 py-2 font-semibold text-gray-900 bg-yellow-400 rounded-md shadow-md hover:bg-yellow-500"
                    >
                        🏆 Anunciar Ganhador
                    </button>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 font-semibold text-white bg-red-600 rounded-md shadow-md hover:bg-red-700"
                    >
                        Sair
                    </button>
                </div>
            </div>

            {/* --- SEÇÃO DE ESTATÍSTICAS (ÂMBAR) --- */}
            <div className="grid grid-cols-1 gap-4 mt-6 md:grid-cols-2 lg:grid-cols-4">

                {/* Card: Progresso */}
                <div className="col-span-1 p-4 bg-gray-100 rounded-lg shadow md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700">Progresso Total</h3>
                    <div className="flex items-center justify-between mt-2">
            <span className="text-2xl font-bold text-amber-600">
              {totalVendidos} / {totalNomes}
            </span>
                        <span className="font-semibold">{progressoPercent.toFixed(0)}%</span>
                    </div>
                    <div className="w-full mt-2 bg-gray-300 rounded-full">
                        <div
                            className="py-1 bg-amber-600 rounded-full"
                            style={{ width: `${progressoPercent}%` }}
                        ></div>
                    </div>
                    <p className="mt-3 text-sm italic text-center text-amber-800">
                        {fraseMotivacional}
                    </p>
                </div>

                {/* Card: Arrecadado PIX */}
                <div className="p-4 bg-amber-50 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">Arrecadado (PIX)</h3>
                    <p className="mt-2 text-3xl font-bold text-amber-800">
                        {totalPix.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                </div>

                {/* Card: Arrecadado Dinheiro (Verde, mantemos) */}
                <div className="p-4 bg-green-50 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">Arrecadado (Dinheiro)</h3>
                    <p className="mt-2 text-3xl font-bold text-green-800">
                        {totalDinheiro.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                </div>
            </div>

            {/* Tabela de Relatório */}
            <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-800">Relatório de Vendas</h3>
                <div className="mt-4 overflow-x-auto">
                    <table className="min-w-full bg-white border">
                        <thead className="bg-gray-200">
                        <tr>
                            <th className="px-4 py-2 text-left text-gray-900">Vendedor(a)</th>
                            <th className="px-4 py-2 text-center text-gray-900">Total Vendido</th>
                            <th className="px-4 py-2 text-center text-gray-900">PIX</th>
                            <th className="px-4 py-2 text-center text-gray-900">Dinheiro</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                        {Object.entries(vendasPorVendedor).map(([vendedor, dados]) => (
                            <tr key={vendedor} className="hover:bg-gray-50">
                                <td className="px-4 py-2 font-medium text-gray-900">{vendedor}</td>
                                <td className="px-4 py-2 text-center text-gray-700">{dados.total}</td>
                                <td className="px-4 py-2 text-center text-gray-700">{dados.pix}</td>
                                <td className="px-4 py-2 text-center text-gray-700">{dados.dinheiro}</td>
                            </tr>
                        ))}
                        </tbody>
                        <tfoot className="bg-gray-200">
                        <tr>
                            <th className="px-4 py-2 text-left text-gray-900">TOTAL GERAL</th>
                            <th className="px-4 py-2 text-center text-gray-900">{totalVendidos}</th>
                            <th className="px-4 py-2 text-center text-gray-900">{totalPix / 10}</th>
                            <th className="px-4 py-2 text-center text-gray-900">{totalDinheiro / 10}</th>
                        </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    );
}