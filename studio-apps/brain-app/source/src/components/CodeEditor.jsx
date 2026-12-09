export default function CodeEditor({ initialCode = '', language = 'html', onChange }) {
  const pattern=/(<!--[\s\S]*?-->|<\/?[\w:-]+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:const|let|function|return|if|else|true|false|import|from)\b)/g;
  return (
    <div className="flex flex-col md:flex-row flex-1 min-h-0 bg-bg text-textMain">
      <textarea aria-label="Code" className="flex-1 w-full p-4 text-[12px] font-mono resize-none bg-bg" value={initialCode} onChange={e=>onChange(e.target.value)}/>
      <div className="w-full md:w-[40%] max-h-40 md:max-h-none bg-panel border-t md:border-l border-border overflow-auto">
        <p className="p-3 text-accentSoft">Syntaxvorschau ({language})</p>
        <pre className="p-3 whitespace-pre-wrap break-words">{initialCode.split(pattern).map((token,i)=>i%2?<span className="text-accentSoft" key={i}>{token}</span>:token)}</pre>
      </div>
    </div>
  );
}
