import { Link } from 'react-router'
import { useAuth } from '../auth'

export function Home() {
  const { user } = useAuth()
  return (
    <section className="home">
      <h1>你好，这里是 Haris 的个人网站。</h1>
      {user ? (
        <dl>
          <div>
            <dt>当前账号</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>注册时间</dt>
            <dd>{new Date(user.createdAt).toLocaleString('zh-CN', { dateStyle: 'long', timeStyle: 'short' })}</dd>
          </div>
        </dl>
      ) : (
        <p>
          <Link to="/register" className="button">
            注册账号
          </Link>
          <Link to="/login">已有账号，直接登录</Link>
        </p>
      )}
    </section>
  )
}
