import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/api-catalog/',
  plugins: [react()],
  build: {
    license: { fileName: 'license.md' },
    rolldownOptions: {
      output: {
        postBanner: '/* Third-party licenses: /portfolio/license.md */',
      },
    },
  },
});
