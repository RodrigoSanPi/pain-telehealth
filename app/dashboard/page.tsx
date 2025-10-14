"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ChatInterface } from "@/components/dashboard/chat-interface"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface Session {
  id: string
  title: string
  date: string
  messages: Message[]
}

export default function DashboardPage() {
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: "1",
      title: "Lower back pain discussion",
      date: "Today",
      messages: [
        {
          id: "1",
          role: "assistant",
          content:
            "Hello! I'm your AI pain management assistant. I'm here to help you understand and manage your chronic pain. How are you feeling today?",
          timestamp: new Date(),
        },
      ],
    },
    {
      id: "2",
      title: "Medication side effects",
      date: "Yesterday",
      messages: [
        {
          id: "1",
          role: "assistant",
          content:
            "Hello! I'm your AI pain management assistant. I'm here to help you understand and manage your chronic pain. How are you feeling today?",
          timestamp: new Date(Date.now() - 86400000),
        },
        {
          id: "2",
          role: "user",
          content: "I'm experiencing some side effects from my medication.",
          timestamp: new Date(Date.now() - 86400000),
        },
        {
          id: "3",
          role: "assistant",
          content:
            "I understand your concern about medication side effects. Can you tell me more about what you're experiencing? It's important to discuss any side effects with your healthcare provider.",
          timestamp: new Date(Date.now() - 86400000),
        },
      ],
    },
    {
      id: "3",
      title: "Exercise recommendations",
      date: "2 days ago",
      messages: [
        {
          id: "1",
          role: "assistant",
          content:
            "Hello! I'm your AI pain management assistant. I'm here to help you understand and manage your chronic pain. How are you feeling today?",
          timestamp: new Date(Date.now() - 172800000),
        },
        {
          id: "2",
          role: "user",
          content: "What exercises would you recommend for chronic back pain?",
          timestamp: new Date(Date.now() - 172800000),
        },
        {
          id: "3",
          role: "assistant",
          content:
            "For chronic back pain, I recommend starting with gentle exercises like walking, swimming, or yoga. These low-impact activities can help strengthen your core and improve flexibility without putting too much stress on your back.",
          timestamp: new Date(Date.now() - 172800000),
        },
      ],
    },
  ])

  const [currentSessionId, setCurrentSessionId] = useState<string>("1")

  const currentSession = sessions.find((s) => s.id === currentSessionId) || sessions[0]

  const handleNewChat = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      title: "New conversation",
      date: "Just now",
      messages: [
        {
          id: "1",
          role: "assistant",
          content:
            "Hello! I'm your AI pain management assistant. I'm here to help you understand and manage your chronic pain. How are you feeling today?",
          timestamp: new Date(),
        },
      ],
    }
    setSessions((prev) => [newSession, ...prev])
    setCurrentSessionId(newSession.id)
  }

  const handleSessionClick = (sessionId: string) => {
    setCurrentSessionId(sessionId)
  }

  const updateSessionMessages = (sessionId: string, messages: Message[]) => {
    setSessions((prev) =>
      prev.map((session) => {
        if (session.id === sessionId) {
          // Update title based on first user message if still "New conversation"
          const firstUserMessage = messages.find((m) => m.role === "user")
          const newTitle =
            session.title === "New conversation" && firstUserMessage
              ? firstUserMessage.content.slice(0, 40) + (firstUserMessage.content.length > 40 ? "..." : "")
              : session.title

          return {
            ...session,
            title: newTitle,
            messages,
          }
        }
        return session
      }),
    )
  }

  const handleEditSession = (sessionId: string, newTitle: string) => {
    setSessions((prev) => prev.map((session) => (session.id === sessionId ? { ...session, title: newTitle } : session)))
  }

  const handleDeleteSession = (sessionId: string) => {
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== sessionId)
      // If deleting current session, switch to first available session
      if (sessionId === currentSessionId && filtered.length > 0) {
        setCurrentSessionId(filtered[0].id)
      }
      return filtered
    })
  }

  return (
    <DashboardLayout
      sessions={sessions}
      currentSessionId={currentSessionId}
      onNewChat={handleNewChat}
      onSessionClick={handleSessionClick}
      onEditSession={handleEditSession}
      onDeleteSession={handleDeleteSession}
    >
      <ChatInterface
        messages={currentSession.messages}
        onMessagesUpdate={(messages) => updateSessionMessages(currentSessionId, messages)}
      />
    </DashboardLayout>
  )
}
