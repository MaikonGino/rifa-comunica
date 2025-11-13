import { useState } from 'react';
import { useRouter } from 'next/router';

export default function LoginModal({ setIsModalOpen }) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: password }),
            });
            if (response.ok) {
                router.reload(); // Sucesso! Recarrega a página.
            } else {
                setIsLoading(false);
                setError('Senha incorreta. Tente novamente.');
            }
        } catch (err) {
            setIsLoading(false);
            setError('Não foi possível conectar. Verifique sua internet.');
        }
    };

    return (
        // O Fundo escuro do Modal
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
            {/* O Conteúdo branco do Modal */}
            <div className="relative w-11/12 max-w-md p-6 bg-white rounded-lg shadow-lg">
                <button
                    className="absolute text-2xl text-gray-500 top-2 right-4"
                    onClick={() => setIsModalOpen(false)}
                >
                    &times; {/* Botão de fechar 'X' */ }
                </button>
                <h2 className="text-2xl font-bold text-center text-gray-800">Login da Equipe</h2>
                <p className="mt-2 text-center text-gray-600">Digite a senha única para gerenciar a rifa.</p>

                <form onSubmit={handleLogin} className="mt-4 space-y-4">
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Senha da Equipe:</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    {error && <p className="text-sm text-center text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400"
                    >
                        {isLoading ? 'Verificando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}