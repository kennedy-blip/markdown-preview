import { useState, useCallback, useMemo } from 'react';
import { marked } from 'marked';

// Configure marked for safe rendering
marked.setOptions({
  breaks: true,
  gfm: true,
});

const defaultMarkdown = `# Welcome to the Markdown Previewer! 🚀

This is a **real-time** markdown editor. Type on the left, see the preview on the right!

## Features

- ✨ Live preview as you type
- 📋 Copy rendered HTML to clipboard
- 💾 Download your markdown as a .md file

## Code Example

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));
\`\`\`

## Styling Examples

Here's some **bold text** and *italic text*.

You can also use ~~strikethrough~~ and \`inline code\`.

### Blockquote

> "The best way to predict the future is to create it."
> — Peter Drucker

### Lists

1. First ordered item
2. Second ordered item
3. Third ordered item

- Unordered item
- Another item
  - Nested item
  - Another nested item

### Table

| Feature | Status |
|---------|--------|
| Live Preview | ✅ |
| Copy HTML | ✅ |
| Download MD | ✅ |

### Link & Image

[Visit GitHub](https://github.com)

---

Start editing to see the magic happen! ✨
`;

export default function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [copySuccess, setCopySuccess] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Parse markdown to HTML using marked
  const htmlContent = useMemo(() => {
    try {
      return marked(markdown) as string;
    } catch {
      return '<p>Error parsing markdown</p>';
    }
  }, [markdown]);

  // Copy HTML to clipboard
  const handleCopyHtml = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(htmlContent);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [htmlContent]);

  // Download markdown as .md file
  const handleDownloadMd = useCallback(() => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'document.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2000);
  }, [markdown]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Markdown Previewer</h1>
              <p className="text-sm text-slate-400">Real-time preview as you type</p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyHtml}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                copySuccess
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
              }`}
            >
              {copySuccess ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Copy HTML
                </>
              )}
            </button>
            <button
              onClick={handleDownloadMd}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                downloadSuccess
                  ? 'bg-green-500 text-white'
                  : 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white hover:from-violet-600 hover:to-indigo-700 shadow-lg shadow-violet-500/25'
              }`}
            >
              {downloadSuccess ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Downloaded!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download .md
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Two Panes */}
      <main className="flex-1 flex overflow-hidden">
        {/* Editor Pane */}
        <div className="w-1/2 flex flex-col border-r border-slate-700">
          <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700 flex items-center gap-2">
            <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span className="text-sm font-medium text-slate-300">Markdown Editor</span>
            <span className="ml-auto text-xs text-slate-500">{markdown.length} characters</span>
          </div>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="flex-1 w-full p-6 bg-slate-900 text-slate-100 font-mono text-sm resize-none focus:outline-none placeholder-slate-600"
            placeholder="Type your markdown here..."
            spellCheck={false}
          />
        </div>

        {/* Preview Pane */}
        <div className="w-1/2 flex flex-col">
          <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700 flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-sm font-medium text-slate-300">Preview</span>
          </div>
          <div 
            className="flex-1 p-6 bg-slate-850 overflow-auto prose prose-invert prose-slate max-w-none
              prose-headings:text-slate-100 prose-headings:font-bold
              prose-h1:text-3xl prose-h1:border-b prose-h1:border-slate-700 prose-h1:pb-3
              prose-h2:text-2xl prose-h2:mt-8
              prose-h3:text-xl
              prose-p:text-slate-300 prose-p:leading-relaxed
              prose-a:text-violet-400 prose-a:no-underline hover:prose-a:text-violet-300 hover:prose-a:underline
              prose-strong:text-slate-100 prose-strong:font-semibold
              prose-em:text-slate-200
              prose-code:text-violet-300 prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-slate-800 prose-pre:border prose-pre:border-slate-700 prose-pre:rounded-lg
              prose-blockquote:border-l-violet-500 prose-blockquote:bg-slate-800/50 prose-blockquote:py-1 prose-blockquote:rounded-r-lg prose-blockquote:text-slate-300
              prose-ul:text-slate-300 prose-ol:text-slate-300
              prose-li:marker:text-violet-400
              prose-table:border-collapse
              prose-th:bg-slate-800 prose-th:border prose-th:border-slate-700 prose-th:px-4 prose-th:py-2
              prose-td:border prose-td:border-slate-700 prose-td:px-4 prose-td:py-2
              prose-hr:border-slate-700"
            style={{ backgroundColor: '#0f172a' }}
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800/50 border-t border-slate-700 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-slate-500">
          <span>Supports GitHub Flavored Markdown</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Live Preview
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
