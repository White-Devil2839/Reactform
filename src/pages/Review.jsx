import { useLocation, useNavigate, Link } from 'react-router-dom'

function Review() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const values = state || { name: '', email: '', role: '' }

  function submit() {
    navigate('/thanks')
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <h1>Review your answers</h1>
      <div style={row}><strong>Name:</strong> <span>{values.name || '—'}</span></div>
      <div style={row}><strong>Email:</strong> <span>{values.email || '—'}</span></div>
      <div style={row}><strong>Role:</strong> <span>{values.role || '—'}</span></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <Link to="/questions"><button>Edit</button></Link>
        <button className="btn-primary" onClick={submit}>Submit</button>
      </div>
    </div>
  )
}

const row = { display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }

export default Review


