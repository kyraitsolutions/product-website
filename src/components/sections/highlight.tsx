/**
 * Writes `text` with the part that matches `highlight` in the brand gradient.
 * Page data stays plain text: { title: "Convert more leads", highlight: "more leads" }.
 */
export function Highlight({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, ...rest] = text.split(highlight);
  return (
    <>
      {before}
      <span className="ky-text-gradient">{highlight}</span>
      {rest.join(highlight)}
    </>
  );
}
