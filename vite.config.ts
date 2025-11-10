import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      // Figma asset aliases
      'figma:asset/f1039ac1c8de006df6ee8c35527bf3ca0061654f.png': path.resolve(__dirname, './src/assets/f1039ac1c8de006df6ee8c35527bf3ca0061654f.png'),
      'figma:asset/e40f127abdd64ad8e4169c63af12a6f8cdad8cba.png': path.resolve(__dirname, './src/assets/e40f127abdd64ad8e4169c63af12a6f8cdad8cba.png'),
      'figma:asset/a82aeef9d89816fb2bdb6b0b2a35374b145c2674.png': path.resolve(__dirname, './src/assets/a82aeef9d89816fb2bdb6b0b2a35374b145c2674.png'),
      'figma:asset/a5d61c379e6d7892c830ad2538a71a4700a891ea.png': path.resolve(__dirname, './src/assets/a5d61c379e6d7892c830ad2538a71a4700a891ea.png'),
      'figma:asset/9b68fde21a91b00ac1fb40c2ec56010280650bc5.png': path.resolve(__dirname, './src/assets/9b68fde21a91b00ac1fb40c2ec56010280650bc5.png'),
      'figma:asset/89081511ffa1ae2059a8eb867f3525f456f4b42f.png': path.resolve(__dirname, './src/assets/89081511ffa1ae2059a8eb867f3525f456f4b42f.png'),
      'figma:asset/81ca1147099874cc02f2cc763491784daf0b9ccf.png': path.resolve(__dirname, './src/assets/81ca1147099874cc02f2cc763491784daf0b9ccf.png'),
      'figma:asset/6b39e18cf17c184f4189a64cb9d86a5487a548a5.png': path.resolve(__dirname, './src/assets/6b39e18cf17c184f4189a64cb9d86a5487a548a5.png'),
      'figma:asset/619ba24e46701404bd1523af89870a68c9f9e1c9.png': path.resolve(__dirname, './src/assets/619ba24e46701404bd1523af89870a68c9f9e1c9.png'),
      'figma:asset/5a89f538615895b2a3a4775adf4cf20fc72a947a.png': path.resolve(__dirname, './src/assets/5a89f538615895b2a3a4775adf4cf20fc72a947a.png'),
      'figma:asset/5449347d8fb3c63ffac263f058186939e9a45d38.png': path.resolve(__dirname, './src/assets/5449347d8fb3c63ffac263f058186939e9a45d38.png'),
      'figma:asset/25196df996ff8c4f29d4f51e89b7fd0056657587.png': path.resolve(__dirname, './src/assets/25196df996ff8c4f29d4f51e89b7fd0056657587.png'),
      'figma:asset/1834a69812d44f1179497e56ed45259bb77d6ec1.png': path.resolve(__dirname, './src/assets/1834a69812d44f1179497e56ed45259bb77d6ec1.png'),
      'figma:asset/0e36f0366a7d8f4a44c7e09c8b3c4337f507a09f.png': path.resolve(__dirname, './src/assets/0e36f0366a7d8f4a44c7e09c8b3c4337f507a09f.png'),
      'figma:asset/04b061580e7a662bdf657511b62743695c27041a.png': path.resolve(__dirname, './src/assets/04b061580e7a662bdf657511b62743695c27041a.png'),
      'figma:asset/043da9938f6da3156d3a1c1e78397648c7f2cb18.png': path.resolve(__dirname, './src/assets/043da9938f6da3156d3a1c1e78397648c7f2cb18.png'),
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});