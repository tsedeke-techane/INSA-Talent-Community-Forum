"use client"

import { type Question, type Answer } from "@/lib/auth"
import { demoUsers } from "./demo-data"

// Helper to get full user by id (clone minimal)
const byId = (id: string) => {
  const u = demoUsers.find((x) => x.id === id)
  if (!u) return undefined
  // Return a shallow clone so mutations in forum state don't mutate demoUsers directly
  return JSON.parse(JSON.stringify(u))
}

export const demoQuestions: Question[] = [
  {
    id: "q1",
    title: "How to implement SQL injection prevention in Python?",
    content:
      "I'm working on a web app. What are best practices to prevent SQL injection in Python apps?",
    author: byId("1")!, // John Doe
    batch: "Cyber Security Batch 2024-A",
    tags: ["Python", "SQL Injection", "Web Security"],
    votes: 8,
    createdAt: "2024-03-10T09:15:00Z",
    answers: [
      {
        id: "a1",
        content:
          'Use parameterized queries or prepared statements. Never concatenate user input directly.\n\nExample with SQLite3:\n```python\ncursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))\n```',
        author: byId("2")!, // Sarah Wilson
        votes: 5,
        isAccepted: true,
        createdAt: "2024-03-10T10:30:00Z",
      } as Answer,
    ],
  },
  {
    id: "q2",
    title: "Best practices for network security monitoring?",
    content:
      "I'm setting up a network monitoring system. What tools/techniques should I consider?",
    author: byId("3")!, // Ahmed
    batch: "Cyber Security Batch 2024-A",
    tags: ["Network Security", "Monitoring", "Tools"],
    votes: 3,
    createdAt: "2024-03-11T14:20:00Z",
    answers: [],
  },
  {
    id: "q3",
    title: "How to set up a secure development environment?",
    content:
      "I want to create a secure development environment for projects. What essential tools/configs?",
    author: byId("4")!, // Meron
    batch: "Cyber Security Batch 2024-A",
    tags: ["Development", "Security", "Environment Setup"],
    votes: 5,
    createdAt: "2024-03-12T08:30:00Z",
    answers: [
      {
        id: "a2",
        content:
          "Start with a VM (VirtualBox/VMware). Use Linux (Ubuntu/Kali). Install Wireshark, Nmap, Burp Suite.",
        author: byId("2")!,
        votes: 3,
        isAccepted: false,
        createdAt: "2024-03-12T09:15:00Z",
      } as Answer,
    ],
  },
  {
    id: "q4",
    title: "JavaScript security vulnerabilities to avoid?",
    content:
      "Learning web dev: what are the common JS security pitfalls to avoid on client side?",
    author: byId("2")!, // Sarah
    batch: "Cyber Security Batch 2023-B",
    tags: ["JavaScript", "Web Security", "Vulnerabilities"],
    votes: 2,
    createdAt: "2024-03-13T16:45:00Z",
    answers: [],
  },
  {
    id: "q5",
    title: "Low-power design tips for embedded sensors?",
    content:
      "What are proven strategies for reducing power consumption in BLE sensor nodes?",
    author: byId("5")!, // Martha
    batch: "Embedded Systems Batch 2023-A",
    tags: ["Embedded Systems", "BLE", "Power"],
    votes: 7,
    createdAt: "2024-03-15T10:00:00Z",
    answers: [
      {
        id: "a3",
        content:
          "Use deep sleep states, duty-cycle radio, and batch transmissions. Optimize peripherals clocking.",
        author: byId("5")!,
        votes: 2,
        isAccepted: false,
        createdAt: "2024-03-15T12:10:00Z",
      } as Answer,
    ],
  },
  {
    id: "q6",
    title: "Best database schema for forum posts and replies?",
    content:
      "Designing a forum DB. Should I go with adjacency list, nested sets, or materialized paths?",
    author: byId("6")!, // Lema
    batch: "Software Engineering Batch 2025-A",
    tags: ["Database", "Schema Design", "Forum"],
    votes: 9,
    createdAt: "2024-03-18T09:00:00Z",
    answers: [
      {
        id: "a4",
        content:
          "Materialized paths are flexible and simple for reads. Consider triggers to keep paths updated.",
        author: byId("1")!,
        votes: 4,
        isAccepted: false,
        createdAt: "2024-03-18T11:05:00Z",
      } as Answer,
    ],
  },
]
