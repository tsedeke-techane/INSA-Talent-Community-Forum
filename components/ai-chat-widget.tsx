"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useChat } from "./chat-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Send, Sparkles, Trash2, X, MessageCircle, User } from 'lucide-react'
import { useAuth } from "@/lib/auth"

export function AIChatWidget() {
  const { user } = useAuth()
  const { messages, isTyping, sendMessage, clearConversation, isOpen, openChat, closeChat } = useChat()
  const [input, setInput] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  const lastAIMessage = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].sender === "ai") return messages[i]
    }
    return null
  }, [messages])

  const quickReplies = useMemo(() => {
    const ai = lastAIMessage?.content.toLowerCase() || ""
    if (ai.includes("sql") && ai.includes("prevention")) return ["Show unit tests", "Common pitfalls", "Legacy code audit tips"]
    if (ai.includes("network") && (ai.includes("lab") || ai.includes("tools"))) return ["Weekend lab plan", "Wireshark filters", "Nmap scripts"]
    if (ai.includes("python")) return ["Use secrets/token", "Encrypt/decrypt example", "Validate with pydantic"]
    if (ai.includes("career")) return ["4-week roadmap", "Resume tips", "Which cert first"]
    if (ai.includes("project")) return ["Pick a stack", "Break down tasks", "README checklist"]
    return ["Suggest a learning path", "Propose a practice lab", "Recommend a project"]
  }, [lastAIMessage])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping, isOpen])

  if (!user) return null

  return (
    <>
      {/* Floating open button: ONLY when chat is closed */}
      {!isOpen && (
        <button
          aria-label="Open AI Assistant"
          onClick={openChat}
          className="fixed bottom-4 left-4 z-40 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 shadow-lg flex items-center gap-2"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">AI Assistant</span>
        </button>
      )}

      {/* Chat panel: fixed to the very left so it doesn't overlap content when we add left padding on desktop */}
      {isOpen && (
        <div className="fixed left-0 bottom-0 z-40 p-4 md:p-6 pointer-events-none">
          <Card className="w-[92vw] max-w-sm md:w-[376px] shadow-xl overflow-hidden pointer-events-auto">
            <CardHeader className="py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Bot className="h-6 w-6" />
                    <Sparkles className="h-3 w-3 absolute -top-1 -right-1 text-yellow-300" />
                  </div>
                  <div className="leading-tight">
                    <CardTitle className="text-base">INSA AI Assistant</CardTitle>
                    <p className="text-[11px] text-blue-100">
                      Hi {user.name.split(" ")[0]}, ask anything about INSA & cybersecurity
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Clear conversation"
                    onClick={clearConversation}
                    className="text-white hover:bg-white/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close chat"
                    onClick={closeChat}
                    className="text-white hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {/* Messages */}
              <div className="h-[60vh] max-h-[420px] md:h-[420px] overflow-y-auto p-3 bg-gray-50 space-y-3">
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                        m.sender === "user" ? "bg-blue-600 text-white" : "bg-white border"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {m.sender === "ai" ? (
                          <div className="w-6 h-6 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
                            <Bot className="h-4 w-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-800">
                            <User className="h-4 w-4 text-white" />
                          </div>
                        )}
                        <div>
                          <p className="whitespace-pre-wrap">{m.content}</p>
                          <p className={`text-[10px] mt-1 ${m.sender === "user" ? "text-blue-200" : "text-gray-500"}`}>
                            {new Date(m.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-lg px-3 py-2 bg-white border text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></span>
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Quick replies */}
              <div className="px-3 pt-2 pb-1 bg-gray-50 border-t">
                <div className="flex flex-wrap gap-2">
                  {(["Suggest a learning path", "Propose a practice lab", "Recommend a project"] as string[]).map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-2 py-1 rounded-full bg-white border hover:bg-gray-100"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-3 bg-white border-t">
                <div className="flex items-end gap-2">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        if (input.trim()) {
                          sendMessage(input)
                          setInput("")
                        }
                      }
                    }}
                    rows={2}
                    placeholder="Ask about SQLi, network labs, Python security, career path..."
                    className="flex-1 resize-none border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isTyping}
                  />
                  <Button
                    onClick={() => {
                      if (input.trim()) {
                        sendMessage(input)
                        setInput("")
                      }
                    }}
                    disabled={!input.trim() || isTyping}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">Press Enter to send • Shift+Enter for new line</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
