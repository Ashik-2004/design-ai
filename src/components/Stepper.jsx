const STEP_NAMES = [
  'Your Idea',
  'PRD & Stack',
  'Design Style',
  'Color Palette',
  'Extra Options',
  'Final Prompt',
]

export default function Stepper({ currentStep }) {
  return (
    <>
      {/* Desktop Stepper */}
      <div
        style={{
          padding: '0 40px',
          height: '56px',
          background: 'rgba(5,5,8,0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          alignItems: 'center',
          userSelect: 'none',
        }}
        className="hidden-mobile-stepper"
      >
        {STEP_NAMES.map((name, idx) => {
          const step = idx + 1
          const isComplete = currentStep > step
          const isCurrent  = currentStep === step
          const isLocked   = currentStep < step

          return (
            <div
              key={step}
              style={{
                display: 'flex',
                alignItems: 'center',
                flex: step < STEP_NAMES.length ? 1 : 0,
              }}
            >
              {/* Step Item */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                {/* Circle */}
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  fontFamily: "'Inter', sans-serif",
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                  ...(isComplete ? {
                    background: '#7C3AED',
                    color: 'white',
                    boxShadow: '0 0 12px rgba(124,58,237,0.5)',
                  } : isCurrent ? {
                    background: 'transparent',
                    border: '1.5px solid #7C3AED',
                    color: '#A78BFA',
                    animation: 'pulse-glow 2s ease-in-out infinite',
                  } : {
                    background: 'rgba(255,255,255,0.05)',
                    color: '#6B7280',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }),
                }}>
                  {isComplete ? '✓' : step}
                </div>

                {/* Label */}
                <span style={{
                  fontSize: '0.62rem',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: isComplete || isCurrent ? 600 : 400,
                  color: isComplete ? '#A78BFA' : isCurrent ? '#F9FAFB' : '#6B7280',
                  whiteSpace: 'nowrap',
                  letterSpacing: '-0.01em',
                  transition: 'color 0.3s',
                }}>
                  {name}
                </span>
              </div>

              {/* Connector */}
              {step < STEP_NAMES.length && (
                <div style={{
                  flex: 1,
                  height: '1px',
                  margin: '0 8px',
                  marginBottom: '16px',
                  background: isComplete
                    ? 'linear-gradient(90deg, #7C3AED, rgba(124,58,237,0.5))'
                    : 'rgba(255,255,255,0.06)',
                  transition: 'background 0.4s ease',
                }} />
              )}
            </div>
          )
        })}
      </div>

      {/* Mobile Stepper */}
      <div
        style={{
          padding: '10px 24px',
          background: 'rgba(5,5,8,0.8)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center',
          display: 'none',
        }}
        className="show-mobile-stepper"
      >
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.8rem',
          color: '#9CA3AF',
        }}>
          Step {currentStep} of 6 —{' '}
          <span style={{ color: '#F9FAFB', fontWeight: 600 }}>
            {STEP_NAMES[currentStep - 1]}
          </span>
        </span>
      </div>
    </>
  )
}
