export default function Header({ likedCount }) {
  return (
    <div className="text-center mb-10">
      <div className="text-4xl mb-2">🌞</div>
      <h1 className="font-serif text-3xl font-bold text-stone-800">Daily Motivation</h1>
      <p className="text-stone-500 text-sm mt-1">A little nudge to keep you going</p>
      {likedCount > 0 && (
        <p className="text-xs text-amber-600 font-medium mt-2">❤️ {likedCount} quote{likedCount > 1 ? 's' : ''} liked</p>
      )}
    </div>
  )
}
