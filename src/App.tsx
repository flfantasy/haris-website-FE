import { useState } from 'react'
import { Link, Navigate, Outlet, Route, Routes } from 'react-router'
import * as api from './api'
import { useAuth } from './auth'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Register } from './pages/Register'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route element={<GuestOnly />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

function Layout() {
  const { user, setUser } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleLogout() {
    setBusy(true)
    setError('')
    try {
      await api.logout()
      setUser(null)
    } catch {
      setError('退出失败，请重试。')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <header className="site-header">
        <Link to="/" className="wordmark">
          Haris
        </Link>
        <nav aria-label="账号">
          {user ? (
            <>
              {error && <span role="alert" className="error">{error}</span>}
              <button type="button" className="link" onClick={handleLogout} disabled={busy}>
                退出登录
              </button>
            </>
          ) : (
            <>
              <Link to="/login">登录</Link>
              <Link to="/register">注册</Link>
            </>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

function GuestOnly() {
  return useAuth().user ? <Navigate to="/" replace /> : <Outlet />
}

function NotFound() {
  return (
    <section className="notice">
      <h1>页面不存在</h1>
      <p>链接可能有误，或页面已移除。</p>
      <Link to="/">返回首页</Link>
    </section>
  )
}
