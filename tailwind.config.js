/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            borderRadius: {
                '6': '6px',
                '8': '8px',
                '12': '12px',
                '16': '16px',
            }
        },
    },
    plugins: [],
};
