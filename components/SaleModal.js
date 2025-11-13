import { useState } from 'react';
import { useRouter } from 'next/router';
import { IMaskInput } from 'react-imask';

// A lista de vendedores que definimos
const VENDEDORES = [
    'Ana Laura', 'Dhebora', 'Júlia', 'Luís',
    'Maikon', 'Marcos', 'Matheus', 'Tainara'
];

export default function SaleModal({ nome, onClose }) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        cliente_nome: '',
        cliente_telefone: '',
        vendedor: VENDEDORES[0],
        pagamento: 'pix'
    });
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleMaskChange = (value) => {
        setFormData(prev => ({ ...prev, cliente_telefone: value }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const phoneDigits = formData.cliente_telefone.replace(/\D/g, '');
        if (phoneDigits.length < 10 || phoneDigits.length > 11) {
            setError('Telefone inválido. Deve ter 10 (fixo) ou 11 (celular) dígitos.');
            setIsLoading(false);
            return;
        }

        try {
            const response = await fetch('/api/vender', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name_id: nome.id,
                    ...formData
                })
            });

            if (response.ok) {
                setIsLoading(false);
                onClose();
                router.reload();
            } else {
                const data = await response.json();
                setIsLoading(false);
                setError(data.message || 'Erro ao registrar venda.');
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
                >
                    &times;
                </button>
                <h2 className="text-2xl font-bold text-center text-gray-900">
                    Registrar Venda
                </h2>
                {/* --- TÍTULO (ÂMBAR) --- */}
                <p className="mt-2 text-center text-gray-700">
                    Você está vendendo o nome: <strong className="text-amber-700">{nome.nome_cartela}</strong>
                </p>

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">

                    <div>
                        <label htmlFor="cliente_nome" className="block text-sm font-medium text-gray-900">
                            Nome do Cliente:
                        </label>
                        <input
                            id="cliente_nome" name="cliente_nome" type="text"
                            value={formData.cliente_nome} onChange={handleChange}
                            required
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"
                        />
                    </div>

                    <div>
                        <label htmlFor="cliente_telefone" className="block text-sm font-medium text-gray-900">
                            Telefone do Cliente:
                        </label>
                        <IMaskInput
                            mask="{(00) 0000-0000[0]}"
                            id="cliente_telefone"
                            name="cliente_telefone"
                            value={formData.cliente_telefone}
                            onAccept={handleMaskChange}
                            required
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"
                            placeholder="(XX) XXXXX-XXXX"
                        />
                    </div>

                    <div>
                        <label htmlFor="vendedor" className="block text-sm font-medium text-gray-900">
                            Vendedor(a):
                        </label>
                        <select
                            id="vendedor" name="vendedor"
                            value={formData.vendedor} onChange={handleChange}
                            required
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm"
                        >
                            {VENDEDORES.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-900">Forma de Pagamento:</label>
                        <div className="flex gap-4 mt-1">
                            <label className="flex items-center">
                                <input type="radio" name="pagamento" value="pix"
                                       checked={formData.pagamento === 'pix'} onChange={handleChange} />
                                <span className="ml-2 text-gray-900">PIX</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="pagamento" value="dinheiro"
                                       checked={formData.pagamento === 'dinheiro'} onChange={handleChange} />
                                <span className="ml-2 text-gray-900">Dinheiro</span>
                            </label>
                        </div>
                    </div>

                    {error && <p className="text-sm text-center text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none disabled:bg-gray-400"
                    >
                        {isLoading ? 'Registrando...' : 'Confirmar Venda'}
                    </button>
                </form>
            </div>
        </div>
    );
}