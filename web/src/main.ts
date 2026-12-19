import { mount } from 'svelte';
import { registerSW } from 'virtual:pwa-register';
import '@/styles/theme.css';
import App from './App.svelte';

// Reload an open client when Workbox activates a new offline build.
registerSW();

const app = mount(App, {
  target: document.getElementById('app')!,
});

export default app;
