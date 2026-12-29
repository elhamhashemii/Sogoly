import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: { 50:'#fff1f7',100:'#ffe4ef',200:'#ffc5dc',500:'#ec1980',600:'#d80d6e',900:'#5b1039' } }, boxShadow: { soft:'0 16px 45px rgba(236,25,128,.10)' } } }, plugins: [] } satisfies Config;
