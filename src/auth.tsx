import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import * as api from './api'

interface Auth {
  user: api.User | null
  setUser: (user: api.User | null) => void
}

const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<api.User | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')

  useEffect(() => {
    let active = true
    api.fetchMe().then(
      (me) => {
        if (!active) return
        setUser(me)
        setState('ready')
      },
      () => active && setState('failed'),
    )
    return () => {
      active = false
    }
  }, [])

  if (state === 'loading') return null
  if (state === 'failed') {
    return (
      <main className="notice" role="alert">
        <h1>无法连接到服务</h1>
        <p>登录状态读取失败，请确认网络正常后重试。</p>
        <button type="button" className="button" onClick={() => location.reload()}>
          重新加载
        </button>
      </main>
    )
  }
  return <AuthContext value={{ user, setUser }}>{children}</AuthContext>
}

export function useAuth(): Auth {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth must be used inside AuthProvider')
  return auth
}
