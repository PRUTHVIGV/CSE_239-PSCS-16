import React from 'react'
import ReactDOM from 'react-dom/client'

// Don't import CSS yet - might be blocking
// import './index.css'

console.log('✅ main.jsx loaded')
console.log('✅ React:', React)
console.log('✅ ReactDOM:', ReactDOM)

// Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('❌ Error caught by boundary:', error)
    console.error('❌ Error info:', errorInfo)
    this.setState({ errorInfo })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: '#dc2626',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          fontFamily: 'Arial, sans-serif',
          zIndex: 99999
        }}>
          <div style={{ maxWidth: '800px', background: 'rgba(0,0,0,0.7)', padding: '2rem', borderRadius: '10px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚠️ Application Error</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 'bold' }}>
              {this.state.error?.message || 'Unknown error occurred'}
            </p>
            {this.state.error?.stack && (
              <details style={{ marginTop: '1rem' }}>
                <summary style={{ cursor: 'pointer', marginBottom: '0.5rem', fontSize: '1rem' }}>
                  Click to see error details
                </summary>
                <pre style={{
                  background: 'rgba(0,0,0,0.5)',
                  padding: '1rem',
                  borderRadius: '5px',
                  overflow: 'auto',
                  fontSize: '0.75rem',
                  maxHeight: '400px',
                  color: '#fbbf24'
                }}>
                  {this.state.error.stack}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
            <button
              onClick={() => window.location.reload()}
              style={{
                background: 'white',
                color: '#dc2626',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                marginTop: '1.5rem'
              }}
            >
              🔄 Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

// Loading screen
function LoadingScreen({ message }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      zIndex: 99998
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '6px solid rgba(255,255,255,0.3)',
          borderTop: '6px solid white',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 20px'
        }}></div>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>CarrerVault</h1>
        <p style={{ fontSize: '1.2rem' }}>{message || 'Loading...'}</p>
      </div>
    </div>
  )
}

// Add spin animation
const style = document.createElement('style')
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`
document.head.appendChild(style)

// Root component with step-by-step loading
function Root() {
  const [status, setStatus] = React.useState('loading')
  const [error, setError] = React.useState(null)
  const [isAuthed, setIsAuthed] = React.useState(false)
  const [App, setApp] = React.useState(null)
  const [AuthGate, setAuthGate] = React.useState(null)

  React.useEffect(() => {
    async function loadApp() {
      try {
        console.log('📦 Step 1: Loading App component...')
        setStatus('Loading App component...')
        const AppModule = await import('./App.jsx')
        setApp(() => AppModule.default)
        console.log('✅ App component loaded')

        console.log('📦 Step 2: Loading AuthGate component...')
        setStatus('Loading AuthGate component...')
        const AuthGateModule = await import('./components/AuthGate.jsx')
        setAuthGate(() => AuthGateModule.default)
        console.log('✅ AuthGate component loaded')

        console.log('📦 Step 3: Loading CSS...')
        setStatus('Loading styles...')
        await import('./index.css')
        console.log('✅ CSS loaded')

        console.log('📦 Step 4: Checking authentication...')
        setStatus('Checking authentication...')
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            const auth = localStorage.getItem('cv_auth_user')
            setIsAuthed(!!auth)
            console.log('✅ Auth check complete, isAuthed:', !!auth)
          }
        } catch (e) {
          console.warn('⚠️ localStorage not available')
        }

        console.log('✅ All components loaded successfully!')
        setStatus('ready')
      } catch (err) {
        console.error('❌ Error loading components:', err)
        setError(err)
        setStatus('error')
      }
    }

    loadApp()
  }, [])

  const handleAuthed = React.useCallback(() => {
    console.log('✅ Authentication successful')
    setIsAuthed(true)
  }, [])

  if (status === 'error') {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: '#dc2626',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'Arial, sans-serif',
        zIndex: 99999
      }}>
        <div style={{ textAlign: 'center', maxWidth: '600px' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>❌ Failed to Load Application</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{error?.message}</p>
          <details style={{ marginTop: '1rem', textAlign: 'left' }}>
            <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>Error Details</summary>
            <pre style={{
              background: 'rgba(0,0,0,0.5)',
              padding: '1rem',
              borderRadius: '5px',
              overflow: 'auto',
              fontSize: '0.8rem',
              maxHeight: '300px'
            }}>
              {error?.stack}
            </pre>
          </details>
          <button
            onClick={() => window.location.reload()}
            style={{
              background: 'white',
              color: '#dc2626',
              padding: '1rem 2rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              marginTop: '1.5rem'
            }}
          >
            🔄 Reload Page
          </button>
        </div>
      </div>
    )
  }

  if (status !== 'ready' || !App || !AuthGate) {
    return <LoadingScreen message={status} />
  }

  if (!isAuthed) {
    return (
      <ErrorBoundary>
        <AuthGate onAuthenticated={handleAuthed} />
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  )
}

// Mount React
console.log('🚀 Mounting React app...')
const rootElement = document.getElementById('root')
if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement)
    root.render(
      <React.StrictMode>
        <Root />
      </React.StrictMode>
    )
    console.log('✅ React app mounted successfully')
  } catch (error) {
    console.error('❌ Failed to mount React:', error)
    rootElement.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: #dc2626;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: Arial, sans-serif;
        padding: 2rem;
      ">
        <div style="text-align: center;">
          <h1 style="font-size: 2rem; margin-bottom: 1rem;">❌ Failed to Mount React</h1>
          <p style="font-size: 1.2rem; margin-bottom: 1rem;">${error.message}</p>
          <button onclick="window.location.reload()" style="
            background: white;
            color: #dc2626;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            border: none;
            cursor: pointer;
            font-size: 1.1rem;
            font-weight: bold;
          ">🔄 Reload Page</button>
        </div>
      </div>
    `
  }
} else {
  console.error('❌ Root element not found!')
  document.body.innerHTML = `
    <div style="
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: #dc2626;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: Arial, sans-serif;
    ">
      <h1>❌ Root element #root not found!</h1>
    </div>
  `
}
