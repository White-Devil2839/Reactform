import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Questions() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', role: '' })
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Name is required'
    if (!values.email.trim()) nextErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email'
    if (!values.role) nextErrors.role = 'Select a role'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function next() {
    if (!validate()) return
    navigate('/review', { state: values })
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div>
        <label style={{ fontWeight: 600 }}>Name <span style={{ color: '#c50f1f' }}>*</span></label>
        <input value={values.name} onChange={(e) => update('name', e.target.value)} placeholder="Your answer" style={{...inputStyle, borderColor: errors.name ? '#c50f1f' : 'var(--border)'}} />
        {errors.name && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.name}</div>}
      </div>
      <div>
        <label style={{ fontWeight: 600 }}>Email <span style={{ color: '#c50f1f' }}>*</span></label>
        <input value={values.email} onChange={(e) => update('email', e.target.value)} placeholder="example@domain.com" style={{...inputStyle, borderColor: errors.email ? '#c50f1f' : 'var(--border)'}} />
        {errors.email && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.email}</div>}
      </div>
      <div>
        <label style={{ fontWeight: 600 }}>Role <span style={{ color: '#c50f1f' }}>*</span></label>
        <select value={values.role} onChange={(e) => update('role', e.target.value)} style={{...selectStyle, borderColor: errors.role ? '#c50f1f' : 'var(--border)'}}>
          <option value="">Select</option>
          <option value="Student">Student</option>
          <option value="Professional">Professional</option>
        </select>
        {errors.role && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.role}</div>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button onClick={next} className="btn-primary">Next</button>
      </div>
    </div>
  )
}

const inputStyle = {
  marginTop: 8,
  width: '100%',
  height: 40,
  borderRadius: 6,
  border: '1px solid var(--border)',
  padding: '0 12px',
  background: 'var(--surface)'
}

const selectStyle = {
  ...inputStyle
}

export default Questions


