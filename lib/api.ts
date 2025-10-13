// API helper functions for Pain Telehealth AI

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "https://api.example.com"

export interface ChatSession {
  session_id: string
  user_id: string
  created_at: string
}

export interface ChatMessage {
  message_id: string
  session_id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export interface TreatmentCard {
  id: string
  title: string
  description: string
  category: string
  created_at: string
  updated_at: string
}

export interface SystemStats {
  total_users: number
  active_sessions: number
  treatment_cards: number
  kb_entries: number
}

// Chat API
export async function startChatSession(userId: string): Promise<ChatSession> {
  const response = await fetch(`${API_BASE}/chat/start_session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId }),
  })

  if (!response.ok) {
    throw new Error("Failed to start chat session")
  }

  return response.json()
}

export async function sendChatMessage(sessionId: string, message: string): Promise<ChatMessage> {
  const response = await fetch(`${API_BASE}/chat/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, message }),
  })

  if (!response.ok) {
    throw new Error("Failed to send message")
  }

  return response.json()
}

// Admin API
export async function getSystemStats(): Promise<SystemStats> {
  const response = await fetch(`${API_BASE}/admin/stats`, {
    headers: { "Content-Type": "application/json" },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch system stats")
  }

  return response.json()
}

export async function getTreatmentCards(): Promise<TreatmentCard[]> {
  const response = await fetch(`${API_BASE}/admin/treatment-cards`, {
    headers: { "Content-Type": "application/json" },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch treatment cards")
  }

  return response.json()
}

export async function createTreatmentCard(
  data: Omit<TreatmentCard, "id" | "created_at" | "updated_at">,
): Promise<TreatmentCard> {
  const response = await fetch(`${API_BASE}/admin/treatment-cards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to create treatment card")
  }

  return response.json()
}

export async function updateTreatmentCard(id: string, data: Partial<TreatmentCard>): Promise<TreatmentCard> {
  const response = await fetch(`${API_BASE}/admin/treatment-cards/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error("Failed to update treatment card")
  }

  return response.json()
}

export async function deleteTreatmentCard(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/admin/treatment-cards/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete treatment card")
  }
}
