import { useState, type FormEvent, type ReactNode } from 'react'
import type { User } from '../api'
import { useAuth } from '../auth'

interface Props {
  title: string
  submitLabel: string
  busyLabel: string
  onSubmit: (form: FormData) => Promise<User>
  children: ReactNode
  footer: ReactNode
}

export function AuthForm({ title, submitLabel, busyLabel, onSubmit, children, footer }: Props) {
  const { setUser } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      // GuestOnly redirects to the home page once the user is set.
      setUser(await onSubmit(form))
    } catch (err) {
      setError(err instanceof Error ? err.message : '提交失败，请重试。')
      setBusy(false)
    }
  }

  return (
    <section className="auth">
      <h1>{title}</h1>
      <form onSubmit={handleSubmit}>
        {children}
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button type="submit" className="button" disabled={busy}>
          {busy ? busyLabel : submitLabel}
        </button>
      </form>
      <p className="muted">{footer}</p>
    </section>
  )
}

interface FieldProps {
  label: string
  name: string
  type: 'email' | 'password'
  autoComplete: string
  hint?: string
}

export function Field({ label, name, type, autoComplete, hint }: FieldProps) {
  const hintId = hint && `${name}-hint`
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} aria-describedby={hintId} required />
      {hint && (
        <small id={hintId} className="muted">
          {hint}
        </small>
      )}
    </div>
  )
}
