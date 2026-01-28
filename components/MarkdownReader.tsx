
import React from 'react';

interface MarkdownReaderProps {
  content: string;
}

export const MarkdownReader: React.FC<MarkdownReaderProps> = ({ content }) => {
  // Un parser molto semplice per scopi dimostrativi che gestisce H1, H2, grassetti, liste e code block
  const parseMarkdown = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('# ')) {
        return <h1 key={i} className="text-4xl font-black uppercase tracking-tighter mb-6 text-insta-pink">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-2xl font-black uppercase tracking-tight mt-10 mb-4">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={i} className="text-lg font-bold uppercase tracking-widest mt-6 mb-2 opacity-60">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="ml-6 list-disc opacity-80 mb-1">{line.replace('- ', '')}</li>;
      }
      if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
        return <li key={i} className="ml-6 list-decimal opacity-80 mb-1">{line.replace(/^\d\. /, '')}</li>;
      }
      if (line.startsWith('```')) {
        return null; // Semplificazione per il blocco codice
      }
      
      // Grassetti e Link inline (molto base)
      let parsedLine: any = line;
      if (line.includes('**')) {
        const parts = line.split('**');
        parsedLine = parts.map((part, pi) => pi % 2 !== 0 ? <strong key={pi} className="text-insta-pink">{part}</strong> : part);
      }

      return line.trim() === '' ? <br key={i} /> : <p key={i} className="text-lg opacity-70 leading-relaxed mb-4">{parsedLine}</p>;
    });
  };

  return (
    <div className="prose dark:prose-invert max-w-none">
      {parseMarkdown(content)}
    </div>
  );
};
