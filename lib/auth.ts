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
