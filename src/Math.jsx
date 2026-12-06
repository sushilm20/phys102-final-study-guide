import katex from "katex";

/**
 * Renders a string that may contain $...$ (inline) or $$...$$ (display) LaTeX.
 * Plain text passes through untouched.
 */
export default function Math({ text, className }) {
  if (typeof text !== "string") return <span className={className}>{text}</span>;
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith("$$") && part.endsWith("$$")) {
          const tex = part.slice(2, -2);
          return (
            <span
              key={i}
              className="block overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(tex, {
                  displayMode: true,
                  throwOnError: false,
                }),
              }}
            />
          );
        }
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          const tex = part.slice(1, -1);
          return (
            <span
              key={i}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(tex, {
                  displayMode: false,
                  throwOnError: false,
                }),
              }}
            />
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
