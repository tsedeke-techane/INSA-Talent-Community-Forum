"use client"

import { type User, type Project, type Achievement } from "@/lib/auth"

// Small helpers
const uid = () => Math.random().toString(36).slice(2, 10)

function proj(p: Partial<Project> & Pick<Project, "title" | "description" | "technologies">): Project {
  return {
    id: uid(),
    title: p.title,
    description: p.description,
    technologies: p.technologies,
    imageUrl: p.imageUrl ?? "/project-card.png",
    githubUrl: p.githubUrl ?? "",
    liveUrl: p.liveUrl ?? "",
  }
}

function ach(a: Pick<Achievement, "title" | "description" | "organization" | "type" | "date">): Achievement {
  return {
    id: uid(),
    ...a,
  }
}

// Six demo users for visibility across Batch and Q&A
export const demoUsers: User[] = [
  {
    id: "1",
    email: "john.doe@student.insa.gov.et",
    name: "John Doe",
    batch: "Cyber Security Batch 2024-A",
    program: "Cybersecurity Fundamentals",
    department: "Cybersecurity",
    role: "student",
    joinDate: "2024-01-15",
    avatar: "/student-avatar.png",
    bio: "Cybersecurity enthusiast focusing on web security and secure coding.",
    skills: ["Python", "SQL", "Network Security", "Linux"],
    projects: [
      proj({
        title: "Password Strength Analyzer",
        description: "Analyzes password strength using entropy and patterns.",
        technologies: ["Python", "Flask", "Tailwind"],
        githubUrl: "https://github.com/example/password-checker",
        liveUrl: "https://password-checker.example.com",
        imageUrl: "/password-checker.png",
      }),
      proj({
        title: "Network Scanner",
        description: "Simple Nmap-based scanner with web UI.",
        technologies: ["Python", "Nmap", "Next.js"],
        githubUrl: "https://github.com/example/network-scanner",
        liveUrl: "https://network-scanner.example.com",
        imageUrl: "/network-scanner.png",
      }),
    ],
    achievements: [
      ach({
        title: "Top 10 CTF Team",
        description: "Placed top 10 in regional cybersecurity CTF.",
        organization: "INSA CTF",
        type: "award",
        date: "2024-05-12",
      }),
      ach({
        title: "Internship Offer",
        description: "Security intern focusing on web app security.",
        organization: "SecureTech",
        type: "internship",
        date: "2024-07-01",
      }),
    ],
    progress: {
      completedCourses: ["Intro to Cybersecurity"],
      currentCourses: ["Web Security"],
      skillLevels: {}, // not used in UI anymore
      totalPoints: 1250,
      badges: ["SQL Defender", "Web Shield"],
    },
  },
  {
    id: "2",
    email: "sarah.wilson@alumni.insa.gov.et",
    name: "Sarah Wilson",
    batch: "Cyber Security Batch 2023-B",
    program: "Advanced Cybersecurity",
    department: "Cybersecurity",
    role: "alumni",
    joinDate: "2023-01-15",
    avatar: "/abstract-project-blueprint.png",
    bio: "Alumni focusing on secure architectures and mentoring.",
    skills: ["Threat Modeling", "AppSec", "Python"],
    projects: [
      proj({
        title: "Secure Dev Checklist",
        description: "A checklist app for secure SDLC steps.",
        technologies: ["Next.js", "TypeScript", "PostgreSQL"],
        githubUrl: "https://github.com/example/secure-dev-checklist",
        liveUrl: "https://secure-dev-checklist.example.com",
        imageUrl: "/web-scanner.png",
      }),
    ],
    achievements: [
      ach({
        title: "Security Analyst",
        description: "Joined as Security Analyst focusing on AppSec.",
        organization: "CyberCorp",
        type: "job",
        date: "2024-01-05",
      }),
    ],
    progress: {
      completedCourses: ["Advanced Network Security", "Incident Response"],
      currentCourses: [],
      skillLevels: {},
      totalPoints: 980,
      badges: ["Mentor", "Incident Handler"],
    },
  },
  {
    id: "3",
    email: "ahmed.hassan@student.insa.gov.et",
    name: "Ahmed Hassan",
    batch: "Cyber Security Batch 2024-A",
    program: "Network Security",
    department: "Cybersecurity",
    role: "student",
    joinDate: "2024-01-20",
    avatar: "/abstract-geometric-AH.png",
    bio: "Interested in SOC tooling and monitoring pipelines.",
    skills: ["Wireshark", "Nmap", "Bash"],
    projects: [
      proj({
        title: "Packet Analyzer Dash",
        description: "Dashboard for quick packet insights from pcap.",
        technologies: ["Python", "Pandas", "Plotly"],
        githubUrl: "https://github.com/example/packet-analyzer",
        liveUrl: "",
        imageUrl: "/network-monitor.png",
      }),
    ],
    achievements: [],
    progress: {
      completedCourses: [],
      currentCourses: ["Network Monitoring"],
      skillLevels: {},
      totalPoints: 420,
      badges: [],
    },
  },
  {
    id: "4",
    email: "meron.tadesse@student.insa.gov.et",
    name: "Meron Tadesse",
    batch: "Cyber Security Batch 2024-A",
    program: "Cybersecurity Fundamentals",
    department: "Development",
    role: "student",
    joinDate: "2024-01-22",
    avatar: "/diverse-avatars.png",
    bio: "Building secure developer environments for cyber labs.",
    skills: ["Linux", "Docker", "JavaScript"],
    projects: [
      proj({
        title: "Secure Dev VM",
        description: "Template VM provisioner with baseline security.",
        technologies: ["Vagrant", "Ansible", "Linux"],
        githubUrl: "https://github.com/example/secure-dev-vm",
        liveUrl: "",
        imageUrl: "/abstract-project-blueprint.png",
      }),
    ],
    achievements: [
      ach({
        title: "Scholarship Recipient",
        description: "Awarded scholarship for security research.",
        organization: "INSA",
        type: "scholarship",
        date: "2024-06-10",
      }),
    ],
    progress: {
      completedCourses: ["Linux Basics"],
      currentCourses: ["Docker for Security"],
      skillLevels: {},
      totalPoints: 860,
      badges: ["Linux Pro"],
    },
  },
  {
    id: "5",
    email: "martha.embed23@student.insa.gov.et",
    name: "Martha Girma",
    batch: "Embedded Systems Batch 2023-A",
    program: "Embedded Systems",
    department: "Embedded Systems",
    role: "student",
    joinDate: "2023-02-11",
    avatar: "/abstract-geometric-mg.png",
    bio: "Firmware and low-power IoT devices.",
    skills: ["C", "C++", "STM32", "FreeRTOS"],
    projects: [
      proj({
        title: "Smart Sensor Node",
        description: "Battery‑efficient sensor node with BLE telemetry.",
        technologies: ["C", "STM32", "BLE"],
        githubUrl: "https://github.com/example/sensor-node",
        liveUrl: "",
      }),
      proj({
        title: "RTOS Task Monitor",
        description: "Monitor RTOS tasks and heap in real-time.",
        technologies: ["C", "FreeRTOS", "UART"],
        githubUrl: "https://github.com/example/rtos-monitor",
        liveUrl: "",
      }),
    ],
    achievements: [
      ach({
        title: "Hardware Internship",
        description: "Worked on PCB bring‑up and testing.",
        organization: "MakerLab",
        type: "internship",
        date: "2023-08-05",
      }),
      ach({
        title: "IEEE Award",
        description: "Open-source embedded tooling recognition.",
        organization: "IEEE Student Branch",
        type: "award",
        date: "2024-02-19",
      }),
    ],
    progress: {
      completedCourses: ["Digital Systems", "Microcontrollers"],
      currentCourses: ["RTOS Fundamentals"],
      skillLevels: {},
      totalPoints: 860,
      badges: ["Maker"],
    },
  },
  {
    id: "6",
    email: "lema.dev25@student.insa.gov.et",
    name: "Lema Hailu",
    batch: "Software Engineering Batch 2025-A",
    program: "Software Development",
    department: "Development",
    role: "student",
    joinDate: "2025-02-10",
    avatar: "/abstract-geometric-lh.png",
    bio: "Enjoys backend systems and databases.",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    projects: [
      proj({
        title: "Campus Forum",
        description: "Batch Q&A forum with tags and votes.",
        technologies: ["Next.js", "Postgres", "Prisma"],
        githubUrl: "https://github.com/example/campus-forum",
        liveUrl: "https://forum.example.com",
      }),
      proj({
        title: "CI Templates",
        description: "Reusable GitHub Actions for monorepos.",
        technologies: ["YAML", "Docker", "Actions"],
        githubUrl: "https://github.com/example/ci-templates",
        liveUrl: "",
      }),
    ],
    achievements: [],
    progress: {
      completedCourses: ["Databases I"],
      currentCourses: ["Distributed Systems"],
      skillLevels: {},
      totalPoints: 420,
      badges: [],
    },
  },
]

// Lookup helper
export function getUserById(id: string): User | undefined {
  return demoUsers.find((u) => u.id === id)
}

// Departments/Courses list for filter chips
export const COURSE_DEPARTMENTS = ["Development", "Cybersecurity", "Embedded Systems", "Space Sciences"] as const
