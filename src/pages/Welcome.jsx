import { Link } from 'react-router-dom'

function Welcome() {
  return (
    <div>
      <h1>Untitled Form</h1>
      <p style={{ color: 'var(--muted)', marginTop: 8 }}>Fill out the questions below.</p>
      <div style={{ marginTop: 16, display: 'grid', gap: 8 }}>
        <Link to="/questions">
          <button className="btn-primary" style={{ width: '100%' }}>Start</button>
        </Link>
      </div>
    </div>
  )
}

export default Welcome


