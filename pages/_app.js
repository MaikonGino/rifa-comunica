import { Poppins } from 'next/font/google';
import Head from 'next/head';
import '../styles/globals.css';

const poppins = Poppins({
    weight: ['400', '700'],
    subsets: ['latin'],
    variable: '--font-poppins',
});

function MyApp({ Component, pageProps }) {
    return (
        <main className={`${poppins.variable} font-sans`}>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#000000" />
                <link rel="manifest" href="/manifest.json" />

                {/* --- ATUALIZAÇÃO DO FAVICON --- */}
                <link rel="icon" href="/logocomunica.png" />
                <link rel="apple-touch-icon" href="/logocomunica.png" />
            </Head>
            <Component {...pageProps} />
        </main>
    );
}

export default MyApp;