"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Send, Bot, User, Sparkles, MessageCircle } from 'lucide-react'
import { useAuth } from "@/lib/auth"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
}

interface AIChatModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AIChatModal({ isOpen, onClose }: AIChatModalProps) {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: `Hello ${user?.name || "there"}! 👋 I'm INSA AI Assistant, your cybersecurity learning companion. I'm here to help you with:\n\n🔐 Cybersecurity concepts and best practices\n💻 Programming and development questions\n🛡️ Network security guidance\n📚 INSA course materials and resources\n🎯 Career advice in cybersecurity\n\nWhat would you like to learn about today?`,
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()
    
    // INSA-specific responses
    if (message.includes("insa") || message.includes("information network security")) {
      return "INSA (Information Network Security Administration) is Ethiopia's premier cybersecurity institution! 🏛️\n\nWe focus on:\n• Training the next generation of cybersecurity professionals\n• Protecting Ethiopia's digital infrastructure\n• Building a secure digital future for our nation\n\nAs an INSA student, you're part of an elite community working to safeguard our country's digital assets. What specific aspect of INSA would you like to know more about?"
    }
    
    if (message.includes("batch") || message.includes("cohort")) {
      return "Your batch is your cybersecurity family! 👥\n\nBatch benefits:\n• Collaborative learning with peers\n• Shared projects and experiences\n• Networking for future careers\n• Peer support and mentorship\n\nYour current batch mates are working on similar challenges. Consider collaborating on projects or forming study groups. Would you like tips on effective batch collaboration?"
    }
    
    if (message.includes("sql injection") || message.includes("sql")) {
      return "SQL Injection is one of the most critical web vulnerabilities! 🚨\n\n**Prevention techniques:**\n• Use parameterized queries/prepared statements\n• Input validation and sanitization\n• Principle of least privilege for database accounts\n• Regular security testing\n\n**Example (Python):**\n```python\n# Safe approach\ncursor.execute(\"SELECT * FROM users WHERE id = %s\", (user_id,))\n\n# Dangerous approach (never do this!)\nquery = f\"SELECT * FROM users WHERE id = {user_id}\"\n```\n\nWant to practice SQL injection prevention techniques?"
    }
    
    if (message.includes("python") && message.includes("security")) {
      return "Python is excellent for cybersecurity! 🐍🔒\n\n**Key security libraries:**\n• `cryptography` - Modern cryptographic recipes\n• `requests` - Secure HTTP requests\n• `hashlib` - Secure hashing\n• `secrets` - Cryptographically strong random numbers\n\n**Security best practices:**\n• Never hardcode secrets\n• Use virtual environments\n• Keep dependencies updated\n• Validate all inputs\n• Use HTTPS for API calls\n\nWhich Python security topic interests you most?"
    }
    
    if (message.includes("network security") || message.includes("networking")) {
      return "Network Security is the backbone of cybersecurity! 🌐🛡️\n\n**Core concepts:**\n• Firewalls and intrusion detection\n• VPNs and secure tunneling\n• Network monitoring and analysis\n• Wireless security protocols\n\n**Essential tools:**\n• Wireshark - Network protocol analyzer\n• Nmap - Network discovery and security auditing\n• Nessus - Vulnerability scanner\n• pfSense - Firewall and router\n\nWhat specific network security area would you like to explore?"
    }
    
    if (message.includes("career") || message.includes("job") || message.includes("future")) {
      return "Cybersecurity careers in Ethiopia are booming! 🚀\n\n**Popular career paths:**\n• Security Analyst - Monitor and protect systems\n• Penetration Tester - Ethical hacking\n• Security Architect - Design secure systems\n• Incident Response Specialist - Handle security breaches\n• Compliance Officer - Ensure regulatory compliance\n\n**Skills in demand:**\n• Cloud security (AWS, Azure)\n• Threat intelligence\n• Security automation\n• Risk assessment\n\nAs an INSA graduate, you'll have excellent opportunities in government, banking, and private sectors. What career path interests you most?"
    }
    
    if (message.includes("project") || message.includes("portfolio")) {
      return "Building a strong cybersecurity portfolio is crucial! 💼\n\n**Project ideas for INSA students:**\n• Network vulnerability scanner\n• Password strength analyzer\n• Phishing email detector\n• Security incident response plan\n• Malware analysis sandbox\n\n**Portfolio tips:**\n• Document your learning process\n• Include code samples on GitHub\n• Write technical blog posts\n• Participate in CTF competitions\n• Contribute to open-source security tools\n\nWhat type of project are you considering?"
    }
    
    if (message.includes("ctf") || message.includes("competition")) {
      return "CTF (Capture The Flag) competitions are perfect for INSA students! 🏁\n\n**Benefits:**\n• Hands-on security practice\n• Problem-solving skills\n• Team collaboration\n• Industry recognition\n\n**Popular CTF categories:**\n• Web exploitation\n• Cryptography\n• Reverse engineering\n• Digital forensics\n• Binary exploitation\n\n**Ethiopian CTF events:**\n• INSA internal competitions\n• African cybersecurity challenges\n• International online CTFs\n\nInterested in forming a CTF team with your batch mates?"
    }
    
    if (message.includes("help") || message.includes("support")) {
      return "I'm here to support your cybersecurity journey! 🤝\n\n**How I can help:**\n• Answer technical questions\n• Explain security concepts\n• Suggest learning resources\n• Provide career guidance\n• Help with project ideas\n• Connect INSA concepts to real-world applications\n\n**For additional support:**\n• Reach out to your batch mates\n• Contact INSA instructors\n• Join study groups\n• Use the Q&A forum\n\nWhat specific challenge are you facing?"
    }
    
    // General responses
    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return `Hello ${user?.name}! 👋 Great to see you in the INSA AI Assistant! I'm here to help you excel in cybersecurity. What's on your mind today?`
    }
    
    if (message.includes("thank")) {
      return "You're very welcome! 😊 I'm always here to help INSA students succeed. Keep up the great work in your cybersecurity journey! 🚀"
    }
    
    // Default response
    return "That's an interesting question! 🤔 While I specialize in cybersecurity and INSA-related topics, I'd be happy to help you explore this further.\n\nCould you provide more context or ask about:\n• Specific cybersecurity concepts\n• Programming and security\n• INSA courses and resources\n• Career guidance\n• Project ideas\n\nWhat aspect would you like to focus on?"
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage.trim(),
      sender: "user",
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputMessage.trim()),
        sender: "ai",
        timestamp: new Date(),
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000) // 1-2 seconds delay
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl h-[80vh] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Bot className="h-8 w-8" />
              <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-yellow-300" />
            </div>
            <div>
              <CardTitle className="text-xl">INSA AI Assistant</CardTitle>
              <p className="text-blue-100 text-sm">Your cybersecurity learning companion</p>
            </div>
          </div>
          <Button onClick={onClose} variant="ghost" size="sm" className="text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white border shadow-sm"
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.sender === "ai" && (
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}
                    {message.sender === "user" && (
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-800 rounded-full flex items-center justify-center order-2">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                    <div className={message.sender === "user" ? "order-1" : ""}>
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                      <p className={`text-xs mt-1 ${message.sender === "user" ? "text-blue-200" : "text-gray-500"}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border shadow-sm rounded-lg p-3 max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t bg-white p-4">
            <div className="flex space-x-2">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about cybersecurity, INSA, or your studies..."
                className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows={2}
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              💡 Try asking about: SQL injection, network security, career advice, project ideas, or INSA programs
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
