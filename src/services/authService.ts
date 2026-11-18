import type { LoginCredentials, LoginResult } from '../types/auth'

export class AuthError extends Error {}


export async function login(credentials: LoginCredentials): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 800)) 

  
  if (credentials.username === 'admin' && credentials.password === '123456') {
    return { token: 'mock-token' }
  }

  throw new AuthError('اسم المستخدم أو كلمة المرور غير صحيحة')
}