import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

// ── Cursor ──────────────────────────────────────────
function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    let raf
    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = e => { mx = e.clientX; my = e.clientY }
    window.addEventListener('mousemove', onMove)

    const tick = () => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      if (dot.current) {
        dot.current.style.left = mx + 'px'
        dot.current.style.top  = my + 'px'
      }
      if (ring.current) {
        ring.current.style.left = rx + 'px'
        ring.current.style.top  = ry + 'px'
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const addHover = () => {
      dot.current?.classList.add('hovered')
      ring.current?.classList.add('hovered')
    }
    const rmHover = () => {
      dot.current?.classList.remove('hovered')
      ring.current?.classList.remove('hovered')
    }

    const bindHover = () => {
      document.querySelectorAll('button, a, input, .result-card').forEach(el => {
        el.addEventListener('mouseenter', addHover)
        el.addEventListener('mouseleave', rmHover)
      })
    }

    bindHover()
    
    // Re-bind on dynamic content
    const observer = new MutationObserver(bindHover)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={dot} />
      <div className="cursor-ring" ref={ring} />
    </>
  )
}

// ── Skeleton Card ────────────────────────────────────
function SkeletonCard({ delay = 0 }) {
  return (
    <motion.div
      className="skeleton-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="skel-top">
        <div className="skeleton-line skel-name" />
        <div className="skeleton-line skel-pin" />
      </div>
      <div className="skel-divider" />
      <div className="skel-rows">
        <div className="skeleton-line skel-row" style={{ width: '70%' }} />
        <div className="skeleton-line skel-row" style={{ width: '50%' }} />
        <div className="skeleton-line skel-row" style={{ width: '60%' }} />
        <div className="skeleton-line skel-row" style={{ width: '40%' }} />
      </div>
    </motion.div>
  )
}

// ── Result Card ──────────────────────────────────────
function ResultCard({ data, index }) {
  const isDelivery = data.DeliveryStatus === 'Delivery'
  return (
    <motion.div
      className="result-card"
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="card-top">
        <div className="card-area-name">{data.Name}</div>
        <div className="card-pincode">{data.Pincode}</div>
      </div>
      <div className="card-divider" />
      <div className="card-details">
        <div className="card-detail-row">
          <span className="card-detail-icon">🏢</span>
          <span className="card-detail-label">Branch</span>
          <span className="card-detail-value">{data.BranchType}</span>
        </div>
        <div className="card-detail-row">
          <span className="card-detail-icon">🚚</span>
          <span className="card-detail-label">Delivery</span>
          <span className={`delivery-badge ${isDelivery ? 'active' : 'inactive'}`}>
            ● {data.DeliveryStatus}
          </span>
        </div>
        <div className="card-detail-row">
          <span className="card-detail-icon">📍</span>
          <span className="card-detail-label">District</span>
          <span className="card-detail-value">{data.District}</span>
        </div>
        <div className="card-detail-row">
          <span className="card-detail-icon">🗺️</span>
          <span className="card-detail-label">State</span>
          <span className="card-detail-value">{data.State}</span>
        </div>
      </div>
    </motion.div>
  )
}

// ── Error State ──────────────────────────────────────
function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      className="error-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1,
        x: [0, -10, 10, -8, 8, -4, 4, 0]
      }}
      transition={{ duration: 0.5 }}
    >
      <span className="error-emoji">🔍</span>
      <h3>No Results Found</h3>
      <p>{message || 'Try a different pincode or area name.'}</p>
      <button className="retry-btn" onClick={onRetry}>Try Again</button>
    </motion.div>
  )
}

// ── Main App ─────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState('pincode')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searched, setSearched] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setResults([])
    setSearched(true)

    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
      const endpoint = mode === 'pincode'
        ? `${apiBase}/api/pincode/${query.trim()}`
        : `${apiBase}/api/area/${query.trim()}`

      const res = await fetch(endpoint)
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setResults(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = e => { if (e.key === 'Enter') handleSearch() }
  const handleReset = () => { setQuery(''); setResults([]); setError(null); setSearched(false) }

  return (
    <>
      <Cursor />
      <div className="app">

        {/* ── Header ── */}
        <motion.header
          className="header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="header-badge">
            <span className="header-badge-dot" />
            Bangalore · Karnataka · India
          </div>
          <h1>
            <span className="heading-plain">Pincode </span>
            <span className="heading-gradient">Explorer</span>
          </h1>
          <p className="header-sub">Search any Bangalore pincode or locality name instantly</p>
        </motion.header>

        {/* ── Search ── */}
        <motion.div
          className="search-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="toggle-group">
            <button
              className={`toggle-btn ${mode === 'pincode' ? 'active' : ''}`}
              onClick={() => { setMode('pincode'); handleReset() }}
            >🔍 By Pincode</button>
            <button
              className={`toggle-btn ${mode === 'area' ? 'active' : ''}`}
              onClick={() => { setMode('area'); handleReset() }}
            >🏙️ By Area</button>
          </div>

          <div className="input-wrapper">
            <span className="input-icon">{mode === 'pincode' ? '📮' : '📍'}</span>
            <input
              className="search-input"
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={mode === 'pincode'
                ? 'Enter 6-digit pincode e.g. 560001'
                : 'Enter area name e.g. Indiranagar'}
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  className="clear-btn"
                  onClick={handleReset}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >✕</motion.button>
              )}
            </AnimatePresence>
          </div>

          <button className="submit-btn" onClick={handleSearch} disabled={loading || !query.trim()}>
            {loading
              ? <><div className="btn-spinner" /> Searching...</>
              : <>{mode === 'pincode' ? '🔍 Find Areas' : '📮 Find Pincodes'}</>
            }
          </button>
        </motion.div>

        {/* ── Results ── */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="skeletons"
              className="results-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {[0, 1, 2].map(i => <SkeletonCard key={i} delay={i * 0.1} />)}
            </motion.div>
          )}

          {!loading && error && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ErrorState message={error} onRetry={handleReset} />
            </motion.div>
          )}

          {!loading && results.length > 0 && (
            <motion.div
              key="results"
              style={{ width: '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="results-meta"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="results-badge">✦ Found {results.length} result{results.length !== 1 ? 's' : ''}</span>
              </motion.div>
              <div className="results-grid">
                {results.map((item, i) => (
                  <ResultCard key={`${item.Pincode}-${item.Name}-${i}`} data={item} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Footer ── */}
        <footer className="footer">
          Built with ❤️ using PostalPincode API · Bangalore, India
        </footer>

      </div>
    </>
  )
}
