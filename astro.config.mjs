import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://srilavanyaphotostudio.com', // Replace with their actual URL if needed
  integrations: [
    tailwind(),
    react(),
  ],
});
