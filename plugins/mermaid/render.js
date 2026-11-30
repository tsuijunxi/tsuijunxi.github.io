'use strict';

(async function() {
  if (!window.mermaid) return;
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true });
  const blocks = document.querySelectorAll('.post-mermaid > pre');
  for (const [index, source] of blocks.entries()) {
    try {
      const { svg } = await mermaid.render('post-mermaid-' + index, source.textContent);
      const container = source.parentNode;
      container.innerHTML = svg;
      const diagram = container.querySelector('svg');
      if (diagram.viewBox.baseVal.width > 0) {
        diagram.style.width = diagram.viewBox.baseVal.width + 'px';
        diagram.style.maxWidth = 'none';
        diagram.style.height = 'auto';
      }
      container.style.overflowX = 'auto';
    } catch (error) {
      // Leave the original, readable definition in place on syntax errors.
      console.warn('Could not render Mermaid diagram:', error);
    }
  }
})();
