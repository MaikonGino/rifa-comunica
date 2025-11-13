export default function RaffleCard({
                                       nome,
                                       isLoggedIn,
                                       onSaleClick,
                                       onRevertClick,
                                       onRevertWinnerClick
                                   }) {

    // Lógica de status (com o bugfix do ganhador)
    let status;
    if (nome.is_ganhador) {
        status = 'ganhador';
    } else {
        status = nome.status;
    }

    // --- Estilos ---
    let cardStyle = "p-3 text-center rounded-lg shadow-md transition-all";
    let textStyle = "font-semibold text-gray-800";
    let xStyle = "hidden";

    if (status === 'disponivel') {
        // --- HOVER SUTIL (ÂMBAR) ---
        cardStyle += " bg-white hover:bg-amber-50 hover:scale-105";
        if (isLoggedIn) {
            // --- BORDA DO HOVER (ÂMBAR) ---
            cardStyle += " cursor-pointer border-2 border-transparent hover:border-amber-500";
        } else {
            cardStyle += " cursor-default";
        }
    } else if (status === 'vendido') {
        cardStyle = "p-3 text-center rounded-lg shadow-sm bg-gray-100 relative";
        textStyle = "font-normal text-gray-400 line-through";
        xStyle = "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-bold text-red-500/50";
        if (isLoggedIn) {
            cardStyle += " cursor-pointer hover:bg-gray-200";
        }
    } else if (status === 'ganhador') {
        cardStyle += " bg-yellow-100 border-4 border-yellow-400 scale-105 shadow-xl animate-pulse";
        textStyle = "font-bold text-yellow-800 text-lg";
        if (isLoggedIn) {
            cardStyle += " cursor-pointer";
        }
    }

    // --- Lógica de Clique Atualizada ---
    const handleClick = () => {
        if (!isLoggedIn) return;

        if (status === 'ganhador') {
            onRevertWinnerClick(nome);
        } else if (status === 'vendido') {
            onRevertClick(nome);
        } else if (status === 'disponivel') {
            onSaleClick(nome);
        }
    };

    return (
        <div className={cardStyle} onClick={handleClick}>
            <span className={xStyle}>X</span>
            <span className={textStyle}>{nome.nome_cartela}</span>
            {status === 'ganhador' && <span className="text-xl">🏆</span>}
        </div>
    );
}