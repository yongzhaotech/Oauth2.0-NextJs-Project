import { defineConfig } from 'vite';
import { federation } from '@module-federation/vinext';
import vinext from 'vinext';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    server: {
        port: 3001,
        origin: 'https://nextjs.laoye-frontend.ca',
    },
    plugins: [
        federation({
            name: 'next_js_app',
            filename: 'remoteEntry.js',
            exposes: {
                './RemoteNavigation': './components/remote-navigation.tsx',
                './RemoteClientHome': './components/remote-client.tsx',
                './AdsList': './components/ads-client.tsx',
            },
        }),
        vinext(),
        tailwindcss(),
    ],
});
