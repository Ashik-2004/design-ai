import { useState } from 'react'
import './App.css'
import { ToastProvider } from './context/ToastContext'
import Header from './components/Header'
import Stepper from './components/Stepper'
import StepCard from './components/StepCard'
import HistorySidebar from './components/HistorySidebar'
import Step1Idea from './components/steps/Step1Idea'
import Step2PRD from './components/steps/Step2PRD'
import Step3Style from './components/steps/Step3Style'
import Step4Color from './components/steps/Step4Color'
import Step5Options from './components/steps/Step5Options'
import Step6Final from './components/steps/Step6Final'

function scrollToStep(n) {
  setTimeout(() => {
    const el = document.getElementById(`step-${n}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 100)
}

function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [idea, setIdea] = useState('')
  const [prd, setPrd] = useState(null)
  const [style, setStyle] = useState(null)
  const [color, setColor] = useState(null)
  const [options, setOptions] = useState(null)

  // Track which steps were ever unlocked (so we can re-expand them)
  const [maxStep, setMaxStep] = useState(1)

  const advanceTo = (n) => {
    setCurrentStep(n)
    if (n > maxStep) setMaxStep(n)
    scrollToStep(n)
  }

  const handleStep1 = (ideaText) => {
    setIdea(ideaText)
    // Reset downstream state if re-doing step 1
    setPrd(null)
    setStyle(null)
    setColor(null)
    setOptions(null)
    advanceTo(2)
  }

  const handleStep2 = (prdData) => {
    setPrd(prdData)
    setStyle(null)
    setColor(null)
    setOptions(null)
    advanceTo(3)
  }

  const handleStep3 = (styleData) => {
    setStyle(styleData)
    setColor(null)
    setOptions(null)
    advanceTo(4)
  }

  const handleStep4 = (colorData) => {
    setColor(colorData)
    setOptions(null)
    advanceTo(5)
  }

  const handleStep5 = (optionsData) => {
    setOptions(optionsData)
    advanceTo(6)
  }

  const handleRestart = () => {
    setIdea('')
    setPrd(null)
    setStyle(null)
    setColor(null)
    setOptions(null)
    setCurrentStep(1)
    setMaxStep(1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <ToastProvider>
      <div style={{ minHeight: '100vh', background: '#050508' }}>
        <Header />
        <Stepper currentStep={currentStep} />

        <main style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '24px',
          position: 'relative',
        }}>

          {/* Hero — shown only at Step 1 */}
          {currentStep === 1 && (
            <div style={{
              textAlign: 'center',
              padding: '48px 0 36px',
              animation: 'fadeSlideIn 0.5s ease-out forwards',
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(124,58,237,0.1)',
                border: '1px solid rgba(124,58,237,0.22)',
                borderRadius: '999px',
                padding: '5px 16px',
                marginBottom: '20px',
              }}>
                <span style={{ fontSize: '0.68rem', color: '#A78BFA', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: "'Inter', sans-serif" }}>
                  ✦ AI Prompt Generator for Vibe Coders
                </span>
              </div>
              <h1 style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.04em',
                marginBottom: '16px',
                background: 'linear-gradient(135deg, #F9FAFB 20%, #A78BFA 60%, #C084FC)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Turn your idea into a<br />production-ready prompt
              </h1>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                color: '#9CA3AF',
                fontSize: '0.98rem',
                maxWidth: '500px',
                margin: '0 auto 28px',
                lineHeight: 1.75,
                fontWeight: 400,
              }}>
                6 guided steps to generate a complete PRD, choose your design system, and produce a prompt that builds your entire app in one shot.
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '24px',
                flexWrap: 'wrap',
              }}>
                {[
                  { label: '💜 Lovable', color: '#A78BFA' },
                  { label: '⚡ Bolt.new', color: '#F59E0B' },
                  { label: '▲ v0.dev',   color: '#E5E7EB' },
                  { label: '🤖 Claude',  color: '#C084FC' },
                  { label: '🌀 Cursor',  color: '#10B981' },
                ].map(({ label, color }) => (
                  <span key={label} style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.78rem',
                    color,
                    opacity: 0.7,
                    fontWeight: 500,
                  }}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Step 1 */}
          <StepCard
            id="step-1"
            stepNumber={1}
            title="Your Idea"
            subtitle="What do you want to build?"
            isActive={currentStep === 1}
            isComplete={currentStep > 1}
            isLocked={false}
            onExpand={() => setCurrentStep(1)}
          >
            <Step1Idea onComplete={handleStep1} />
          </StepCard>

          {/* Step 2 */}
          <StepCard
            id="step-2"
            stepNumber={2}
            title="PRD & Tech Stack"
            subtitle="AI analyses your idea"
            isActive={currentStep === 2}
            isComplete={currentStep > 2}
            isLocked={maxStep < 2}
            onExpand={() => maxStep >= 2 && setCurrentStep(2)}
          >
            {maxStep >= 2 && (
              <Step2PRD key={idea} idea={idea} onComplete={handleStep2} />
            )}
          </StepCard>

          {/* Step 3 */}
          <StepCard
            id="step-3"
            stepNumber={3}
            title="Design Style"
            subtitle="Pick your visual inspiration"
            isActive={currentStep === 3}
            isComplete={currentStep > 3}
            isLocked={maxStep < 3}
            onExpand={() => maxStep >= 3 && setCurrentStep(3)}
          >
            <Step3Style onComplete={handleStep3} />
          </StepCard>

          {/* Step 4 */}
          <StepCard
            id="step-4"
            stepNumber={4}
            title="Color Palette"
            subtitle="Set the mood and brand feel"
            isActive={currentStep === 4}
            isComplete={currentStep > 4}
            isLocked={maxStep < 4}
            onExpand={() => maxStep >= 4 && setCurrentStep(4)}
          >
            <Step4Color onComplete={handleStep4} />
          </StepCard>

          {/* Step 5 */}
          <StepCard
            id="step-5"
            stepNumber={5}
            title="Extra Options"
            subtitle="Fine-tune your build"
            isActive={currentStep === 5}
            isComplete={currentStep > 5}
            isLocked={maxStep < 5}
            onExpand={() => maxStep >= 5 && setCurrentStep(5)}
          >
            <Step5Options onComplete={handleStep5} />
          </StepCard>

          {/* Step 6 */}
          <StepCard
            id="step-6"
            stepNumber={6}
            title="Final Prompt"
            subtitle="Your complete build prompt"
            isActive={currentStep === 6}
            isComplete={false}
            isLocked={maxStep < 6}
          >
            {currentStep === 6 && (
              <Step6Final
                key={`${idea}-${prd?.appName}-${style?.id}-${color?.id}`}
                idea={idea}
                prd={prd}
                style={style}
                color={color}
                options={options}
                onRestart={handleRestart}
              />
            )}
          </StepCard>

        </main>

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          padding: '40px 24px 60px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          marginTop: '20px',
        }}>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: '0.95rem',
            background: 'linear-gradient(135deg, #A78BFA, #7C3AED)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '8px',
          }}>
            VibePrompt ✦
          </div>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.78rem',
            color: '#8888a8',
          }}>
            Built for builders. Powered by{' '}
            <a href="https://console.groq.com" target="_blank" rel="noreferrer" style={{ color: '#a78bfa', textDecoration: 'none' }}>
              Groq
            </a>
            {' '}— ultra-fast AI inference.
          </p>
        </footer>

        <HistorySidebar />
      </div>
    </ToastProvider>
  )
}

export default App
