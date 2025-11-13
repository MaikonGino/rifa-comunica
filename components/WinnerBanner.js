export default function WinnerBanner({ ganhador }) {
    if (!ganhador) return null; // Se não tem ganhador, não mostra nada

    return (
        <div className="w-full p-6 mb-8 text-center bg-yellow-100 border-4 border-dashed border-yellow-400 rounded-lg">
            <h2 className="text-2xl font-bold text-yellow-800">🎉 Temos um Ganhador! 🎉</h2>
            <p className="mt-2 text-lg text-gray-800">
                Parabéns ao comprador:
            </p>
            <p className="mt-2 text-4xl font-extrabold text-blue-600">
                {ganhador.cliente_nome}
            </p>
            <p className="mt-2 text-lg text-gray-800">
                Que comprou o nome:
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
                🏆 {ganhador.nome_cartela} 🏆
            </p>
        </div>
    );
}