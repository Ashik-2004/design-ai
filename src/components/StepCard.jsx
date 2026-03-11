export default function StepCard({
  id,
  stepNumber,
  title,
  subtitle,
  isActive,
  isComplete,
  isLocked,
  children,
  onExpand,
}) {
  const base = {
    borderRadius: '16px',
    marginBottom: '12px',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    fontFamily: "'Inter', sans-serif",
  }

  if (isActive) {
    Object.assign(base, {
      border: '1px solid rgba(124,58,237,0.3)',
      boxShadow: '0 0 40px rgba(124,58,237,0.07), 0 1px 0 rgba(255,255,255,0.03) inset',
      background: 'rgba(255,255,255,0.035)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      padding: '28px',
    })
  } else if (isComplete) {
    Object.assign(base, {
      border: '1px solid rgba(16,185,129,0.2)',
      background: 'rgba(16,185,129,0.03)',
      padding: '18px 24px',
      cursor: 'pointer',
    })
  } else if (isLocked) {
    Object.assign(base, {
      opacity: 0.3,
      pointerEvents: 'none',
      border: '1px solid rgba(255,255,255,0.05)',
      background: 'rgba(255,255,255,0.015)',
      padding: '28px',
    })
  }

  /* ── Completed (collapsed) view ── */
  if (isComplete) {
    return (
      <div id={id} style={base} onClick={onExpand}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              background: '#7C3AED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.65rem',
              color: 'white',
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: '0 0 8px rgba(124,58,237,0.4)',
            }}>
              {stepNumber}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#F9FAFB', letterSpacing: '-0.01em' }}>
                {title}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: '1px' }}>
                {subtitle}
              </div>
            </div>
          </div>
          <span style={{
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.25)',
            color: '#10B981',
            padding: '3px 12px',
            borderRadius: '999px',
            fontSize: '0.68rem',
            fontWeight: 600,
            fontFamily: "'Inter', sans-serif",
            letterSpacing: '0.02em',
          }}>
            ✓ Complete
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      id={id}
      style={base}
      className={!isActive && !isComplete && !isLocked ? 'step-card-unlock' : ''}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: isActive ? '24px' : '0',
      }}>
        <div style={{
          width: '26px',
          height: '26px',
          borderRadius: '50%',
          background: isActive
            ? 'linear-gradient(135deg, #7C3AED, #A855F7)'
            : 'rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.68rem',
          color: isActive ? 'white' : '#6B7280',
          fontWeight: 700,
          flexShrink: 0,
          boxShadow: isActive ? '0 0 12px rgba(124,58,237,0.5)' : 'none',
          transition: 'all 0.3s',
        }}>
          {stepNumber}
        </div>
        <div>
          <div style={{
            fontWeight: 600,
            fontSize: '0.95rem',
            color: isActive ? '#F9FAFB' : '#6B7280',
            letterSpacing: '-0.01em',
            transition: 'color 0.3s',
          }}>
            {title}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: '1px' }}>
            {subtitle}
          </div>
        </div>
        {isLocked && (
          <span style={{
            marginLeft: 'auto',
            fontSize: '0.68rem',
            color: '#6B7280',
            fontFamily: "'Inter', sans-serif",
          }}>
            🔒 Locked
          </span>
        )}
      </div>

      {isActive && children}
      {isLocked && (
        <div style={{
          marginTop: '10px',
          height: '48px',
          background: 'rgba(255,255,255,0.02)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>
            Complete previous steps to unlock
          </span>
        </div>
      )}
    </div>
  )
}
