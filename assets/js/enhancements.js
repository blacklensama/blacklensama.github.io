import 'katex/dist/katex.min.css';

if (document.querySelector('meta[name="math-rendering"]')) {
  const { default: renderMathInElement } = await import('katex/contrib/auto-render');
  renderMathInElement(document.querySelector('.post-content') ?? document.body, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false },
    ],
    throwOnError: true,
    trust: false,
  });
}

const diagrams = [...document.querySelectorAll('pre.mermaid')];
if (diagrams.length) {
  const { default: mermaid } = await import('mermaid');
  const sources = diagrams.map(node => node.textContent);
  let renderQueue = Promise.resolve();
  function renderDiagrams() {
    renderQueue = renderQueue.then(async () => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'default',
      });
      diagrams.forEach((node, i) => {
        node.removeAttribute('data-processed');
        node.textContent = sources[i];
      });
      await mermaid.run({ nodes: diagrams });
    }).catch(error => console.error('Unable to render diagram', error));
  }
  renderDiagrams();
  new MutationObserver(renderDiagrams).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
