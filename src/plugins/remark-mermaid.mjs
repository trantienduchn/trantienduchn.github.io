import { visit } from 'unist-util-visit';

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Turns ```mermaid fenced code blocks into raw HTML containers before Shiki
 * syntax highlighting runs, preserving the original source in a data attribute
 * so Mermaid can re-render cleanly on theme switches.
 */
export function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'mermaid' || !parent || typeof index !== 'number') {
        return;
      }

      const escaped = escapeHtml(node.value);
      parent.children[index] = {
        type: 'html',
        value: `<div class="mermaid-block"><pre class="mermaid">${escaped}</pre></div>`,
      };
    });
  };
}
