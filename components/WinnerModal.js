import { useState } from 'react';
import { useRouter } from 'next/router';

export default function WinnerModal({ nomesDaRifa, onClose }) {
    const router = useRouter();

    // 1. Filtra a lista para mostrar APENAS nomes vendidos
    const nomesVendidos = nomesDaRifa.filter(n => n.status === 'vendido');

    // 2. Define o primeiro nome vendido como o 'padrão'
    const [selectedId, setSelectedId] = useState(nomesVendidos[0]?.id || '');

    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        if (!selectedId) {
            setError('Nenhum nome vendido para selecionar.');
            setIsLoading(false);
            return;
        }

        try {
            const response = await fetch('/api/anunciar-ganhador', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name_id: selectedId })
            });

            if (response.ok) {
                setIsLoading(false);
                onClose();
                router.reload(); // Recarrega a página para ver o banner do ganhador
            } else {
                const data = await response.json();
                setIsLoading(false);
                setError(data.message || 'Erro ao anunciar ganhador.');
            }
        } catch (err) {
            setIsLoading(false);
            setError('Falha de conexão. Tente novamente.');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
            <div className="relative w-11/12 max-w-md p-6 bg-white rounded-lg shadow-lg">
                <button
                    className="absolute text-2xl text-gray-500 top-2 right-4"
                    onClick={onClose}
                    disabled={isLoading}
                >
                    &times;
                </button>
                <h2 className="text-2xl font-bold text-center text-yellow-600">
                    🏆 Anunciar Ganhador 🏆
                </h2>
                <p className="mt-2 text-center text-gray-700">
                    Selecione o nome sorteado na lista abaixo.
                </p>

                <form onSubmit={handleSubmit} className="mt-4">

                    <div>
                        <label htmlFor="winner_id" className="block text-sm font-medium text-gray-900">
                            Selecione o Ganhador (apenas nomes vendidos):
                        </label>
                        <select
                            id="winner_id"
                            value={selectedId}
                            onChange={(e) => setSelectedId(e.target.value)}
                            required
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"
                        >
                            {nomesVendidos.length > 0 ? (
                                nomesVendidos.map(nome => (
                                    <option key={nome.id} value={nome.id}>
                                        {nome.nome_cartela} (Comprador: {nome.cliente_nome})
                                    </option>
                                ))
                            ) : (
                                <option value="">Nenhum nome vendido ainda.</option>
                            )}
                        </select>
                    </div>

                    {error && <p className="mt-2 text-sm text-center text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading || nomesVendidos.length === 0}
                        className="w-full px-4 py-2 mt-6 font-bold text-white bg-yellow-600 rounded-md hover:bg-yellow-700 focus:outline-none disabled:bg-gray-400"
                    >
                        {isLoading ? 'Anunciando...' : 'Confirmar Ganhador'}
                    </button>
                </form>
            </div>
        </div>
    );
}