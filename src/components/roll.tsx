export function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      {Array.from(text, (c, i) => (
        <span
          className="letter"
          aria-hidden
          key={i}
          style={{
            transitionDelay: Math.min(22, 290 / text.length) * i + "ms",
          }}
        >
          {c}
        </span>
      ))}
    </span>
  );
}
