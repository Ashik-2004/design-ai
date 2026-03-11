import { useState, useEffect } from 'react'

function timeAgo(ts) {
  const diff = (Date.now() - new Date(ts)) / 1000
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export default function HistorySidebar() {
  const [expanded, setExpanded] = useState(false)
  const [history, setHistory] = useState([])
  const [modal, setModal] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const load = () => {
      try {
        const h = JSON.parse(localStorage.getItem('vibeprompt_history') || '[]')
        setHistory(h)
      } catch {}
    }
    load()
    const interval = setInterval(load, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      {/* Toggle Button */}
      <button
        className="history-toggle-btn"
        onClick={() => setExpanded(prev => !prev)}
        style={{
          right: expanded ? '270px' : '0',
          transition: 'right 0.3s ease',
        }}
      >
        📋 History
      </button>

      {/* Sidebar */}
      <div
        className="history-sidebar"
        style={{ width: expanded ? '270px' : '0' }}
      >
        {expanded && (
          <div style={{ padding: '20px 16px', minWidth: '270px' }}>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '0.8rem',
              color: '#6B7280',
              marginBottom: '16px',
              paddingTop: '66px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}>
              History
            </div>

            {history.length === 0 ? (
              <p style={{
                fontSize: '0.78rem',
                color: '#6B7280',
                fontFamily: "'Inter', sans-serif",
                textAlign: 'center',
                marginTop: '40px',
                lineHeight: 1.6,
              }}>
                No history yet.<br />Generate your first prompt!
              </p>
            ) : (
              history.map(item => (
                <div
                  key={item.id}
                  onClick={() => setModal(item)}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '12px',
                    marginBottom: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(124,58,237,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(124,58,237,0.2)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                  }}
                >
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    color: '#F9FAFB',
                    marginBottom: '6px',
                    letterSpacing: '-0.01em',
                  }}>
                    {item.appName || item.idea?.slice(0, 28) + '...'}
                  </div>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{
                      background: 'rgba(124,58,237,0.12)',
                      color: '#A78BFA',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.62rem',
                      fontWeight: 500,
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {item.style}
                    </span>
                    <span style={{
                      background: 'rgba(168,85,247,0.1)',
                      color: '#C084FC',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.62rem',
                      fontWeight: 500,
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {item.color}
                    </span>
                  </div>
                  <div style={{
                    fontSize: '0.68rem',
                    color: '#6B7280',
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {timeAgo(item.timestamp)}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setModal(null) }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 9998,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div style={{
            background: '#0c0c14',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            padding: '28px',
            width: '100%',
            maxWidth: '680px',
            maxHeight: '80vh',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#F9FAFB',
                  marginBottom: '8px',
                  letterSpacing: '-0.02em',
                }}>
                  {modal.appName || 'Saved Prompt'}
                </h3>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span style={{
                    background: 'rgba(124,58,237,0.12)',
                    color: '#A78BFA',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                  }}>
                    {modal.style}
                  </span>
                  <span style={{
                    background: 'rgba(168,85,247,0.1)',
                    color: '#C084FC',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                  }}>
                    {modal.color}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setModal(null)}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  color: '#9CA3AF',
                  cursor: 'pointer',
                  padding: '6px 12px',
                  fontSize: '0.78rem',
                  fontFamily: "'Inter', sans-serif",
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
              >
                ✕ Close
              </button>
            </div>

            <textarea
              readOnly
              value={modal.prompt}
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(124,58,237,0.2)',
                borderRadius: '12px',
                padding: '16px',
                fontFamily: "'Courier New', monospace",
                fontSize: '0.78rem',
                color: '#D1D5DB',
                resize: 'none',
                outline: 'none',
                lineHeight: '1.7',
                overflowY: 'auto',
                marginBottom: '12px',
              }}
            />

            <button
              className="btn-gradient"
              onClick={() => handleCopy(modal.prompt)}
              style={{ height: '42px', borderRadius: '10px', fontSize: '0.83rem' }}
            >
              {copied ? '✓ Copied!' : '📋 Copy Prompt'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
