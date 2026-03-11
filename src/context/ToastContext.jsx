import { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, onRemove }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    }}>
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  )
}

const TYPE_CONFIG = {
  success: { color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  error:   { color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
  warning: { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
  info:    { color: '#7C3AED', bg: 'rgba(124,58,237,0.12)' },
}

function ToastItem({ toast, onRemove }) {
  const cfg = TYPE_CONFIG[toast.type] || TYPE_CONFIG.info

  return (
    <div
      onClick={() => onRemove(toast.id)}
      style={{
        background: '#0d0d18',
        border: '1px solid rgba(255,255,255,0.07)',
        borderLeft: `3px solid ${cfg.color}`,
        borderRadius: '10px',
        padding: '11px 16px',
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.82rem',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
        minWidth: '260px',
        cursor: 'pointer',
        animation: 'slideInRight 0.3s ease-out forwards',
        color: '#F9FAFB',
        userSelect: 'none',
      }}
    >
      <span style={{
        width: '7px',
        height: '7px',
        borderRadius: '50%',
        background: cfg.color,
        flexShrink: 0,
        boxShadow: `0 0 6px ${cfg.color}`,
      }} />
      <span style={{ flex: 1 }}>{toast.message}</span>
    </div>
  )
}
