import { useState, useEffect } from 'react'
import Header from './components/Header'
import QuoteCard from './components/QuoteCard'
import ActionButtons from './components/ActionButtons'
import LikedList from './components/LikedList'

export default function App() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [likedQuotes, setLikedQuotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('likedQuotes')) || []
    } catch {
      return []
    }
  })

  // Save to localStorage whenever likes change
  useEffect(() => {
    localStorage.setItem('likedQuotes', JSON.stringify(likedQuotes))
  }, [likedQuotes])

  // Fetch on mount
  useEffect(() => {
    fetchQuote()
  }, [])

  const fetchQuote = async () => {
    setLoading(true)
    try {
      const res = await fetch('https://dummyjson.com/quotes/random')
      const data = await res.json()
      setQuote({ content: data.quote, author: data.author, _id: String(data.id) })
    } catch (err) {
      console.error('Failed to fetch quote:', err)
    } finally {
      setLoading(false)
    }
  }

  const isLiked = quote ? likedQuotes.some(q => q._id === quote._id) : false

  const toggleLike = () => {
    if (!quote) return
    if (isLiked) {
      setLikedQuotes(prev => prev.filter(q => q._id !== quote._id))
    } else {
      setLikedQuotes(prev => [...prev, quote])
    }
  }

  const removeLike = (id) => {
    setLikedQuotes(prev => prev.filter(q => q._id !== id))
  }

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-start px-4 py-12">
      <Header likedCount={likedQuotes.length} />
      <QuoteCard quote={quote} loading={loading} />
      <ActionButtons
        loading={loading}
        isLiked={isLiked}
        hasQuote={!!quote}
        onNewQuote={fetchQuote}
        onToggleLike={toggleLike}
      />
      <LikedList likedQuotes={likedQuotes} onRemove={removeLike} />
    </div>
  )
}
