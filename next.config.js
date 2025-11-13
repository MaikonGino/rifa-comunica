// 1. Importa o wrapper do PWA
const withPWA = require('next-pwa')({
    dest: 'public', // Onde salvar os arquivos do PWA
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === 'development', // Desativa o PWA no modo 'dev'
});

/** @type {import('next').NextConfig} */
// 2. Sua configuração normal (com o reactStrictMode que mudamos)
const nextConfig = {
    reactStrictMode: false,
};

// 3. Exporta a configuração "envolvida"
module.exports = withPWA(nextConfig);