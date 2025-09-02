// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Jugaad: Patch crypto.hash issue
import crypto from 'crypto';
crypto.hash ??= () => '123'; // dummy hash fallback

export default defineConfig({
  plugins: [react()],
});
