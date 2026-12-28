import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/methodology-cine.css'
import './styles/services-cine.css'
import './styles/services-mockups.css'
import './styles/theme-dark.css'
import { CybersecurityMockup } from './components/services/mockups/CybersecurityMockup'
import { CustomSoftwareMockup } from './components/services/mockups/CustomSoftwareMockup'

function Stage({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '3rem' }}>
      <p
        style={{
          font: '600 12px Inter, sans-serif',
          letterSpacing: '.08em',
          textTransform: 'uppercase',
          color: 'var(--cine-muted)',
          marginBottom: '1rem',
        }}
      >
        {label}
      </p>
      <div className="svc-cine in-view">
        <div className="svc-visuals" style={{ position: 'relative', minHeight: '26rem' }}>
          <div className="svc-visual is-active">{children}</div>
        </div>
      </div>
    </div>
  )
}

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="svc-visual-frame svc-visual-frame--mock">{children}</div>
}

createRoot(document.getElementById('root')!).render(
  <div className="mx-auto max-w-3xl px-6 py-10">
    <Stage label="Cybersecurity and Network Security">
      <Frame>
        <CybersecurityMockup />
      </Frame>
    </Stage>
    <Stage label="Custom Software Development">
      <Frame>
        <CustomSoftwareMockup />
      </Frame>
    </Stage>
  </div>
)
