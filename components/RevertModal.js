import { useState } from 'react';
import { useRouter } from 'next/router';

export default function RevertModal({ nome, onClose }) {
    const router = useRouter();
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/reverter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name_id: nome.id })
            });

            if (response.ok) {
                setIsLoading(false);
                onClose();
                router.reload();
            } else {
                const data = await response.json();
                setIsLoading(false);
                setError(data.message || 'Erro ao reverter venda.');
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
                <h2 className="text-2xl font-bold text-center text-red-700">
                    Reverter Venda
                </h2>
                <p className="mt-2 text-center text-gray-700">
                    Tem certeza que deseja reverter a venda do nome:
                </p>
                {/* --- TÍTULO (ÂMBAR) --- */}
                <p className="mt-1 text-2xl font-bold text-center text-amber-700">
                    {nome.nome_cartela}
                </p>

                <div className="p-3 mt-4 text-sm bg-gray-100 rounded-md">
                    <p><strong>Comprador:</strong> {nome.cliente_nome}</p>
                    <p><strong>Telefone:</strong> {nome.cliente_telefone}</p>
                    <p><strong>Vendedor(a):</strong> {nome.vendedor}</p>
                    <p><strong>Pagamento:</strong> {nome.pagamento}</p>
                </div>

                <p className="mt-4 text-sm font-semibold text-center text-red-600">
                    Esta ação não pode ser desfeita. Todos os dados do cliente serão apagados.
                </p>

                <form onSubmit={handleSubmit} className="mt-4">

                    {error && <p className="text-sm text-center text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full px-4 py-2 font-bold text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none disabled:bg-gray-400"
                    >
                        {isLoading ? 'Revertendo...' : 'Sim, reverter esta venda'}
                    </button>
                </form>
            </div>
        </div>
    );
}