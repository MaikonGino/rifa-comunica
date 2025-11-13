/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            // Aqui está a nossa fonte Poppins (deixamos como estava)
            fontFamily: {
                sans: ['var(--font-poppins)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};