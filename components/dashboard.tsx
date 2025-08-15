"use client"

import { useMemo, useState } from "react"
import { useAuth, type User } from "@/lib/auth"
import { demoUsers, COURSE_DEPARTMENTS } from "@/lib/demo-data"
import { demoQuestions } from "@/lib/demo-qa"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Users,
  BookOpen,
  Plus,
  CheckCircle,
  Eye,
  SearchIcon,
  Trophy,
  MessageSquare,
  ListFilter,
  Star,
} from "lucide-react"
import { QAForum } from "./qa-forum"
import { BatchProfileModal } from "./batch-profile-modal"
import { ChatProvider, useChat } from "./chat-provider"
import { AIChatWidget } from "./ai-chat-widget"
import ProfileManager from "./profile-manager"

type Tab = "overview" | "questions" | "batch" | "profile"

function SidebarNav({
  activeTab,
  setActiveTab,
}: {
  activeTab: Tab
  setActiveTab: (t: Tab) => void
}) {
  const navItem = (key: Tab, label: string) => (
    <button
      key={key}
      onClick={() => setActiveTab(key)}
      className={`w-full text-left px-3 py-2 rounded-lg ${
        activeTab === key ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
      }`}
    >
      {label}
    </button>
  )

  return (
    <Card>
      <CardContent className="pt-6">
        <nav className="space-y-2">
          {navItem("overview", "Overview")}
          {navItem("questions", "Q&A Forum")}
          {navItem("batch", "My Batch")}
          {navItem("profile", "Profile")}
        </nav>
      </CardContent>
    </Card>
  )
}

function DashboardContent() {
  const { user } = useAuth()
  const { isOpen } = useChat()
  const [activeTab, setActiveTab] = useState<Tab>("overview")
  const [selectedBatchMember, setSelectedBatchMember] = useState<User | null>(null)
  const [showBatchProfile, setShowBatchProfile] = useState(false)

  // ===== Overview Data (shared Q&A) =====
  const recentQuestions = useMemo(() => {
    return [...demoQuestions]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3)
  }, [])

  const mostVoted = useMemo(() => {
    return [...demoQuestions].sort((a, b) => b.votes - a.votes)[0]
  }, [])

  const totalAskedByUser = useMemo(() => {
    return demoQuestions.filter((q) => q.author.id === user.id).length
  }, [user.id])

  // Batch tab UI states
  const [searchQuery, setSearchQuery] = useState("")
  const [yearFilter, setYearFilter] = useState<string>("all")
  const [deptFilter, setDeptFilter] = useState<string>("all")

  // Move getBatchYear function before it's used
  const getBatchYear = (member: User): string | null => {
    const match = member.batch.match(/\b(20\d{2})\b/)
    if (match) return match[1]
    const dt = member.joinDate ? new Date(member.joinDate) : null
    return dt && !Number.isNaN(dt.getFullYear()) ? String(dt.getFullYear()) : null
  }

  // Now years can use getBatchYear
  const years = useMemo(() => {
    const s = new Set<string>()
    for (const u of demoUsers) {
      const y = getBatchYear(u)
      if (y) s.add(y)
    }
    return Array.from(s).sort((a, b) => Number(a) - Number(b))
  }, [])

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return demoUsers
      .filter((m) => {
        const y = getBatchYear(m)
        if (yearFilter !== "all" && yearFilter && y !== yearFilter) return false
        const dept = (m.department || "").toLowerCase()
        if (deptFilter !== "all" && deptFilter && dept !== deptFilter.toLowerCase()) return false
        if (!q) return true
        const hay = [m.name, m.email, m.program, m.department ?? "", m.batch, ...(m.skills ?? [])]
          .join(" ")
          .toLowerCase()
        return hay.includes(q)
      })
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [searchQuery, yearFilter, deptFilter])

  const ScrollChips = ({
    items,
    value,
    onChange,
  }: {
    items: { key: string; label: string }[]
    value: string
    onChange: (next: string) => void
  }) => {
    return (
      <div className="w-full overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {items.map((it) => (
            <Button
              key={it.key}
              variant={value === it.key ? "default" : "outline"}
              onClick={() => onChange(it.key)}
              className={value === it.key ? "bg-blue-600 hover:bg-blue-700" : ""}
            >
              {it.label}
            </Button>
          ))}
        </div>
      </div>
    )
  }

  const handleViewBatchMember = (member: User) => {
    setSelectedBatchMember(member)
    setShowBatchProfile(true)
  }

  if (!user) return null

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stars</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.progress.totalStars}</div>
            <p className="text-xs text-muted-foreground">Earned from Q&A participation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.progress.totalPoints}</div>
            <p className="text-xs text-muted-foreground">+20% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Courses</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.progress.completedCourses.length}</div>
            <p className="text-xs text-muted-foreground">{user.progress.currentCourses.length} in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Questions Asked</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAskedByUser}</div>
            <p className="text-xs text-muted-foreground">in the Q&A forum</p>
          </CardContent>
        </Card>
      </div>

      {/* Q&A Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentQuestions.map((q) => (
                <div key={q.id} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-sm">{q.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">
                        {q.answers.length} answers • {q.votes} votes
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {q.tags.slice(0, 3).map((t) => (
                          <Badge key={t} variant="secondary" className="text-xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <img
                      src={q.author.avatar || "/placeholder.svg?height=40&width=40&query=user"}
                      alt={q.author.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-600" />
              Most Voted Question
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mostVoted ? (
              <div className="rounded-lg border p-4">
                <h4 className="font-semibold">{mostVoted.title}</h4>
                <p className="text-sm text-gray-700 mt-1 line-clamp-3">{mostVoted.content}</p>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                  <Badge variant="outline">{mostVoted.votes} votes</Badge>
                  <span>•</span>
                  <span>{mostVoted.answers.length} answers</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {mostVoted.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">No questions yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* My Projects + Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>My Projects</CardTitle>
            <Plus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {user.projects.length === 0 ? (
              <p className="text-sm text-gray-600">No projects yet. Add some in your Profile.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.projects.slice(0, 4).map((p) => (
                  <div key={p.id} className="border rounded-lg p-3">
                    <img
                      src={p.imageUrl || "/project-card.png"}
                      alt={p.title}
                      className="w-full h-28 object-cover rounded"
                    />
                    <h4 className="font-semibold mt-2 text-sm">{p.title}</h4>
                    <p className="text-xs text-gray-600 line-clamp-2">{p.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {p.technologies?.slice(0, 3).map((t) => (
                        <Badge key={t} variant="secondary" className="text-[10px]">
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-2">
                      {p.githubUrl && (
                        <a
                          className="text-blue-600 text-xs hover:underline"
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          className="text-blue-600 text-xs hover:underline"
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>My Achievements</CardTitle>
            <ListFilter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {user.achievements?.length === 0 ? (
              <p className="text-sm text-gray-600">No achievements yet. Add some in your Profile.</p>
            ) : (
              <div className="space-y-3">
                {user.achievements.slice(0, 6).map((a) => (
                  <div key={a.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-sm">{a.title}</h4>
                        <p className="text-xs text-gray-600">
                          {a.organization} • {a.date}
                        </p>
                      </div>
                      <Badge variant="secondary" className="capitalize text-xs">
                        {a.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-700 mt-1">{a.description}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderBatch = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Users className="h-8 w-8 text-blue-600" />
        <div>
          <h2 className="text-2xl font-bold">Batch</h2>
          <p className="text-gray-600">Search members and filter by year and department</p>
        </div>
      </div>

      {/* Search + Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Find Members</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name, program, skills, batch..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="text-sm font-medium text-gray-700">Year</span>
              <span className="text-xs text-gray-500">
                Showing {filteredMembers.length} member{filteredMembers.length === 1 ? "" : "s"}
              </span>
            </div>
            <ScrollChips
              items={[{ key: "all", label: "All" }, ...years.map((y) => ({ key: y, label: y }))]}
              value={yearFilter}
              onChange={setYearFilter}
            />
          </div>

          <div className="space-y-3">
            <div className="text-sm font-medium text-gray-700">Department / Course</div>
            <ScrollChips
              items={[{ key: "all", label: "All" }, ...COURSE_DEPARTMENTS.map((d) => ({ key: d, label: d }))]}
              value={deptFilter}
              onChange={setDeptFilter}
            />
          </div>
        </CardContent>
      </Card>

      {/* Members Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredMembers.length === 0 ? (
            <div className="text-center text-gray-600 py-6">No members match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
              {filteredMembers.map((member) => (
                <div key={member.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-3 mb-3">
                    <img
                      src={member.avatar || "/placeholder.svg?height=64&width=64&query=user-avatar"}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{member.name}</p>
                      <p className="text-sm text-gray-600">{member.program}</p>
                      <p className="text-xs text-gray-500">{member.batch}</p>
                    </div>
                  </div>

                  {member.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {member.skills.slice(0, 4).map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {member.skills.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{member.skills.length - 4}
                        </Badge>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs capitalize">
                      {member.department || "General"}
                    </Badge>
                    <Button onClick={() => handleViewBatchMember(member)} size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  return (
    <>
      {/* When chat is open on desktop, add left padding so chat doesn't cover content */}
      <div className={`min-h-screen bg-gray-50 transition-[padding] duration-200 ${isOpen ? "md:pl-[392px]" : ""}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64">
              <SidebarNav activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === "overview" && renderOverview()}
              {activeTab === "questions" && <QAForum />}
              {activeTab === "batch" && renderBatch()}
              {activeTab === "profile" && <ProfileManager />}
            </div>
          </div>
        </div>
      </div>

      {/* Batch Profile Modal */}
      {selectedBatchMember && (
        <BatchProfileModal
          isOpen={showBatchProfile}
          onClose={() => {
            setShowBatchProfile(false)
            setSelectedBatchMember(null)
          }}
          user={selectedBatchMember}
        />
      )}

      {/* Floating opener + Chat panel */}
      <AIChatWidget />
    </>
  )
}

export function Dashboard() {
  // Wrap content with ChatProvider
  return (
    <ChatProvider>
      <DashboardContent />
    </ChatProvider>
  )
}
