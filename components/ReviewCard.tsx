// Review theme card. We summarize what reviewers consistently say instead of
// fabricating quotes.
// TODO: once the salon approves, replace these with verbatim Google reviews
// (quote, first name, star rating) for stronger social proof.
export default function ReviewCard({
  word,
  text,
}: {
  word: string;
  text: string;
}) {
  return (
    <div className="border-t border-gold/40 pt-6">
      <p className="font-display text-2xl italic text-gold-ink md:text-3xl">
        {word}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-walnut">{text}</p>
    </div>
  );
}
