import { useState } from 'react'

export default function LikedList({ likedQuotes, onRemove }) {
  const [show, setShow] = useState(false)

  if (likedQuotes.length === 0) return null

  return (
    <div className="w-full max-w-xl">
      {/* Toggle button */}
      <button
        onClick={() => setShow(s => !s)}
        className="text-sm text-stone-500 hover:text-stone-700 underline underline-offset-2 mb-4 transition-colors"
      >
        {show ? 'Hide' : 'Show'} liked quotes ({likedQuotes.length})
      </button>

      {/* List */}
      {show && (
        <div className="space-y-3 fade-in">
          <h2 className="font-serif text-lg font-semibold text-stone-700 mb-2">
            ❤️ Your Liked Quotes
          </h2>
          {likedQuotes.map(q => (
            <div
              key={q._id}
              className="bg-white border border-amber-100 rounded-xl px-5 py-4 flex items-start justify-between gap-4 shadow-sm"
            >
              <div>
                <p className="font-serif italic text-stone-700 text-sm leading-relaxed">
                  "{q.content}"
                </p>
                <p className="text-xs text-stone-400 mt-1">— {q.author}</p>
              </div>
              <button
                onClick={() => onRemove(q._id)}
                className="text-stone-300 hover:text-red-400 transition-colors text-lg shrink-0 mt-0.5"
                title="Remove"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
