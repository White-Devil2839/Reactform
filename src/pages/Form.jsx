import { useState } from 'react'

function Field({ index, label, required, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>{index}. {label} {required && <span style={{ color: '#c50f1f' }}>*</span>}</div>
      {children}
    </div>
  )
}

function Radio({ name, value, onChange, label }) {
  const id = `${name}-${value}`
  return (
    <label htmlFor={id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--muted)' }}>
      <input id={id} type="radio" name={name} value={value} onChange={() => onChange(value)} />
      {label}
    </label>
  )
}

export default function Form() {
  const [values, setValues] = useState({
    name: '',
    reactSkill: '',
    resume: '',
    github: '',
    hosted: '',
    contact: '',
    email: '',
    htmlcssjs: '',
    node: false,
    reactnative: false,
  })
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }))
    validateField(field, value)
  }

  function normalizeUrlMaybe(value) {
    if (!value) return ''
    const trimmed = value.trim()
    const withScheme = /^(https?:)?\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    return withScheme
  }

  function isValidUrl(value) {
    try { new URL(value); return true } catch { return false }
  }

  function validate() {
    const e = {}
    const required = ['name', 'resume', 'github', 'hosted', 'contact', 'email']
    required.forEach((k) => { if (!values[k]?.trim()) e[k] = 'Required' })
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Enter a valid email'
    // phone: 10-15 digits
    if (values.contact && !/^\d{10,15}$/.test(values.contact)) e.contact = 'Enter 10–15 digits'
    // urls
    ;['resume','github','hosted'].forEach((k) => {
      const v = values[k]
      if (v) {
        const normalized = normalizeUrlMaybe(v)
        if (!isValidUrl(normalized)) e[k] = 'Enter a valid URL'
      }
    })
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateField(field, rawValue) {
    const value = (rawValue ?? values[field] ?? '').toString()
    setErrors((prev) => {
      const next = { ...prev }
      const set = (msg) => { if (msg) next[field] = msg; else delete next[field] }
      switch (field) {
        case 'name':
          set(value.trim() ? '' : 'Required')
          break
        case 'email':
          if (!value.trim()) set('Required')
          else set(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter a valid email')
          break
        case 'contact':
          if (!value.trim()) set('Required')
          else set(/^\d{10,15}$/.test(value) ? '' : 'Enter 10–15 digits')
          break
        case 'resume':
        case 'github':
        case 'hosted':
          if (!value.trim()) set('Required')
          else set(isValidUrl(normalizeUrlMaybe(value)) ? '' : 'Enter a valid URL')
          break
        default:
          if (!value.trim()) delete next[field]
      }
      return next
    })
  }

  function isFormValid() {
    const required = ['name', 'resume', 'github', 'hosted', 'contact', 'email']
    for (const k of required) {
      if (!values[k]?.trim()) return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return false
    if (!/^\d{10,15}$/.test(values.contact)) return false
    for (const k of ['resume','github','hosted']) {
      if (!isValidUrl(normalizeUrlMaybe(values[k]))) return false
    }
    return Object.keys(errors).length === 0
  }

  function submit(e) {
    e.preventDefault()
    if (!validate()) return
    const payload = {
      ...values,
      resume: normalizeUrlMaybe(values.resume),
      github: normalizeUrlMaybe(values.github),
      hosted: normalizeUrlMaybe(values.hosted),
      name: values.name.trim(),
      email: values.email.trim(),
    }
    alert('Submitted!')
    console.log('Form payload', payload)
  }

  const input = (key, placeholder="Enter your answer", props={}) => (
    <input
      value={values[key]}
      onChange={(e) => update(key, e.target.value)}
      placeholder={placeholder}
      {...props}
      style={{
        width: '100%', height: 36, borderRadius: 4, border: `1px solid ${errors[key] ? '#c50f1f' : 'var(--border)'}`,
        background: 'white', padding: '0 10px', ...props.style
      }}
    />
  )

  function clearForm() {
    setValues({
      name: '', reactSkill: '', resume: '', github: '', hosted: '', contact: '', email: '', htmlcssjs: '', node: false, reactnative: false,
    })
    setErrors({})
  }

  return (
    <form onSubmit={submit} noValidate>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
        <button type="button" onClick={clearForm}>Clear form</button>
      </div>
      <Field index={1} label="Enter your name" required>
        {input('name')}
        {errors.name && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.name}</div>}
      </Field>

      <Field index={2} label="Rate your skills with React.Js">
        <div style={{ display: 'grid', gap: 8 }}>
          <Radio name="reactSkill" value="Excellent" label="Excellent (5/5)" onChange={(v) => update('reactSkill', v)} />
          <Radio name="reactSkill" value="Good" label="Good (4/5)" onChange={(v) => update('reactSkill', v)} />
          <Radio name="reactSkill" value="Average" label="Average (3/5)" onChange={(v) => update('reactSkill', v)} />
          <Radio name="reactSkill" value="Other" label="Other" onChange={(v) => update('reactSkill', v)} />
        </div>
      </Field>

      <Field index={3} label="Share your resume's link" required>
        {input('resume', 'https://...', { type: 'url', onBlur: () => update('resume', normalizeUrlMaybe(values.resume)) })}
        {errors.resume && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.resume}</div>}
      </Field>

      <Field index={4} label="Github Repo Link" required>
        {input('github', 'https://github.com/username/repo', { type: 'url', onBlur: () => update('github', normalizeUrlMaybe(values.github)) })}
        {errors.github && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.github}</div>}
      </Field>

      <Field index={5} label="Hosted Link of the project" required>
        {input('hosted', 'https://yourapp.com', { type: 'url', onBlur: () => update('hosted', normalizeUrlMaybe(values.hosted)) })}
        {errors.hosted && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.hosted}</div>}
      </Field>

      <Field index={6} label="Enter contact number" required>
        {input('contact', 'e.g. 9876543210', {
          type: 'tel', inputMode: 'numeric', pattern: "[0-9]{10,15}",
          onChange: (e) => update('contact', e.target.value.replace(/\D+/g, ''))
        })}
        {errors.contact && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.contact}</div>}
      </Field>

      <Field index={7} label="Enter Email" required>
        {input('email', 'example@domain.com', { type: 'email' })}
        {errors.email && <div style={{ color: '#c50f1f', fontSize: 12, marginTop: 6 }}>{errors.email}</div>}
      </Field>

      <Field index={8} label="Do you have HTML, CSS, JS experience?">
        {input('htmlcssjs')}
      </Field>

      <Field index={9} label="Do you have Node JS experience?">
        <div style={{ display: 'flex', gap: 16 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
            <input type="radio" name="node-exp" checked={values.node === true} onChange={() => update('node', true)} /> Yes
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
            <input type="radio" name="node-exp" checked={values.node === false} onChange={() => update('node', false)} /> No
          </label>
        </div>
      </Field>

      <Field index={10} label="Do you have React native/React JS experience?">
        <div style={{ display: 'flex', gap: 16 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
            <input type="radio" name="rn-exp" checked={values.reactnative === true} onChange={() => update('reactnative', true)} /> Yes
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
            <input type="radio" name="rn-exp" checked={values.reactnative === false} onChange={() => update('reactnative', false)} /> No
          </label>
        </div>
      </Field>

      <div style={{ marginTop: 10 }}>
        <button className="btn-primary" type="submit" disabled={!isFormValid()}>
          Submit
        </button>
      </div>
      <div style={{ marginTop: 12, fontSize: 10, color: 'var(--muted)' }}>Never give out your password.</div>
    </form>
  )
}


