"use client"

import { useState, useEffect, createContext, useContext, type ReactNode, useMemo } from "react"

/**
 * Types
 */
export interface Achievement {
  id: string
  title: string
  description: string
  organization: string
  type: "job" | "internship" | "award" | "scholarship" | "other"
  date: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  createdAt: string
}

export interface LearningProgress {
  completedCourses: string[]
  currentCourses: string[]
  skillLevels: { [skill: string]: number }
  totalPoints: number
  totalStars: number
  badges: string[]
}

export interface Notification {
  id: string
  type: "question_posted" | "answer_posted" | "points_earned"
  title: string
  message: string
  authorName?: string
  authorAvatar?: string
  questionTitle?: string
  points?: number
  createdAt: string
  read: boolean
}

export interface User {
  id: string
  email: string
  name: string
  batch: string
  program: string
  role: "student" | "alumni" | "admin"
  joinDate: string
  avatar?: string
  bio?: string
  // Optional profile fields
  country?: string
  university?: string
  phone?: string
  department?: string
  instagram?: string
  linkedin?: string
  studentId?: string
  birthday?: string
  // Collections
  skills: string[]
  projects: Project[]
  achievements: Achievement[]
  progress: LearningProgress
  notifications: Notification[]
}

export interface Answer {
  id: string
  content: string
  author: User
  votes: number
  isAccepted: boolean
  createdAt: string
}

export interface Question {
  id: string
  title: string
  content: string
  author: User
  batch: string
  tags: string[]
  answers: Answer[]
  votes: number
  createdAt: string
}

/**
 * Demo Data
 */
const sampleUsers: User[] = [
  {
    id: "1",
    email: "john.doe@student.insa.gov.et",
    name: "John Doe",
    batch: "Cyber Security Batch 2024-A",
    program: "Cybersecurity Fundamentals",
    role: "student",
    joinDate: "2024-01-15",
    avatar: "/stylized-jd-initials.png",
    bio: "Passionate about cybersecurity and ethical hacking. Currently learning penetration testing and network security.",
    country: "Ethiopia",
    university: "INSA Academy",
    phone: "+251 900 000 000",
    department: "Cybersecurity",
    linkedin: "https://www.linkedin.com/in/john-doe",
    studentId: "INSA-2024-001",
    birthday: "2000-01-15",
    skills: ["Python", "Network Security", "Penetration Testing", "Linux"],
    projects: [
      {
        id: "1",
        title: "Network Scanner Tool",
        description: "A Python-based network scanning tool for security assessment",
        technologies: ["Python", "Nmap", "Socket Programming"],
        githubUrl: "https://github.com/johndoe/network-scanner",
        imageUrl: "/network-scanner.png",
        createdAt: "2024-02-10",
      },
      {
        id: "2",
        title: "Password Strength Checker",
        description: "Web app to check password strength and suggest improvements",
        technologies: ["JavaScript", "HTML", "CSS", "RegEx"],
        githubUrl: "https://github.com/johndoe/password-checker",
        liveUrl: "https://password-checker-demo.com",
        imageUrl: "/password-checker.png",
        createdAt: "2024-03-05",
      },
    ],
    achievements: [
      {
        id: "a1",
        title: "Network Lab Assistant",
        description: "Assisted in building a small campus network lab.",
        organization: "INSA Lab",
        type: "internship",
        date: "2024-03-20",
      },
    ],
    progress: {
      completedCourses: ["Introduction to Cybersecurity", "Network Fundamentals"],
      currentCourses: ["Ethical Hacking", "Digital Forensics"],
      skillLevels: {
        Python: 75,
        "Network Security": 60,
        "Penetration Testing": 45,
        Linux: 80,
      },
      totalPoints: 1250,
      totalStars: 85,
      badges: ["First Project", "Network Expert", "Python Developer"],
    },
    notifications: [],
  },
  {
    id: "2",
    email: "sarah.wilson@student.insa.gov.et",
    name: "Sarah Wilson",
    batch: "Cyber Security Batch 2024-A",
    program: "Cybersecurity Fundamentals",
    role: "student",
    joinDate: "2024-01-20",
    avatar: "/stylized-sw.png",
    bio: "Cybersecurity enthusiast with a focus on web application security and digital forensics.",
    skills: ["JavaScript", "Web Security", "Digital Forensics", "SQL"],
    projects: [
      {
        id: "3",
        title: "Web Vulnerability Scanner",
        description: "Automated tool for detecting common web vulnerabilities",
        technologies: ["Python", "BeautifulSoup", "Requests"],
        githubUrl: "https://github.com/sarahwilson/web-scanner",
        imageUrl: "/web-scanner.png",
        createdAt: "2024-02-20",
      },
    ],
    achievements: [
      {
        id: "a2",
        title: "CTF Finalist",
        description: "Ranked top 10 in a regional CTF competition.",
        organization: "African Cyber League",
        type: "award",
        date: "2024-03-15",
      },
    ],
    progress: {
      completedCourses: ["Web Security Basics", "SQL Injection Prevention"],
      currentCourses: ["Advanced Web Security", "Forensics Analysis"],
      skillLevels: {
        JavaScript: 85,
        "Web Security": 70,
        "Digital Forensics": 55,
        SQL: 65,
      },
      totalPoints: 1100,
      totalStars: 65,
      badges: ["Web Security Expert", "First Contribution"],
    },
    notifications: [],
  },
  {
    id: "3",
    email: "ahmed.hassan@student.insa.gov.et",
    name: "Ahmed Hassan",
    batch: "Cyber Security Batch 2024-A",
    program: "Cybersecurity Fundamentals",
    role: "student",
    joinDate: "2024-01-18",
    avatar: "/abstract-geometric-AH.png",
    bio: "Network security specialist interested in infrastructure protection and incident response.",
    skills: ["Network Security", "Incident Response", "Firewall Management", "Python"],
    projects: [
      {
        id: "4",
        title: "Network Monitoring Dashboard",
        description: "Real-time network monitoring and alerting system",
        technologies: ["Python", "Flask", "Chart.js", "SQLite"],
        githubUrl: "https://github.com/ahmedhassan/network-monitor",
        imageUrl: "/network-monitor.png",
        createdAt: "2024-03-01",
      },
    ],
    achievements: [
      {
        id: "a3",
        title: "SOC Intern",
        description: "Shadowed Tier-1 analysts in a simulated SOC.",
        organization: "CyberLab",
        type: "internship",
        date: "2024-04-10",
      },
    ],
    progress: {
      completedCourses: ["Network Security Fundamentals", "Firewall Configuration"],
      currentCourses: ["Incident Response", "Advanced Networking"],
      skillLevels: {
        "Network Security": 80,
        "Incident Response": 60,
        "Firewall Management": 75,
        Python: 70,
      },
      totalPoints: 1350,
      totalStars: 95,
      badges: ["Network Guardian", "Quick Learner", "Team Player"],
    },
    notifications: [],
  },
  // Add admin user
  {
    id: "admin1",
    email: "admin@insa.gov.et",
    name: "INSA Administrator",
    batch: "Admin",
    program: "System Administration",
    role: "admin",
    joinDate: "2023-01-01",
    avatar: "/placeholder.svg?height=64&width=64&text=Admin",
    bio: "System administrator managing the INSA Talent Platform.",
    country: "Ethiopia",
    university: "INSA",
    phone: "+251 11 XXX XXXX",
    department: "Administration",
    skills: ["System Administration", "User Management", "Platform Management"],
    projects: [],
    achievements: [],
    progress: {
      completedCourses: [],
      currentCourses: [],
      skillLevels: {},
      totalPoints: 0,
      totalStars: 0,
      badges: ["Administrator"],
    },
    notifications: [],
  },
]

const sampleQuestions: Question[] = [
  {
    id: "1",
    title: "How to implement SQL injection prevention in Python?",
    content:
      "I'm working on a web application and want to make sure it's protected against SQL injection attacks. What are the best practices for preventing SQL injection in Python applications?",
    author: sampleUsers[0],
    batch: "Cyber Security Batch 2024-A",
    tags: ["Python", "SQL Injection", "Web Security"],
    answers: [
      {
        id: "1",
        content:
          'Use parameterized queries or prepared statements. Never concatenate user input directly into SQL queries. Example (SQLite3): cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))',
        author: sampleUsers[1],
        votes: 5,
        isAccepted: true,
        createdAt: "2024-03-10T10:30:00Z",
      },
    ],
    votes: 8,
    createdAt: "2024-03-10T09:15:00Z",
  },
]

/**
 * Auth Context
 */
const LS_USER = "insa_user"
const LS_PASS = "insa_password"
const LS_ALL_USERS = "insa_all_users"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  getBatchMembers: (batchName: string) => User[]
  getAllUsers: () => User[]
  // Profile CRUD helpers
  updateUser: (patch: Partial<User>) => void
  updateAvatar: (dataUrl: string) => void
  updatePassword: (newPassword: string) => Promise<void>
  addProject: (p: Omit<Project, "id" | "createdAt">) => void
  updateProject: (id: string, patch: Partial<Project>) => void
  deleteProject: (id: string) => void
  addAchievement: (a: Omit<Achievement, "id">) => void
  updateAchievement: (id: string, patch: Partial<Achievement>) => void
  deleteAchievement: (id: string) => void
  // Admin functions
  addStudent: (
    student: Omit<User, "id" | "joinDate" | "projects" | "achievements" | "progress" | "notifications">,
  ) => void
  updateStudent: (id: string, patch: Partial<User>) => void
  deleteStudent: (id: string) => void
  // Notification and Points system
  addNotification: (notification: Omit<Notification, "id" | "createdAt" | "read">) => void
  markNotificationAsRead: (notificationId: string) => void
  clearAllNotifications: () => void
  awardStars: (points: number, reason: string) => void
  createQuestionNotification: (questionTitle: string, authorName: string, authorAvatar?: string) => void
  createAnswerNotification: (questionTitle: string, authorName: string, authorAvatar?: string) => void
  allUsers: User[]
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [allUsers, setAllUsers] = useState<User[]>(sampleUsers)

  // Load session and all users
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_USER)
      if (stored) setUser(JSON.parse(stored) as User)

      const storedAllUsers = localStorage.getItem(LS_ALL_USERS)
      if (storedAllUsers) {
        setAllUsers(JSON.parse(storedAllUsers) as User[])
      }
    } catch {
      // ignore
    }
  }, [])

  const persist = (u: User | null) => {
    try {
      if (u) localStorage.setItem(LS_USER, JSON.stringify(u))
      else localStorage.removeItem(LS_USER)
    } catch {
      // ignore
    }
  }

  const persistAllUsers = (users: User[]) => {
    try {
      localStorage.setItem(LS_ALL_USERS, JSON.stringify(users))
    } catch {
      // ignore
    }
  }

  const mutate = (updater: (u: User) => User) => {
    setUser((prev) => {
      const base = prev ?? sampleUsers[0]
      const next = updater(base)
      persist(next)

      // Also update in allUsers array
      setAllUsers((prevAll) => {
        const updated = prevAll.map((u) => (u.id === next.id ? next : u))
        persistAllUsers(updated)
        return updated
      })

      return next
    })
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 600))

    const emailLower = email.trim().toLowerCase()

    // Handle admin login specifically
    if (emailLower === "admin@insa.gov.et" && password === "admin123") {
      // Find or create admin user
      let adminUser = allUsers.find((u) => u.role === "admin" && u.email.toLowerCase() === emailLower)

      if (!adminUser) {
        // Create admin user if it doesn't exist
        adminUser = {
          id: "admin1",
          email: "admin@insa.gov.et",
          name: "INSA Administrator",
          batch: "Admin",
          program: "System Administration",
          role: "admin",
          joinDate: "2023-01-01",
          avatar: "/placeholder.svg?height=64&width=64&text=Admin",
          bio: "System administrator managing the INSA Talent Platform.",
          country: "Ethiopia",
          university: "INSA",
          phone: "+251 11 XXX XXXX",
          department: "Administration",
          skills: ["System Administration", "User Management", "Platform Management"],
          projects: [],
          achievements: [],
          progress: {
            completedCourses: [],
            currentCourses: [],
            skillLevels: {},
            totalPoints: 0,
            totalStars: 0,
            badges: ["Administrator"],
          },
          notifications: [],
        }

        // Add admin to allUsers if not present
        setAllUsers((prev) => {
          const updated = [...prev, adminUser!]
          persistAllUsers(updated)
          return updated
        })
      }

      setUser(adminUser)
      persist(adminUser)
      setIsLoading(false)
      return true
    }

    // Handle regular user login
    const found = allUsers.find((u) => u.email.toLowerCase() === emailLower && u.role !== "admin")
    if (!found) {
      setIsLoading(false)
      return false
    }

    // Check password for regular users
    const storedPass = localStorage.getItem(LS_PASS) || "insa2024"
    const isValidPassword = password === storedPass || password === "insa2024"

    if (isValidPassword) {
      setUser(found)
      persist(found)
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    persist(null)
  }

  const getBatchMembers = (batchName: string): User[] => {
    return allUsers.filter((u) => u.batch === batchName)
  }

  const getAllUsers = (): User[] => {
    return allUsers // Return all users including admins
  }

  // Profile CRUD
  const updateUser = (patch: Partial<User>) => {
    if (!user) return
    mutate((u) => ({ ...u, ...patch }))
  }

  const updateAvatar = (dataUrl: string) => {
    if (!user) return
    mutate((u) => ({ ...u, avatar: dataUrl }))
  }

  const updatePassword = async (newPassword: string) => {
    await new Promise((r) => setTimeout(r, 300))
    try {
      localStorage.setItem(LS_PASS, newPassword)
    } catch {
      // ignore in demo
    }
  }

  const addProject = (p: Omit<Project, "id" | "createdAt">) => {
    if (!user) return
    const project: Project = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      title: p.title,
      description: p.description,
      technologies: p.technologies,
      githubUrl: p.githubUrl,
      liveUrl: p.liveUrl,
      imageUrl: p.imageUrl,
    }
    mutate((u) => ({ ...u, projects: [project, ...u.projects] }))
  }

  const updateProject = (id: string, patch: Partial<Project>) => {
    if (!user) return
    mutate((u) => ({
      ...u,
      projects: u.projects.map((pr) => (pr.id === id ? { ...pr, ...patch } : pr)),
    }))
  }

  const deleteProject = (id: string) => {
    if (!user) return
    mutate((u) => ({ ...u, projects: u.projects.filter((pr) => pr.id !== id) }))
  }

  const addAchievement = (a: Omit<Achievement, "id">) => {
    if (!user) return
    const entry: Achievement = { id: crypto.randomUUID(), ...a }
    mutate((u) => ({ ...u, achievements: [entry, ...(u.achievements ?? [])] }))
  }

  const updateAchievement = (id: string, patch: Partial<Achievement>) => {
    if (!user) return
    mutate((u) => ({
      ...u,
      achievements: (u.achievements ?? []).map((ac) => (ac.id === id ? { ...ac, ...patch } : ac)),
    }))
  }

  const deleteAchievement = (id: string) => {
    if (!user) return
    mutate((u) => ({
      ...u,
      achievements: (u.achievements ?? []).filter((ac) => ac.id !== id),
    }))
  }

  // Admin functions
  const addStudent = (
    student: Omit<User, "id" | "joinDate" | "projects" | "achievements" | "progress" | "notifications">,
  ) => {
    if (!user || user.role !== "admin") return

    const newUser: User = {
      id: crypto.randomUUID(),
      joinDate: new Date().toISOString(),
      projects: [],
      achievements: student.role === "admin" ? [] : [],
      progress: {
        completedCourses: [],
        currentCourses: [],
        skillLevels: {},
        totalPoints: 0,
        totalStars: 0,
        badges: student.role === "admin" ? ["Administrator"] : [],
      },
      notifications: [],
      ...student,
    }

    setAllUsers((prev) => {
      const updated = [...prev, newUser]
      persistAllUsers(updated)
      return updated
    })
  }

  const updateStudent = (id: string, patch: Partial<User>) => {
    if (!user || user.role !== "admin") return

    setAllUsers((prev) => {
      const updated = prev.map((u) => (u.id === id ? { ...u, ...patch } : u))
      persistAllUsers(updated)
      return updated
    })
  }

  const deleteStudent = (id: string) => {
    if (!user || user.role !== "admin") return

    setAllUsers((prev) => {
      const updated = prev.filter((u) => u.id !== id)
      persistAllUsers(updated)
      return updated
    })
  }

  // Notification and Points system
  const addNotification = (notification: Omit<Notification, "id" | "createdAt" | "read">) => {
    if (!user) return
    const newNotification: Notification = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      read: false,
      ...notification,
    }
    mutate((u) => ({
      ...u,
      notifications: [newNotification, ...u.notifications],
    }))
  }

  const markNotificationAsRead = (notificationId: string) => {
    if (!user) return
    mutate((u) => ({
      ...u,
      notifications: u.notifications.map((n) => (n.id === notificationId ? { ...n, read: true } : n)),
    }))
  }

  const clearAllNotifications = () => {
    if (!user) return
    mutate((u) => ({ ...u, notifications: [] }))
  }

  const awardStars = (stars: number, reason: string) => {
    if (!user) return
    mutate((u) => ({
      ...u,
      progress: {
        ...u.progress,
        totalStars: u.progress.totalStars + stars,
        totalPoints: u.progress.totalPoints + stars,
      },
    }))

    addNotification({
      type: "points_earned",
      title: "Stars Earned!",
      message: `You earned ${stars} stars for ${reason}`,
      points: stars,
    })
  }

  const createQuestionNotification = (questionTitle: string, authorName: string, authorAvatar?: string) => {
    setAllUsers((prevUsers) => {
      const updatedUsers = prevUsers.map((u) => {
        if (u.id === user?.id) return u

        const notification: Notification = {
          id: crypto.randomUUID(),
          type: "question_posted",
          title: "New Question Posted",
          message: `${authorName} posted a new question`,
          authorName,
          authorAvatar,
          questionTitle,
          createdAt: new Date().toISOString(),
          read: false,
        }

        return {
          ...u,
          notifications: [notification, ...u.notifications],
        }
      })

      persistAllUsers(updatedUsers)
      return updatedUsers
    })
  }

  const createAnswerNotification = (questionTitle: string, authorName: string, authorAvatar?: string) => {
    // This could notify the question author, but for now we'll skip to avoid complexity
  }

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isLoading,
      login,
      logout,
      getBatchMembers,
      getAllUsers,
      updateUser,
      updateAvatar,
      updatePassword,
      addProject,
      updateProject,
      deleteProject,
      addAchievement,
      updateAchievement,
      deleteAchievement,
      addStudent,
      updateStudent,
      deleteStudent,
      addNotification,
      markNotificationAsRead,
      clearAllNotifications,
      awardStars,
      createQuestionNotification,
      createAnswerNotification,
      allUsers,
    }),
    [user, isLoading, allUsers],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

// Export sample data for other components
export { sampleUsers, sampleQuestions }
