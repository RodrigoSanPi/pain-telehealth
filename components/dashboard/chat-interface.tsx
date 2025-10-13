"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Paperclip, AlertCircle } from "lucide-react"
import { ChatBubble } from "@/components/dashboard/chat-bubble"
import { useToast } from "@/hooks/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your AI pain management assistant. I'm here to help you understand and manage your chronic pain. How are you feeling today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Simulate API call with mock response
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Thank you for sharing that information. Based on what you've told me, I can provide some insights and recommendations. 

Pain management is a complex process that requires a personalized approach. Here are some evidence-based strategies that might help:

1. **Movement and Exercise**: Gentle, regular movement can help reduce pain over time. Consider low-impact activities like walking, swimming, or yoga.

2. **Pain Tracking**: Keep a journal of your pain levels, triggers, and what helps. This data can be valuable for both you and your healthcare provider.

3. **Stress Management**: Chronic pain and stress often create a cycle. Techniques like deep breathing, meditation, or progressive muscle relaxation can help.

Would you like me to elaborate on any of these strategies, or would you prefer to discuss something else about your pain management?`,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        {isLoading && (
          <ChatBubble
            message={{
              id: "loading",
              role: "assistant",
              content: "",
              timestamp: new Date(),
            }}
            isLoading
          />
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Disclaimer */}
      <div className="px-4 pb-2">
        <Alert className="bg-muted/50 border-border/50">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            AI responses are educational and not medical advice. Always consult your healthcare provider for medical
            decisions.
          </AlertDescription>
        </Alert>
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-border bg-card/50 backdrop-blur">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="shrink-0 bg-transparent">
            <Paperclip className="h-4 w-4" />
            <span className="sr-only">Attach file</span>
          </Button>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your pain, ask questions, or share your concerns..."
            className="min-h-[60px] max-h-[120px] resize-none"
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={!input.trim() || isLoading} size="icon" className="shrink-0">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
