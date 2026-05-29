"use client";

interface Props {
  content: string;
}

function parseMarkdown(md: string): string {
  return md
    .trim()
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^---$/gm, '<hr/>')
    .replace(/^\| (.+) \|$/gm, (_, row) => {
      const cells = row.split(' | ');
      return '<tr>' + cells.map((c: string) => `<td>${c}</td>`).join('') + '</tr>';
    })
    .replace(/^(\|[-| ]+\|)$/gm, '')
    .replace(/(<tr>.+<\/tr>\n?)+/g, (block) => {
      const rows = block.trim().split('\n');
      if (rows.length === 0) return block;
      const [first, ...rest] = rows;
      const header = first.replace(/<td>/g, '<th>').replace(/<\/td>/g, '</th>');
      return `<table><thead>${header}</thead><tbody>${rest.join('')}</tbody></table>`;
    })
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.+<\/li>\n?)+/g, (block) => `<ul>${block}</ul>`)
    .replace(/^```[\s\S]*?```$/gm, (block) => {
      const code = block.replace(/^```[^\n]*\n/, '').replace(/```$/, '');
      return `<pre>${code}</pre>`;
    })
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[a-z])/gm, '')
    .split('\n')
    .map((line) => {
      if (!line.trim()) return '';
      if (line.match(/^<(h[1-6]|ul|ol|li|table|pre|hr|p)/)) return line;
      return `<p>${line}</p>`;
    })
    .join('\n')
    .replace(/<p><\/p>/g, '')
    .replace(/<p>(<h[1-6]>)/g, '$1')
    .replace(/(<\/h[1-6]>)<\/p>/g, '$1');
}

export default function MarkdownContent({ content }: Props) {
  const html = parseMarkdown(content);
  return (
    <div
      className="prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
