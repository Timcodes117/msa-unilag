export function Prose({ text }: { text: string }) {
  return (
    <div className="max-w-prose space-y-5 text-[15px] leading-relaxed text-muted-foreground">
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
    </div>
  );
}
