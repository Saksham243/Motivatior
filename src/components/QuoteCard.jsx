export default function QuoteCard({ quote, loading }) {
  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm border border-amber-100 p-8 mb-6 min-h-[160px] flex items-center justify-center">
      {loading ? (
        <p className="font-serif italic text-stone-400 animate-pulse text-lg">
          Fetching inspiration...
        </p>
      ) : quote ? (
        <div className="fade-in w-full">
          <p className="font-serif text-xl italic leading-relaxed text-stone-700 mb-6">
            "{quote.content}"
          </p>
          <p className="text-right text-sm font-medium text-stone-500">
            — {quote.author}
          </p>
        </div>
      ) : (
        <p className="text-stone-400">Could not load a quote. Try again!</p>
      )}
    </div>
  )
}
