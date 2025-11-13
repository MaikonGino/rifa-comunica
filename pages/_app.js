import { Poppins } from 'next/font/google';
import Head from 'next/head'; // 1. Importe o Head
import '../styles/globals.css';

// Config da Poppins (sem mudança)
const poppins = Poppins({
    weight: ['400', '700'],
    subsets: ['latin'],
    variable: '--font-poppins',
});

function MyApp({ Component, pageProps }) {
    return (
        <main className={`${poppins.variable} font-sans`}>
            {/* 2. Adicione o Head com as tags do PWA */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#000000" />
                <link rel="manifest" href="/manifest.json" />
                <link rel="apple-touch-icon" href="/icon-192x192.png" />
            </Head>
            <Component {...pageProps} />
        </main>
    );
}

export default MyApp;