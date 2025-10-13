// Mock authentication utilities
// In production, replace with real auth (NextAuth, Supabase, etc.)

export interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin"
}

export function getCurrentUser(): User | null {
  // Mock user - in production, get from session/JWT
  if (typeof window === "undefined") return null

  const userStr = localStorage.getItem("current_user")
  return userStr ? JSON.parse(userStr) : null
}

export function login(email: string, password: string): User {
  // Mock login - in production, validate credentials
  const user: User = {
    id: "1",
    email,
    name: email.split("@")[0],
    role: email.includes("admin") ? "admin" : "user",
  }

  localStorage.setItem("current_user", JSON.stringify(user))
  return user
}

export function loginWithGoogle(): Promise<User> {
  // Mock Google OAuth - in production, use OAuth provider
  return new Promise((resolve) => {
    setTimeout(() => {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: "user@gmail.com",
        name: "Google User",
        role: "user",
      }
      localStorage.setItem("current_user", JSON.stringify(user))
      resolve(user)
    }, 1000)
  })
}

export function logout(): void {
  localStorage.removeItem("current_user")
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}

export function isAdmin(): boolean {
  const user = getCurrentUser()
  return user?.role === "admin"
}

export function requestPasswordReset(email: string): Promise<void> {
  // Mock password reset - in production, send reset email
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Password reset email sent to ${email}`)
      resolve()
    }, 1000)
  })
}

export function resetPassword(token: string, newPassword: string): Promise<void> {
  // Mock password reset - in production, validate token and update password
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Password reset with token ${token}`)
      resolve()
    }, 1000)
  })
}
