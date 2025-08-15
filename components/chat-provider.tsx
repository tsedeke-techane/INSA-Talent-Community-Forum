"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { useAuth } from "@/lib/auth"

export type ChatSender = "user" | "ai"

export interface ChatMessage {
  id: string
  content: string
  sender: ChatSender
  timestamp: string
}

interface ChatContextType {
  messages: ChatMessage[]
  isTyping: boolean
  sendMessage: (text: string) => void
  clearConversation: () => void
  // UI state
  isOpen: boolean
  openChat: () => void
  closeChat: () => void
  toggleChat: () => void
}

const ChatContext = createContext<ChatContextType | null>(null)

export function useChat() {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error("useChat must be used within ChatProvider")
  return ctx
}

function nowISO() {
  return new Date().toISOString()
}

function makeMsg(content: string, sender: ChatSender): ChatMessage {
  return { id: `${Date.now()}_${Math.random().toString(36).slice(2)}`, content, sender, timestamp: nowISO() }
}

type Topic =
  | "insa"
  | "batch"
  | "sql_injection"
  | "python_security"
  | "network_security"
  | "career"
  | "projects"
  | "ctf"
  | "help"
  | "general"

function extractTopic(text: string): Topic {
  const t = text.toLowerCase()
  if (t.includes("sql injection") || (t.includes("sql") && t.includes("injection"))) return "sql_injection"
  if (t.includes("python") && (t.includes("security") || t.includes("secure"))) return "python_security"
  if (t.includes("network security") || t.includes("networking") || t.includes("wireshark") || t.includes("nmap"))
    return "network_security"
  if (t.includes("career") || t.includes("job") || t.includes("future")) return "career"
  if (t.includes("project") || t.includes("portfolio")) return "projects"
  if (t.includes("ctf") || t.includes("competition")) return "ctf"
  if (t.includes("help") || t.includes("support")) return "help"
  if (t.includes("insa") || t.includes("information network security")) return "insa"
  if (t.includes("batch") || t.includes("cohort")) return "batch"
  return "general"
}

function lastTopicFromHistory(history: ChatMessage[]): Topic {
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i].sender === "user") return extractTopic(history[i].content)
  }
  return "general"
}

function isFollowUp(text: string) {
  const t = text.toLowerCase().trim()
  const pronouns = ["it", "that", "those", "them", "this", "one", "the second", "2", "second", "more", "continue"]
  return pronouns.some((p) => t === p || t.startsWith(p) || t.includes(` ${p} `))
}

function bulletFollowUpIndex(text: string): number | null {
  const t = text.toLowerCase()
  const m = t.match(/(?:about|on|for)\s+(\d+)/)
  if (m && m[1]) return Math.max(1, parseInt(m[1], 10))
  return null
}

function responseForTopic(topic: Topic, userName?: string) {
  switch (topic) {
    case "insa":
      return `INSA is Ethiopia's hub for cybersecurity excellence. 🏛️

We focus on:
1) Training top-tier cybersecurity professionals
2) Securing national digital infrastructure
3) Advancing research and innovation

As an INSA student, ${userName || "you"} gain access to mentorship, projects, and a strong professional network. Would you like guidance on programs, projects, or career planning?`
    case "batch":
      return `Your batch is your core learning circle. 👥

Best practices:
1) Organize weekly study sessions
2) Pair program on labs and projects
3) Share notes and templates
4) Rotate mini-presentations
5) Run mock interviews together

Which part would you like to implement first? I can help you plan it.`
    case "sql_injection":
      return `SQL Injection prevention essentials 🚨

1) Always use parameterized queries/prepared statements
2) Validate and sanitize inputs (type, range, whitelist)
3) Apply least-privilege DB accounts
4) Centralize query building
5) Run regular security tests

Python example (safe):
"""
cursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))
"""
Want hands-on tasks or common pitfalls next?`
    case "python_security":
      return `Python for security 🐍🔐

Key libraries:
1) cryptography (modern crypto)
2) secrets (secure randomness)
3) hashlib (hashing)
4) requests (HTTPS + certs)
5) pydantic (input validation)

Best practices:
- Avoid hardcoding secrets
- Pin and update dependencies
- Validate inputs strictly
- Use virtual environments

Which library do you want examples for?`
    case "network_security":
      return `Network Security essentials 🌐🛡️

Core concepts:
1) Firewalls, IDS/IPS
2) VPNs, zero-trust
3) Network monitoring
4) Wireless security

Tools:
- Wireshark (packet analysis)
- Nmap (discovery/auditing)
- Zeek/Suricata (network monitoring)
- pfSense (firewall)

Want a lab plan to practice these?`
    case "career":
      return `Cybersecurity careers in Ethiopia 🚀

Paths:
1) Security Analyst
2) Penetration Tester
3) Security Engineer/Architect
4) Incident Responder
5) GRC/Compliance

Next steps:
- Build a project portfolio
- Earn targeted certs (e.g., Security+, PNPT)
- Join CTFs and write-ups
- Contribute to open-source

Which path sounds most exciting to you?`
    case "projects":
      return `Strong portfolio ideas 💼

Project ideas:
1) Network scanner dashboard
2) Password strength analyzer
3) Phishing detector
4) Incident response playbook
5) Malware analysis sandbox

I can help you pick a stack and outline tasks. Which idea do you want to build?`
    case "ctf":
      return `CTFs for rapid growth 🏁

Categories:
1) Web exploitation
2) Crypto
3) Forensics
4) Reversing
5) Pwn/Binary

Practice flow:
- Start easy (TryHackMe/PicoCTF)
- Learn by write-ups
- Track notes and payloads
- Team up with batch mates

Want a 2-week CTF practice plan?`
    case "help":
      return `I'm here to support your journey 🤝

I can:
- Explain concepts with examples
- Suggest labs and projects
- Review plans and next steps
- Connect topics to INSA curriculum

Tell me your current challenge and goal; I’ll propose a focused plan.`
    default:
      return `Got it! I specialize in INSA and cybersecurity topics:
- Batches and collaboration
- Python and secure coding
- Network security labs
- SQLi prevention
- CTF training
- Career guidance

What would you like to dive into?`
  }
}

function deepenTopic(topic: Topic) {
  switch (topic) {
    case "sql_injection":
      return `Deeper dive into SQLi prevention:

- Parameterization: ensure all inputs are bound parameters
- ORMs: leverage query builders to avoid manual string concat
- Output encoding: prevent stored XSS as a side-effect
- Logging: record suspicious patterns for review
- Tests: include negative tests for injection payloads

Want sample unit tests for parameterized queries?`
    case "network_security":
      return `Deeper dive in Network Security labs:

- Wireshark: filter syntax (ip.addr == x.x.x.x), follow TCP streams
- Nmap: -sV for version detection, --script for NSE
- Suricata: write simple rules and generate alerts
- pfSense: setup VLANs, NAT, and simple IDS

Shall I outline a weekend hands-on lab plan?`
    case "python_security":
      return `Deeper Python security practices:

- secrets.token_urlsafe for tokens
- Fernet in cryptography for symmetric encryption
- requests.Session with cert pinning patterns
- pydantic models for strict data validation

Want code snippets for any of these?`
    case "career":
      return `Deeper career steps:

- Build a 3-project portfolio (web, network, automation)
- Write 2-3 detailed blog posts per project
- Earn 1-2 focused certs aligned with your target role
- Network via LinkedIn, local meetups, and INSA alumni

Shall I tailor a 4-week roadmap?`
    default:
      return `Happy to continue! Tell me which part to expand: tools, code, labs, or roadmap.`
  }
}

function suggestionsFor(topic: Topic): string[] {
  switch (topic) {
    case "sql_injection":
      return ["Show unit test examples", "Common mistakes to avoid", "How to audit legacy queries"]
    case "network_security":
      return ["Weekend lab plan", "Wireshark filter cheatsheet", "Beginner-friendly Nmap scripts"]
    case "python_security":
      return ["Use secrets/token examples", "Encrypt/decrypt with cryptography", "Validate inputs with pydantic"]
    case "career":
      return ["4-week roadmap", "Entry-level resume tips", "Which cert first?"]
    case "projects":
      return ["Pick a stack for #1", "Break down tasks", "What to include in README"]
    case "ctf":
      return ["2-week CTF plan", "Top platform suggestions", "Write-up template"]
    case "batch":
      return ["Weekly study agenda", "Peer review template", "Pair-programming guide"]
    case "insa":
      return ["Programs overview", "How to engage mentors", "Research opportunities"]
    default:
      return ["Suggest a learning path", "Propose a practice lab", "Recommend a project"]
  }
}

function generateContextAwareResponse(history: ChatMessage[], text: string, userName?: string) {
  const tFromUser = extractTopic(text)
  const lastT = lastTopicFromHistory(history)
  const followUp = isFollowUp(text)
  const topic = followUp ? lastT : (tFromUser === "general" ? lastT : tFromUser)

  const idx = bulletFollowUpIndex(text)
  if (idx) {
    return {
      topic,
      content:
        `More on point ${idx}:\n` +
        (topic === "projects"
          ? idx === 1
            ? "Network scanner dashboard: Use Python + FastAPI + Nmap. Store scan results in SQLite, visualize with Chart.js. Add auth and RBAC."
            : idx === 2
              ? "Password strength analyzer: Zxcvbn + client hints. Never send raw passwords to server. Explain entropy and common patterns."
              : "Phishing detector: Heuristics for suspicious links, SPF/DKIM/DMARC checks, and a user training checklist."
          : topic === "network_security"
            ? idx === 1
              ? "Firewalls/IDS: Start with pfSense + Suricata. Create allow/deny rules and generate alerts in a lab."
              : idx === 2
                ? "VPNs/Zero-trust: Try WireGuard, device posture checks, and segmented access."
                : "Monitoring: Use Zeek for metadata logging; detect abnormal DNS/HTTP patterns."
            : "Here are additional details tailored to your topic. Want a short actionable checklist?"),
      suggestions: suggestionsFor(topic),
    }
  }

  const content = followUp ? deepenTopic(topic) : responseForTopic(topic, userName)
  return { topic, content, suggestions: suggestionsFor(topic) }
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const storageKey = useMemo(() => (user ? `insa_ai_chat_${user.id}` : null), [user?.id])

  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [isOpen, setIsOpen] = useState(false) // hidden by default

  // Load conversation per user
  useEffect(() => {
    if (!storageKey) {
      setMessages([])
      setIsOpen(false)
      return
    }
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        setMessages(JSON.parse(raw))
      } else {
        const welcome = makeMsg(
          `Hello ${user?.name || "there"}! 👋 I'm INSA AI Assistant.
I can help with cybersecurity topics, INSA programs, projects, and careers.
Ask me about SQL injection, network security, Python security, CTF prep, or your batch collaboration.`,
          "ai",
        )
        setMessages([welcome])
      }
    } catch {
      setMessages([])
    }
  }, [storageKey, user?.name])

  // Persist conversation
  useEffect(() => {
    if (!storageKey) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages))
    } catch {}
  }, [messages, storageKey])

  const sendMessage = (text: string) => {
    if (!user || !text.trim()) return
    const userMsg = makeMsg(text.trim(), "user")
    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    setTimeout(() => {
      const { content } = generateContextAwareResponse([...messages, userMsg], text, user.name)
      const aiMsg = makeMsg(content, "ai")
      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
    }, 700 + Math.random() * 800)
  }

  const clearConversation = () => {
    if (!user) return
    const welcome = makeMsg(
      `Conversation cleared. Let's start fresh, ${user.name}. What topic would you like to explore?`,
      "ai",
    )
    setMessages([welcome])
  }

  const openChat = () => setIsOpen(true)
  const closeChat = () => setIsOpen(false)
  const toggleChat = () => setIsOpen((v) => !v)

  if (!user) return <>{children}</>

  return (
    <ChatContext.Provider
      value={{ messages, isTyping, sendMessage, clearConversation, isOpen, openChat, closeChat, toggleChat }}
    >
      {children}
    </ChatContext.Provider>
  )
}
