// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';
import clerk from '@clerk/astro';
import tailwindcss from "@tailwindcss/vite";

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [clerk(), react()],
  adapter: vercel({}),
  output: 'server',
  vite: {
    plugins: [tailwindcss()],
  }
})