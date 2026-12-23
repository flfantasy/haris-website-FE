import { Link } from 'react-router'
import { register } from '../api'
import { AuthForm, Field } from './AuthForm'

async function submit(form: FormData) {
  const password = String(form.get('password'))
  if (password !== form.get('confirm')) throw new Error('两次输入的密码不一致。')
  // The backend enforces the length rules.
  return register(String(form.get('email')), password)
}

export function Register() {
  return (
    <AuthForm
      title="注册"
      submitLabel="注册"
      busyLabel="正在注册…"
      onSubmit={submit}
      footer={
        <>
          已有账号？<Link to="/login">登录</Link>
        </>
      }
    >
      <Field label="邮箱" name="email" type="email" autoComplete="email" />
      <Field label="密码" name="password" type="password" autoComplete="new-password" hint="至少 8 个字符" />
      <Field label="确认密码" name="confirm" type="password" autoComplete="new-password" />
    </AuthForm>
  )
}
