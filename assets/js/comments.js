const container = document.getElementById('giscus');
if (container) {
  const theme = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const client = document.createElement('script');
  client.src = 'https://giscus.app/client.js';
  client.async = true;
  client.crossOrigin = 'anonymous';
  Object.entries(container.dataset).forEach(([key, value]) => {
    client.setAttribute(`data-${key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}`, value);
  });
  const options = { mapping: 'specific', strict: '1', reactionsEnabled: '1', emitMetadata: '0', inputPosition: 'top', theme: theme(), loading: 'lazy' };
  Object.entries(options).forEach(([key, value]) => {
    client.setAttribute(`data-${key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}`, value);
  });
  container.append(client);
  new MutationObserver(() => {
    container.querySelector('iframe')?.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
