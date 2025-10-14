"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Stethoscope, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ChatBubbleProps {
  message: Message
  isLoading?: boolean
}

export function ChatBubble({ message, isLoading = false }: ChatBubbleProps) {
  const [displayedContent, setDisplayedContent] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (message.role === "assistant" && message.content && !isLoading) {
      setIsTyping(true)
      setDisplayedContent("")

      let currentIndex = 0
      const typingInterval = setInterval(() => {
        if (currentIndex < message.content.length) {
          setDisplayedContent((prev) => prev + message.content[currentIndex])
          currentIndex++
        } else {
          setIsTyping(false)
          clearInterval(typingInterval)
        }
      }, 10)

      return () => clearInterval(typingInterval)
    } else {
      setDisplayedContent(message.content)
    }
  }, [message.content, message.role, isLoading])

  const isAssistant = message.role === "assistant"

  return (
    <div className={cn("flex gap-3", !isAssistant && "flex-row-reverse")}>
      <Avatar className="shrink-0">
        <AvatarFallback className={isAssistant ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}>
          {isAssistant ? <Stethoscope className="h-5 w-5" /> : <User className="h-5 w-5" />}
        </AvatarFallback>
      </Avatar>

      <div className={cn("flex flex-col gap-1 max-w-[80%]", !isAssistant && "items-end")}>
        <div className={cn("rounded-2xl px-4 py-3", isAssistant ? "bg-muted" : "bg-primary text-primary-foreground")}>
          {isLoading ? (
            <div className="flex gap-1">
              <div
                className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          ) : (
            <p className="text-sm whitespace-pre-wrap leading-relaxed">{displayedContent}</p>
          )}
        </div>
        <span className="text-xs text-muted-foreground px-2">
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </div>
  )
}
