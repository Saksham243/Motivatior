export default function ActionButtons({ loading, isLiked, onNewQuote, onToggleLike, hasQuote }) {
  return (
    <div className="flex gap-3 mb-8">
      <button
        onClick={onNewQuote}
        disabled={loading}
        className="px-5 py-2.5 rounded-xl bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {loading ? 'Loading...' : '✨ New Quote'}
      </button>

      <button
        onClick={onToggleLike}
        disabled={!hasQuote || loading}
        className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all disabled:opacity-40 disabled:cursor-not-allowed
          ${isLiked
            ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100'
            : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
          }`}
      >
        {isLiked ? '❤️ Liked' : '🤍 Like'}
      </button>
    </div>
  )
}
