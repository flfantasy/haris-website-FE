import { Link } from 'react-router'
import { login } from '../api'
import { AuthForm, Field } from './AuthForm'

export function Login() {
  return (
    <AuthForm
      title="登录"
      submitLabel="登录"
      busyLabel="正在登录…"
      onSubmit={(form) => login(String(form.get('email')), String(form.get('password')))}
      footer={
        <>
          还没有账号？<Link to="/register">注册</Link>
        </>
      }
    >
      <Field label="邮箱" name="email" type="email" autoComplete="email" />
      <Field label="密码" name="password" type="password" autoComplete="current-password" />
    </AuthForm>
  )
}
