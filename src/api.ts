export interface User {
  id: string
  email: string
  createdAt: string
}

const messages: Record<string, string> = {
  invalid_email: '邮箱格式不正确，请检查后重试。',
  invalid_password: '密码至少 8 个字符，最多 72 字节。',
  invalid_credentials: '邮箱或密码错误。',
  email_taken: '该邮箱已注册，请直接登录。',
}
const fallbackMessage = '服务暂时不可用，请稍后重试。'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, code?: string) {
    super((code && messages[code]) || fallbackMessage)
    this.status = status
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0)
  }
  // Proxies may answer with a non-JSON body when the backend is down.
  const data = res.status === 204 ? undefined : await res.json().catch(() => undefined)
  if (!res.ok) throw new ApiError(res.status, data?.error?.code)
  return data as T
}

export const register = (email: string, password: string) =>
  request<User>('POST', '/api/auth/register', { email, password })

export const login = (email: string, password: string) =>
  request<User>('POST', '/api/auth/login', { email, password })

export const logout = () => request<void>('POST', '/api/auth/logout')

/** Returns null when nobody is logged in. */
export async function fetchMe(): Promise<User | null> {
  try {
    return await request<User>('GET', '/api/me')
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) return null
    throw err
  }
}
