import RaffleCard from './RaffleCard';
import { useEffect, useRef } from 'react';

export default function RaffleGrid({
                                       nomesDaRifa,
                                       isLoggedIn,
                                       onSaleClick,
                                       onRevertClick,
                                       onRevertWinnerClick,
                                       termoDeBusca
                                   }) {

    const gridRef = useRef(null);

    // Efeito que "scrolla" para o primeiro resultado
    useEffect(() => {
        if (termoDeBusca && gridRef.current) {
            // Encontra o primeiro card que bate com a busca
            const primeiroResultado = gridRef.current.querySelector('[data-destacado="true"]');

            if (primeiroResultado) {
                // Scrolla até o card
                primeiroResultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [termoDeBusca]); // Roda toda vez que o termoDeBusca muda

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-900">Nomes da Rifa:</h3>
            <p className="text-sm text-gray-500">(Total: {nomesDaRifa.length} nomes)</p>

            {/* A grade agora tem a referência (ref) */}
            <div ref={gridRef} className="grid grid-cols-2 gap-4 mt-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

                {nomesDaRifa.map((nome) => {
                    // Verifica se o nome bate com a busca (ignorando maiúsculas/minúsculas)
                    const isDestacado = termoDeBusca &&
                        nome.nome_cartela.toLowerCase().includes(termoDeBusca.toLowerCase());

                    return (
                        <div
                            key={nome.id}
                            // Adiciona o atributo de dados para o scroll encontrar
                            data-destacado={isDestacado}
                            // --- DESTAQUE DA BUSCA (ÂMBAR) ---
                            className={isDestacado ? 'ring-4 ring-offset-2 ring-amber-500 rounded-lg' : ''}
                        >
                            <RaffleCard
                                nome={nome}
                                isLoggedIn={isLoggedIn}
                                onSaleClick={onSaleClick}
                                onRevertClick={onRevertClick}
                                onRevertWinnerClick={onRevertWinnerClick}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}