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

    useEffect(() => {
        if (termoDeBusca && gridRef.current) {
            const primeiroResultado = gridRef.current.querySelector('[data-destacado="true"]');

            if (primeiroResultado) {
                primeiroResultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [termoDeBusca]);

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-gray-900">Nomes da Rifa:</h3>

            {/* --- A LINHA ABAIXO FOI REMOVIDA ---
      <p className="text-sm text-gray-500">(Total: {nomesDaRifa.length} nomes)</p>
      */}

            <div ref={gridRef} className="grid grid-cols-2 gap-4 mt-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

                {nomesDaRifa.map((nome) => {
                    const isDestacado = termoDeBusca &&
                        nome.nome_cartela.toLowerCase().includes(termoDeBusca.toLowerCase());

                    return (
                        <div
                            key={nome.id}
                            data-destacado={isDestacado}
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