/** Splits text into individually animatable characters, keeping words intact for wrapping. */
export default function Chars({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={`chars ${className}`} aria-label={text} role="text">
      {words.map((word, wi) => (
        <span className="word" key={wi} aria-hidden="true">
          {[...word].map((c, ci) => (
            <span className="char" key={ci}>
              {c}
            </span>
          ))}
          {wi < words.length - 1 && <span className="char space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
