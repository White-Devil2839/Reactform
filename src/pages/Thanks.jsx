import { Link } from 'react-router-dom'

function Thanks() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Thanks!</h1>
      <p style={{ color: 'var(--muted)', marginTop: 8 }}>Your response has been recorded.</p>
      <div style={{ marginTop: 16 }}>
        <Link to="/"><button>Back to Home</button></Link>
      </div>
    </div>
  )
}

export default Thanks


